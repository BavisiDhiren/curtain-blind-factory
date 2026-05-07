// JSON-LD structured data for SEO

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Curtain & Blinds Factory",
  legalName: "Artwork Fabrics",
  url: "https://curtainandblindfactory.com",
  logo: "https://curtainandblindfactory.com/logo.png",
  description:
    "Premium curtain and blinds supplier serving Malaysia and Singapore. Specializing in hotel, corporate, and residential window treatments.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "MY",
    addressRegion: "Kuala Lumpur",
  },
  areaServed: [
    { "@type": "Country", name: "Malaysia" },
    { "@type": "Country", name: "Singapore" },
  ],
  serviceArea: {
    "@type": "GeoShape",
    description: "Peninsular Malaysia, East Malaysia (Sabah & Sarawak), Singapore",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["English", "Malay", "Chinese"],
  },
  sameAs: [],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Curtain & Blinds Factory by Artwork Fabrics",
  url: "https://curtainandblindfactory.com",
  description:
    "Curtain and blinds supplier for hotels, offices, and homes across Malaysia.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "MY",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "3.1390",
    longitude: "101.6869",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  priceRange: "$$",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Curtains & Blinds Catalog",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Curtains" },
      { "@type": "OfferCatalog", name: "Blinds" },
      { "@type": "OfferCatalog", name: "Installation Services" },
    ],
  },
};

export function productSchema(product: {
  name: string;
  sku: string;
  description: string;
  category: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    category: product.category,
    image: product.image || "https://curtainandblindfactory.com/product-placeholder.jpg",
    brand: {
      "@type": "Brand",
      name: "Curtain & Blinds Factory",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "MYR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Artwork Fabrics",
      },
    },
    manufacturer: {
      "@type": "Organization",
      name: "Artwork Fabrics",
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://curtainandblindfactory.com${item.url}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
