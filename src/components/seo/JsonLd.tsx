import { COMPANY } from "@/data/company";
import { SITE_URL } from "@/lib/utils";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: COMPANY.name,
    description: COMPANY.aboutPositioning,
    url: SITE_URL,
    email: COMPANY.contact.email,
    telephone: COMPANY.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "House 2, Road 90",
      addressLocality: "Dhaka",
      postalCode: "1212",
      addressCountry: "BD",
    },
    sameAs: [COMPANY.contact.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
