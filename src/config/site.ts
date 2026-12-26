export const siteConfig = {
  name: "TtFRECH Renovators & Investments",
  shortName: "TtFRECH",
  descriptor: "Renovators & Investments",
  domain: "ttfrech.co.za",
  url: "https://www.ttfrech.co.za",
  email: "contact@ttfrech.co.za",
  phone: { display: "073 610 1014", href: "tel:+270736101014" },
  accreditation: "CIDB Registered Contractor",
  location: "Durban, KwaZulu-Natal",
} as const;

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
] as const;
