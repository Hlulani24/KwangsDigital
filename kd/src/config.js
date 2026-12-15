/*
 * Everything about the business lives here: change it once and the whole site updates.
 */
export const BRAND = {
  name: "Kwangs Digital",
  short: "Kwangs",
  tagline: "Websites & booking systems that win clients",
  owner: "Maluleke Hlulani",
};

export const PHONE = "065 376 4314";
export const WHATSAPP_NUMBER = "27653764314"; // international format, no + or spaces
export const EMAIL = "malulekehlulani06@gmail.com";
export const LOCATION = "South Africa · Working with clients nationwide";

export const SOCIALS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: `mailto:${EMAIL}`,
  github: "https://Hlulani05.github.io",
  // Replace with your exact Facebook page link (open the page on Facebook and copy the address).
  facebook: "https://www.facebook.com/search/pages/?q=Kwangs%20Digital",
};

// Free-call booking: which hours can clients choose, and how far ahead?
export const SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
export const BOOK_DAYS_AHEAD = 60;
export const CLOSED_WEEKDAYS = [0]; // 0 = Sunday

export const PROJECT_TYPES = [
  "Business / company website",
  "Online booking system",
  "Online store / catalogue",
  "Portfolio / personal brand",
  "Restaurant / food",
  "Something else",
];

export const SKILLS = [
  "React / Vite", "Tailwind CSS", "Node.js / Express", "PHP", "MySQL", "Supabase",
  "Cloudinary", "EmailJS", "Bootstrap", "Figma", "Socket.io", "System design",
];

export const waLink = (text = `Hi ${BRAND.name}, I'd like to talk about a website.`) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const fmtMoney = (n) =>
  n == null || n === "" ? "Let's talk" : `R${String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}`;
