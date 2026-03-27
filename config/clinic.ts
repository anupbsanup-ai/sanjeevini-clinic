// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  CLINIC CONFIG — Change this ONE file to resell to any clinic
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const clinicConfig = {

  // ── Identity ──────────────────────────────────────────────────────────────
  name:       "Sanjeevini Clinic",
  shortName:  "Sanjeevini",
  tagline:    "Trusted Healthcare for Your Family in Sahakar Nagar",
  city:       "Sahakar Nagar, Bengaluru",
  url:        "https://sanjeevini-clinic.vercel.app",

  // ── Contact ───────────────────────────────────────────────────────────────
  phone:      "+91 98765 00000",
  phoneRaw:   "+919876500000",
  whatsapp:   "919876500000",
  email:      "sanjeevaniclinicblr@gmail.com",
  address:    "2286, Kodigehalli Main Rd, CQAL Layout, Sahakar Nagar, Sanjeevini Nagar, Bengaluru, Karnataka 560092",
  addressShort: "Sahakar Nagar, Bengaluru 560092",
  emergency:  "For emergencies outside clinic hours, please call 108 (ambulance) or visit the nearest hospital.",

  // ── Social Media ──────────────────────────────────────────────────────────
  social: {
    instagram: "",
    facebook:  "",
    google:    "",
  },

  // ── Hours ─────────────────────────────────────────────────────────────────
  hours:      "Morning: 9:00 AM – 2:00 PM · Evening: 6:30 PM – 9:00 PM · Sunday: Half Day",
  hoursShort: "9AM–2PM & 6:30PM–9PM",
  openDays:   "All Days" as string,

  // ── Weekly Schedule ───────────────────────────────────────────────────────
  schedule: [
    { day: "Monday",    time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Tuesday",   time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Wednesday", time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Thursday",  time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Friday",    time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Saturday",  time: "9:00 AM – 2:00 PM  |  6:30 PM – 9:00 PM", open: true },
    { day: "Sunday",    time: "9:00 AM – 1:00 PM  (Half Day)", open: true },
  ],

  // ── Clinic Info ───────────────────────────────────────────────────────────
  established:        2018,
  registrationNumber: "KMC-XXXXX",

  // ── Doctor ────────────────────────────────────────────────────────────────
  doctor: {
    name:           "Dr. [Name]",
    qualifications: "MBBS",
    specialty:      "General Physician",
    experience:     5,
    patients:       "5K+",
    rating:         "4.8★",
    fee:            100,
    photo:          "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&q=80",
    photoAlt:       "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=700&q=80",
    bio:            "Sanjeevini Clinic is led by an experienced General Physician with 5+ years of dedicated practice in Sahakar Nagar, Bengaluru. Committed to delivering high-quality, compassionate, and affordable medical care for individuals and families of all age groups.",
    tags:           ["5 Yrs Experience", "General Medicine", "Family Care", "Affordable"],
    skills:         [
      "Treating common illnesses & infections",
      "Managing BP, diabetes & chronic conditions",
      "Preventive care & family health checkups",
    ],
  },

  // ── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      title: "General Physician Consultation",
      desc:  "Expert advice for all general health concerns, day-to-day illnesses, and follow-up visits with personalised attention.",
      img:   "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    },
    {
      title: "Fever, Cold & Infection Treatment",
      desc:  "Prompt diagnosis and effective treatment for viral and bacterial infections, fever, cough, and cold-related conditions.",
      img:   "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
    },
    {
      title: "Diabetes & BP Management",
      desc:  "Regular monitoring, medication review, and long-term management of blood sugar and blood pressure levels.",
      img:   "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&q=80",
    },
    {
      title: "Health Checkups",
      desc:  "Routine screenings and health assessments to detect issues early and keep you and your family in good health.",
      img:   "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    },
    {
      title: "Minor Treatments & First Aid",
      desc:  "Quick and effective treatment for cuts, wounds, sprains, and minor injuries with proper dressing and care.",
      img:   "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    },
    {
      title: "Preventive Healthcare",
      desc:  "Vaccinations, lifestyle counselling, and preventive screenings to keep common diseases at bay.",
      img:   "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&q=80",
    },
  ],

  // ── Stats ─────────────────────────────────────────────────────────────────
  stats: [
    { end: 5,    suffix: "+", label: "Years Experience" },
    { end: 5000, suffix: "+", label: "Patients Treated" },
    { end: 6,    suffix: "+", label: "Services Offered" },
    { end: 10,   suffix: "+", label: "5★ Reviews" },
  ],

  // ── Hero Images ───────────────────────────────────────────────────────────
  heroImage:    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1800&q=90",
  ctaImage:     "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80",
  contactImage: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=1600&q=80",

  // ── SEO ───────────────────────────────────────────────────────────────────
  seo: {
    title:       "Sanjeevini Clinic — Trusted Medical Clinic in Sahakar Nagar, Bengaluru",
    description: "Sanjeevini Clinic in Sahakar Nagar, Bengaluru. 4.8★ rated. General Physician with 5+ years experience. Morning & Evening slots available. Book via WhatsApp.",
    keywords:    "clinic in Sahakar Nagar, doctor near me Kodigehalli, general physician Sahakar Nagar Bengaluru, Sanjeevini Clinic, medical clinic Bengaluru 560092",
    ogImage:     "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&q=80",
    geo: { lat: 13.0583, lng: 77.5833 },
  },

  // ── Branding ──────────────────────────────────────────────────────────────
  brand: {
    gradient: "linear-gradient(135deg,#0d9488,#0ea5e9)",
    primary:  "#0d9488",
    accent:   "#0ea5e9",
  },

} as const;

// ── Convenience helpers ───────────────────────────────────────────────────────
export const waLink = (msg = "I want to book an appointment at " + clinicConfig.name) =>
  `https://wa.me/${clinicConfig.whatsapp}?text=${encodeURIComponent(msg)}`;

export const mapEmbed = () =>
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4!2d${clinicConfig.seo.geo.lng}!3d${clinicConfig.seo.geo.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(clinicConfig.address)}!5e0!3m2!1sen!2sin!4v1`;

export const mapLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicConfig.address)}`;
