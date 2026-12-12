import { Language, DEFAULT_LANGUAGE } from "../i18n/translations";

export const SITE_URL = "https://www.juanetabares.com";

export const BUSINESS = {
  name: "Consultorio Odontológico Dr. Juan Eugenio Tabares",
  doctorName: "Juan Eugenio Tabares",
  telephone: "+573154723554",
  whatsappUrl: "https://wa.me/573154723554",
  email: "juantab@hotmail.com",
  locality: "Medellín",
  region: "Antioquia",
  country: "CO",
  latitude: 6.234585636370043,
  longitude: -75.60089170639422,
  mapsUrl: "https://maps.google.com/?cid=10784856619742026436",
  images: {
    doctor: "/assets/images/dr1.JPG",
    office: "/assets/images/cons.JPG",
    officeInterior: "/assets/images/cons2.JPG",
    officeOutside: "/assets/images/cons-ouside.JPG",
    logo: "/assets/icons/favicon.png",
  },
  alumniOf: [
    "Universidad de Antioquia",
    "New York University",
    "Universidad Cooperativa de Colombia",
  ],
} as const;

type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export const OPENING_HOURS: { day: DayOfWeek; opens: string; closes: string }[] = [
  { day: "Monday", opens: "14:00", closes: "18:00" },
  { day: "Tuesday", opens: "08:00", closes: "14:00" },
  { day: "Wednesday", opens: "14:00", closes: "18:00" },
  { day: "Thursday", opens: "08:00", closes: "14:00" },
  { day: "Friday", opens: "08:00", closes: "13:00" },
  { day: "Saturday", opens: "08:00", closes: "13:00" },
];

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export const pageUrl = (lang: Language) =>
  lang === DEFAULT_LANGUAGE ? `${SITE_URL}/` : `${SITE_URL}/${lang}`;
