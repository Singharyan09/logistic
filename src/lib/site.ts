export const SITE = {
  name: "Haulix",
  legalName: "Haulix Logistics",
  phone: "+61 400 000 000",
  phoneHref: "tel:+61400000000",
  email: "hello@haulix.example",
  address: "12 Freight Way, Wingfield SA 5013",
  hours: "Mon – Sat, 7am – 6pm",
  copyrightYear: 2026,
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#industries", label: "Industries" },
  { href: "/#locations", label: "Locations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
