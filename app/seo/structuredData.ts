import { Language, Translations } from "../i18n/translations";
import { BUSINESS, OPENING_HOURS, SITE_URL, absoluteUrl, pageUrl } from "./site";

const CLINIC_ID = `${SITE_URL}/#clinic`;
const DOCTOR_ID = `${SITE_URL}/#doctor`;

export const buildStructuredData = (lang: Language, t: Translations) => {
  const services = t.services.items.map((item) => item.title);

  const clinic = {
    "@type": "Dentist",
    "@id": CLINIC_ID,
    name: BUSINESS.name,
    url: pageUrl(lang),
    description: t.meta.description,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    image: [
      BUSINESS.images.office,
      BUSINESS.images.officeInterior,
      BUSINESS.images.officeOutside,
      BUSINESS.images.doctor,
    ].map(absoluteUrl),
    logo: absoluteUrl(BUSINESS.images.logo),
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: BUSINESS.mapsUrl,
    areaServed: { "@type": "City", name: BUSINESS.locality },
    openingHoursSpecification: OPENING_HOURS.map(({ day, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    })),
    medicalSpecialty: "https://schema.org/Dentistry",
    knowsAbout: services,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.services.title,
      itemListElement: t.services.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
    employee: { "@id": DOCTOR_ID },
    sameAs: [BUSINESS.mapsUrl, BUSINESS.whatsappUrl],
  };

  const doctor = {
    "@type": "Person",
    "@id": DOCTOR_ID,
    name: BUSINESS.doctorName,
    honorificPrefix: "Dr.",
    jobTitle: t.about.subtitle,
    description: t.about.bio,
    image: absoluteUrl(BUSINESS.images.doctor),
    alumniOf: BUSINESS.alumniOf.map((name) => ({
      "@type": "CollegeOrUniversity",
      name,
    })),
    knowsAbout: services,
    worksFor: { "@id": CLINIC_ID },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [clinic, doctor],
  };
};
