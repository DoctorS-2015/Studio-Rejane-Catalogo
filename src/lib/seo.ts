import type { BusinessConfig } from "@/types/domain";

export function buildLocalBusinessJsonLd(business: BusinessConfig) {
  const sameAs = business.contact.instagram ? [`https://instagram.com/${business.contact.instagram.replace(/^@/, "")}`] : [];
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: business.businessName,
    description: business.description,
    telephone: business.contact.phone,
    email: business.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.city,
      addressCountry: "BR"
    },
    sameAs
  };
}
