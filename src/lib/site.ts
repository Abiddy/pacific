export const site = {
  name: "Pacific Auto Body",
  phone: "(424) 208-2113",
  phoneHref: "tel:4242082113",
  smsHref: "sms:4242082113",
  email: "info@pacificautobody.com",
  street: "17014 S. Western Ave",
  city: "Gardena",
  region: "CA",
  zip: "90247",
  since: 2001,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pacific+Auto+Body+17014+S+Western+Ave+Gardena+CA+90247",
  mapsEmbed: "https://www.google.com/maps?q=17014+S+Western+Ave,+Gardena,+CA+90247&output=embed",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "8:00 AM – 12:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/#insurance", label: "Insurance" },
  { href: "/#our-shop", label: "Our Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    slug: "collision",
    title: "Collision Repair",
    short: "Structural and cosmetic repair after any accident, big or small.",
    long: "From minor fender benders to major impacts, we repair the structure and the bodywork using OEM-grade parts and manufacturer repair procedures, so your car drives, fits and protects you like it did before.",
    icon: "car",
  },
  {
    slug: "paint",
    title: "Paint & Refinish",
    short: "Factory-matched color, seamless blending and a durable clear coat.",
    long: "Our refinish team matches your factory color code, blends into adjacent panels so there's no visible line, and finishes with a durable clear coat in a controlled paint environment.",
    icon: "spray",
  },
  {
    slug: "frame",
    title: "Frame Straightening",
    short: "Measured alignment back to manufacturer specifications.",
    long: "We measure your vehicle's frame and unibody against factory specs and pull it back into alignment, which is essential for safety, tire wear and how the car handles.",
    icon: "ruler",
  },
  {
    slug: "dents",
    title: "Dent & Scratch Removal",
    short: "Paintless dent repair and scratch correction that keeps original paint.",
    long: "Door dings, hail and parking-lot scratches. When the paint isn't broken we use paintless dent repair to keep your original finish, and we correct scratches so they disappear instead of being covered up.",
    icon: "sparkle",
  },
  {
    slug: "bumpers",
    title: "Bumper Repair & Replacement",
    short: "Cracked, scuffed or pushed-in bumpers repaired or replaced.",
    long: "We repair bumper covers when it makes sense and replace them when it doesn't, including brackets, absorbers and sensor mounts, then paint-match the new cover to your car.",
    icon: "shield",
  },
  {
    slug: "insurance",
    title: "Insurance Claims",
    short: "We work with all major insurers and handle the paperwork with you.",
    long: "We write a detailed estimate, document the damage with photos, and communicate directly with your adjuster, including supplements for hidden damage, so you're not stuck in the middle.",
    icon: "file",
  },
] as const;
