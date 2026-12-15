/*
 * Starter content. In demo mode it is shown as-is; with Supabase it is copied in once
 * (Admin → Clients → "Load starter content") and then the owner edits everything in the dashboard.
 * Prices below are starting points — change them under Admin → Packages.
 */
const mk = (id, sort, data, visible = true) => ({ id, sort, visible, ...data });

export const SEED = {
  packages: [
    mk("starter", 0, {
      name: "Starter",
      price: 1500,
      pages: 4,
      pageLabel: "4 pages",
      blurb: "A clean, fast website to get your business online. We keep it updated for you, or add the product dashboard and do it yourself.",
      features: [
        "Home, Products, About & Contact pages",
        "Customers order straight to your WhatsApp",
        "Mobile-friendly modern design",
        "Contact form & call buttons",
        "Basic Google search set-up",
        "We update it for you: 2 free updates a month for 3 months",
      ],
      popular: false,
    }),
    mk("business", 1, {
      name: "Business & Booking",
      price: 3500,
      pages: 6,
      pageLabel: "6+ pages + booking",
      blurb: "A full business website with online booking or quote requests and a complete owner dashboard.",
      features: [
        "Everything in Starter",
        "Online booking calendar or quote basket",
        "Full dashboard: bookings, requests, prices, photos",
        "Gallery, reviews, delivery options & FAQ you can edit",
        "Email & WhatsApp alerts for every new request",
        "Animations & polished finish",
      ],
      popular: true,
    }),
    mk("custom", 2, {
      name: "Professional",
      price: 5500,
      pages: null,
      priceNote: "from · final price quoted after a free call",
      pageLabel: "Built around you",
      blurb: "A complete e-commerce or custom system with its own admin dashboard, built to your exact needs.",
      features: [
        "Everything in Business & Booking",
        "Full online store: cart, checkout & payments",
        "Custom features built around your business",
        "Multi-role logins & advanced admin dashboard",
        "Reports, exports & order tracking",
        "Quoted after a free call",
      ],
      popular: false,
    }),
  ],

  addons: [
    mk("extra-page", 2, { name: "Extra page", price: 300, note: "per page", multi: true }),
    mk("logo", 3, { name: "Logo & brand kit", price: 600, note: "once-off", multi: false }),
    mk("domain", 4, { name: "Domain & hosting set-up", price: 400, note: "once-off", multi: false }),
    mk("gallery", 5, { name: "Photo gallery you can edit", price: 500, note: "once-off", multi: false }),
    mk("dashboard", 0, {
      name: "Product dashboard", price: 1000, note: "once-off", multi: false,
      desc: "Manage your own shop. Log in from your phone to add, edit and delete products, change prices and photos, and mark items out of stock. Customers still order on your WhatsApp. Includes up to 30 products.",
    }),
    mk("webapp", 1, {
      name: "Web App (install on phone)", price: 900, note: "once-off", multi: false,
      desc: "Turn your website into an installable app, just like Kwangs Digital. Customers and staff add it to their home screen, it opens full-screen like a real app, and you get a notification with a count when a new booking or message arrives.",
    }),
    mk("care", 6, { name: "Monthly care plan", price: 250, note: "per month", multi: false }),
  ],

  clients: [
    mk("health-connect", 0, {
      name: "Health Connect Clinic", category: "Healthcare", url: "https://healthconnectclinic1.co.za",
      blurb: "Clinic booking platform with appointment scheduling, email notifications and a full admin dashboard.",
      tags: ["PHP", "MySQL", "Bootstrap"], phone: "", email: "", featured: true, logo: [], shot: [],
    }),
    mk("letlaka", 1, {
      name: "Letlaka Clothing", category: "Fashion & retail", url: "https://letlaka.onrender.com",
      blurb: "Streetwear storefront: hoodies, tracksuits, tees, knitwear and custom club kit.",
      tags: ["React", "Supabase", "Tailwind"], phone: "", email: "", featured: true, logo: [], shot: [],
    }),
    mk("bsports", 2, {
      name: "BSports", category: "Fashion & retail", url: "https://gbsports.onrender.com",
      blurb: "Sports apparel catalogue with admin product management, team orders and fitting requests.",
      tags: ["React", "Supabase", "EmailJS"], phone: "", email: "", featured: true, logo: [], shot: [],
    }),
    mk("artville", 3, {
      name: "Artville Inks", category: "Tattoo & beauty", url: "https://artville-inks.onrender.com",
      blurb: "Tattoo studio website with online booking, gallery and an owner dashboard.",
      tags: ["React", "Booking", "Dashboard"], phone: "", email: "", featured: true, logo: [], shot: [],
    }),
    mk("bravo-ink", 4, {
      name: "Bravo Ink", category: "Tattoo & beauty", url: "https://bravo-ink.onrender.com",
      blurb: "Custom tattoo studio site: fine line, lettering and cover-ups, with booking and gallery management.",
      tags: ["React", "Booking", "Cloudinary"], phone: "071 472 7113", email: "", featured: true, logo: [], shot: [],
    }),
    mk("nkati", 5, {
      name: "Nkati Beauty Bar", category: "Tattoo & beauty", url: "https://chukssaloonbooking-1.onrender.com",
      blurb: "Braiding salon: pick a style such as knotless, Fulani or tribal braids and book online.",
      tags: ["React", "Booking", "Supabase"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("missing-piece", 6, {
      name: "Missing Piece", category: "Fashion & retail", url: "https://missing-piece-1.onrender.com",
      blurb: "Streetwear brand: hoodies, tees and caps, with orders placed by direct message.",
      tags: ["React", "Tailwind"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("nata-sweswi", 7, {
      name: "Nata Sweswi Clothing", category: "Fashion & retail", url: "https://nata-sweswi.onrender.com",
      blurb: "“Arrive in style”: streetwear, kids wear, sets and custom orders.",
      tags: ["React", "Tailwind"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("original-fits", 8, {
      name: "Original Fits", category: "Fashion & retail", url: "https://original-fits.onrender.com",
      blurb: "Pre-owned designer sneakers, jeans, tees, jackets and bags: “original brands, second time around”.",
      tags: ["React", "Tailwind"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("chuks-food", 9, {
      name: "Chuks Food Booking", category: "Food & hospitality", url: "https://chuksfoodbooking-1.onrender.com",
      blurb: "Demo: view the menu, book a table or order ahead, with email and WhatsApp confirmations.",
      tags: ["React", "Booking", "EmailJS"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("chuks-music", 10, {
      name: "Chuks Music", category: "Platforms & apps", url: "https://music.healthconnectclinic1.co.za",
      blurb: "Role-based music platform: artists upload, listeners stream, download and share.",
      tags: ["PHP", "MySQL", "Streaming"], phone: "", email: "", featured: false, logo: [], shot: [],
    }),
    mk("loveconnect", 11, {
      name: "LoveConnect", category: "Platforms & apps", url: "https://Loveconnect-node-client.onrender.com",
      blurb: "Dating platform with swipe discovery, real-time chat, match scoring and an admin dashboard.",
      tags: ["React", "Node.js", "Socket.io", "MySQL"], phone: "", email: "", featured: true, logo: [], shot: [],
    }),
  ],

  team: [
    mk("founder", 0, {
      name: "Maluleke Hlulani", role: "Founder & Lead Developer",
      bio: "BSc Computer Science graduate who designs and builds every Kwangs Digital website and system, from first idea to launch.",
      photo: [{ src: "/images/chuks.webp" }],
    }),
  ],

  reviews: [
    mk("r1", 0, { author: "Thulani Silence Ndlovu", role: "Manager · Health Connect Clinic", rating: 5, text: "Hlulani delivered our system ahead of schedule and exceeded every expectation we had going into the project." }),
    mk("r2", 1, { author: "Akani Nkuna", role: "Manager · Manginet Burial Society", rating: 5, text: "Reliable and professional in handling our burial society system. Everything runs smoothly and the team loves it." }),
  ],
};

// Example bookings shown only in demo mode so the dashboard isn't empty.
export function demoBookings() {
  const d = (n) => {
    const x = new Date();
    x.setDate(x.getDate() + n);
    while (x.getDay() === 0) x.setDate(x.getDate() + 1);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  };
  const now = Date.now();
  return [
    { id: "d1", created_at: new Date(now - 1.2 * 3600e3).toISOString(), status: "new", name: "Lerato Mokoena", phone: "082 555 0142", email: "lerato@example.com", business: "Lerato's Braids", project_type: "Online booking system", package: "Business & Booking", package_price: 3500, addons: [{ name: "Domain & hosting set-up", price: 400, qty: 1 }], estimate: 3900, booking_date: d(1), booking_time: "10:00", idea: "Salon in Soweto. Customers should pick a braid style, see the price and book a day.", amount: null, deposit_paid: false },
    { id: "d2", created_at: new Date(now - 26 * 3600e3).toISOString(), status: "confirmed", name: "Sipho Dlamini", phone: "071 555 0199", email: "", business: "SD Detailing", project_type: "Business / company website", package: "Business", package_price: 2500, addons: [{ name: "Extra page", price: 300, qty: 2 }, { name: "Logo & brand kit", price: 600, qty: 1 }], estimate: 3700, booking_date: d(2), booking_time: "14:00", idea: "Car detailing. Needs gallery of before/after photos.", amount: 3500, deposit_paid: true },
    { id: "d3", created_at: new Date(now - 3 * 86400e3).toISOString(), status: "completed", name: "Naledi Khumalo", phone: "060 555 0123", email: "naledi@example.com", business: "Naledi Cakes", project_type: "Online store / catalogue", package: "Starter", package_price: 1500, addons: [], estimate: 1500, booking_date: d(-1), booking_time: "11:00", idea: "Simple site with cake photos and a WhatsApp order button.", amount: 1500, deposit_paid: true },
  ];
}
