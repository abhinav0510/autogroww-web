/**
 * Structured data (schema.org JSON-LD) describing the business, its services and
 * its FAQs, so search engines and AI assistants can read the facts directly.
 */
import { FAQS, SERVICES, SITE } from "./site";

const org = `${SITE.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": org,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo.png`,
      image: `${SITE.url}/opengraph-image`,
      description: SITE.summary,
      email: SITE.contactEmail,
      areaServed: "Worldwide",
      knowsAbout: SITE.keywords,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.contactEmail,
        url: `${SITE.url}/contact`,
        availableLanguage: ["English"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.body, provider: { "@id": org } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      publisher: { "@id": org },
      inLanguage: "en",
    },
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SITE.name}`,
  url: `${SITE.url}/contact`,
  about: { "@id": org },
};

/** Serialises a schema object for a script tag, escaping "<" so it can't close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
