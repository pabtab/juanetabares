import { describe, expect, it } from "vitest";
import { LANGUAGES, translations } from "../i18n/translations";
import { buildStructuredData } from "./structuredData";
import { OPENING_HOURS, pageUrl } from "./site";

const nodeOfType = (lang: (typeof LANGUAGES)[number], type: string) => {
  const graph = buildStructuredData(lang, translations[lang])["@graph"] as Record<string, any>[];
  const node = graph.find((n) => n["@type"] === type);
  if (!node) throw new Error(`missing ${type} node`);
  return node;
};

describe("pageUrl", () => {
  it("serves the default language at the root", () => {
    expect(pageUrl("es")).toBe("https://www.juanetabares.com/");
  });

  it("prefixes other languages with their locale", () => {
    expect(pageUrl("en")).toBe("https://www.juanetabares.com/en");
    expect(pageUrl("fr")).toBe("https://www.juanetabares.com/fr");
  });
});

describe("buildStructuredData", () => {
  it.each(LANGUAGES)("describes the clinic as a Dentist in Medellín (%s)", (lang) => {
    const clinic = nodeOfType(lang, "Dentist");

    expect(clinic.url).toBe(pageUrl(lang));
    expect(clinic.description).toBe(translations[lang].meta.description);
    expect(clinic.address).toMatchObject({
      addressLocality: "Medellín",
      addressRegion: "Antioquia",
      addressCountry: "CO",
    });
    expect(clinic.geo.latitude).toBeCloseTo(6.2346, 3);
    expect(clinic.geo.longitude).toBeCloseTo(-75.6009, 3);
  });

  it.each(LANGUAGES)("lists every service in the page language (%s)", (lang) => {
    const clinic = nodeOfType(lang, "Dentist");
    const offered = clinic.hasOfferCatalog.itemListElement.map(
      (offer: any) => offer.itemOffered.name
    );

    expect(offered).toEqual(translations[lang].services.items.map((item) => item.title));
  });

  it("emits one opening-hours entry per open day and none for Sunday", () => {
    const hours = nodeOfType("es", "Dentist").openingHoursSpecification;

    expect(hours).toHaveLength(OPENING_HOURS.length);
    expect(hours[0]).toEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Monday",
      opens: "14:00",
      closes: "18:00",
    });
    expect(hours.some((h: any) => h.dayOfWeek.endsWith("Sunday"))).toBe(false);
  });

  it("links the doctor and the clinic to each other", () => {
    const clinic = nodeOfType("en", "Dentist");
    const doctor = nodeOfType("en", "Person");

    expect(clinic.employee).toEqual({ "@id": doctor["@id"] });
    expect(doctor.worksFor).toEqual({ "@id": clinic["@id"] });
    expect(doctor.alumniOf.map((a: any) => a.name)).toEqual([
      "Universidad de Antioquia",
      "New York University",
      "Universidad Cooperativa de Colombia",
    ]);
  });

  it("uses absolute image URLs", () => {
    const clinic = nodeOfType("es", "Dentist");

    for (const image of clinic.image) {
      expect(image).toMatch(/^https:\/\/www\.juanetabares\.com\//);
    }
  });
});
