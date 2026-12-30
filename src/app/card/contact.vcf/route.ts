import { siteConfig } from "@/config/site";

/* The file behind "Save our contact" (/card/contact.vcf) */
export function GET() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${siteConfig.name}`,
    `ORG:${siteConfig.name}`,
    "TEL;TYPE=CELL:+27736101014",
    "TEL;TYPE=CELL:+27813532248",
    `EMAIL;TYPE=WORK:${siteConfig.email}`,
    `URL:${siteConfig.url}`,
    "ADR;TYPE=WORK:;;;Durban;KwaZulu-Natal;;South Africa",
    "END:VCARD",
  ].join("\r\n");

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="ttfrech.vcf"',
    },
  });
}
