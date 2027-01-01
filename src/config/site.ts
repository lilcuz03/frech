export const siteConfig = {
  name: "TtFRECH Renovators & Investments",
  shortName: "TtFRECH",
  descriptor: "Renovators & Investments",
  domain: "ttfrech.co.za",
  url: "https://www.ttfrech.co.za",
  email: "contact@ttfrech.co.za",
  phone: { display: "073 610 1014", href: "tel:+27736101014" },
  whatsapp: "27736101014",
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
