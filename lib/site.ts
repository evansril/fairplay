// Single source of truth for the site's facts and copy.
// Anything marked TODO is a placeholder waiting for real information from Fair Play.

export const site = {
  name: "Fair Play Promotions",
  url: "https://www.fairplaypromotionevent.com",
  tagline: "Event organising and sports promotions",
  email: "fairplaypromotions7@gmail.com",
  phoneDisplay: "059 706 7761",
  phoneHref: "tel:+233597067761",
  whatsapp:
    "https://wa.me/233597067761?text=Hello%20Fair%20Play%20Promotions%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.",
  // TODO: street address and business registration number
  address: "Accra, Ghana",
  hours: "Monday to Saturday, 8:00 am to 5:00 pm",
  registration: "",
  mission:
    "We exist to publicly celebrate the days, events, people and achievements that matter, and to use those moments to inspire and strengthen social and economic development in Ghana and the world at large.",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596946983382" },
  // TODO: confirm Instagram and TikTok handles
  { label: "Instagram", href: "https://www.instagram.com/fairplaypromotions" },
  { label: "TikTok", href: "https://www.tiktok.com/@fairplaypromotions" },
] as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Sports", href: "/sports" },
  // Hidden until there is a real track record: restore with app/_hidden/events -> app/events
  // { label: "Past events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "corporate",
    title: "Corporate events",
    summary: "Retreats, end-of-year dinners, staff awards and client evenings that reflect how your organisation wants to be seen.",
    includes: ["Venue sourcing and booking", "Catering and décor", "Programme and MC", "Guest management"],
  },
  {
    slug: "conferences",
    title: "Conferences and seminars",
    summary: "Registration, staging, sound and session timing handled so speakers start on time and delegates know where to go.",
    includes: ["Delegate registration", "Stage, sound and screens", "Speaker coordination", "Breakout logistics"],
  },
  {
    slug: "awards",
    title: "Award ceremonies",
    summary: "Nominations, judging logistics, red-carpet arrivals and a running order that keeps the night moving.",
    includes: ["Nomination and voting process", "Plaques and citations", "Red carpet and media", "Show running order"],
  },
  {
    slug: "memorials",
    title: "International memorials",
    summary: "Commemorations of international days, anniversaries and remembrance occasions, organised with the dignity and protocol they call for.",
    includes: ["Commemorative programmes", "Memorial lectures and wreath-laying", "Dignitary and protocol management", "Media and public awareness"],
  },
  {
    slug: "launches",
    title: "Product launches",
    summary: "Launch events planned around the moment you want guests and press to remember and share.",
    includes: ["Concept and reveal", "Press and influencer invitations", "Brand activation", "Photo and video coverage"],
  },
  {
    slug: "celebrations",
    title: "Anniversaries and celebrations",
    summary: "Company milestones, jubilees and private celebrations organised with care, music and good food.",
    includes: ["Theme and décor", "Live music and DJs", "Catering", "Photography"],
  },
  {
    slug: "entertainment",
    title: "Entertainment booking",
    summary: "Artistes, MCs, bands, cultural troupes and DJs matched to your audience and budget.",
    includes: ["Artiste booking", "MCs and hosts", "Cultural performances", "Sound and lighting"],
  },
];

export const steps = [
  { title: "Brief", description: "We meet, hear what the event is for, who is coming and what budget you are working with." },
  { title: "Proposal", description: "You receive a written plan with venue options, a programme and an itemised budget." },
  { title: "Preparation", description: "We book suppliers, confirm every detail in writing and send you regular updates." },
  { title: "Event day", description: "Our team runs the programme on site, from setup to the last guest leaving." },
];

// TODO: replace every entry with a real event Fair Play has delivered.
// Add a photo to /public/events/ and set `image` to its path, e.g. "/events/awards-2025.jpg".
export type PastEvent = {
  title: string;
  date: string;
  venue: string;
  guests: string;
  category: string;
  image?: string;
};

export const pastEvents: PastEvent[] = [
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Award ceremony" },
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Corporate event" },
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Sports" },
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Conference" },
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Product launch" },
  { title: "[Event name]", date: "[Month year]", venue: "[Venue, city]", guests: "[Number] guests", category: "Celebration" },
];

// TODO: confirm which of these Fair Play actually offers.
export const sportsServices = [
  { title: "Tournaments and competitions", description: "Football, athletics and community competitions organised from fixtures to final whistle." },
  { title: "Sports awards", description: "Ceremonies that honour athletes, coaches and clubs for what they have achieved." },
  { title: "Corporate sports days", description: "Team sports days and fun runs that bring staff together outside the office." },
  { title: "Athlete and club promotion", description: "Media, appearances and partnerships that raise the profile of athletes and clubs." },
];
