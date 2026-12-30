import ContactCard from "@/components/sections/card/ContactCard";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact card",
  description:
    "Call, WhatsApp, email or save the contact details for TtFRECH Renovators & Investments.",
  path: "/card",
  noIndex: true, // a card you share directly, not a search page
});

export default function CardPage() {
  return <ContactCard />;
}
