import { describe, expect, it } from "vitest";
import { LANGUAGES, toLanguage, translations } from "./translations";

describe("toLanguage", () => {
  it.each(LANGUAGES)("accepts supported locale %s", (lang) => {
    expect(toLanguage(lang)).toBe(lang);
  });

  it.each([undefined, "", "de", "EN"])("falls back to Spanish for %s", (locale) => {
    expect(toLanguage(locale)).toBe("es");
  });
});

describe("translations", () => {
  it.each(LANGUAGES)("has one gallery alt text per gallery image (%s)", (lang) => {
    expect(translations[lang].gallery.alts).toHaveLength(4);
  });

  it.each(LANGUAGES)("mentions Medellín in the page title and description (%s)", (lang) => {
    expect(translations[lang].meta.title).toContain("Medellín");
    expect(translations[lang].meta.description).toContain("Medellín");
  });
});
