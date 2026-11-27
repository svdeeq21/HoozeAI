/* Single source of truth for brand, contact and SEO values. */

/**
 * Your live domain, no trailing slash — e.g. "https://hooze.ai".
 * Drives the canonical URL, og:url, absolute og:image, sitemap and JSON-LD.
 * Leave empty until the domain is final: tags that need it are then skipped.
 */
export const SITE_URL: string = "";

export const SITE = {
  name: "Hooze AI",
  tagline: "The AI sales operating system for WhatsApp-first businesses",
  title: "Hooze AI — AI Sales Operating System for WhatsApp Businesses",
  description:
    "Hooze answers every WhatsApp enquiry in seconds, qualifies buyers, books inspections and orders, and follows up automatically — on your own WhatsApp Business number. Built in Abuja for Nigerian businesses.",
  ogDescription:
    "Every WhatsApp enquiry answered in seconds, qualified, booked and followed up — on the number your customers already use.",
  locale: "en_NG",
  themeColor: "#0a0908",
  email: "ai@hoozeenterprises.co.uk",
  phoneE164: "+2349150754870",
  phoneDisplay: "+234 915 075 4870",
  city: "Abuja",
  country: "NG",
  ogImage: "/og-image.png",
} as const;

export const abs = (path: string) => (SITE_URL ? `${SITE_URL}${path}` : path);

export const WA_LINK = `https://wa.me/${SITE.phoneE164.replace("+", "")}?text=${encodeURIComponent(
  "Hi Hooze AI — I'd like to see how Hooze could work for my business.",
)}`;

export const waBrief = (business: string, workflow: string) =>
  `https://wa.me/${SITE.phoneE164.replace("+", "")}?text=${encodeURIComponent(
    `Hi Hooze AI — my business: ${business}\n\nThe workflow I'd like to improve: ${workflow}`,
  )}`;

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "What is Hooze AI?",
    a: "Hooze is an AI sales operating system for businesses that sell on WhatsApp. It answers enquiries in seconds from your verified prices and policies, qualifies each lead, books inspections, orders or appointments, runs structured follow-ups, and hands serious buyers to your team with full context.",
  },
  {
    q: "Does it use my existing WhatsApp number?",
    a: "Yes. We set it up on the official WhatsApp Business API using your business number, so customers keep messaging the line they already know.",
  },
  {
    q: "Will customers know they're talking to an AI?",
    a: "We're upfront about it in the greeting, and it hands over to a person the moment someone asks or the conversation goes beyond what it should handle.",
  },
  {
    q: "What if it gives a wrong price or a wrong answer?",
    a: "It only answers from the material you give us and escalates anything outside it instead of guessing. During the first weeks we review live conversations with you and correct anything it handles badly.",
  },
  {
    q: "Can my team take over a conversation?",
    a: "Yes. Anyone on your team can step into a chat at any point, and the assistant stands back for that conversation.",
  },
  {
    q: "Which industries is Hooze ready for today?",
    a: "The system is industry-agnostic, but we deploy industry by industry so each build is done properly. Real estate is our most developed deployment. For other industries we'll be direct on the call about what's ready now and what we'd build with you.",
  },
  {
    q: "Do we need any technical knowledge?",
    a: "No. We handle setup, integrations and training. Your team uses a simple dashboard and their normal WhatsApp.",
  },
  {
    q: "What does the yearly retainer cover?",
    a: "Hosting, model and API usage, updates when your prices, services or policies change, and ongoing tuning of the conversation flow. It starts after the first year.",
  },
];

/* ---------- JSON-LD ---------- */
export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    ...(SITE_URL ? { url: SITE_URL, logo: abs("/apple-touch-icon.png") } : {}),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phoneE164,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressCountry: SITE.country,
    },
    areaServed: { "@type": "Country", name: "Nigeria" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: SITE.phoneE164,
      email: SITE.email,
      availableLanguage: ["English"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    inLanguage: "en-NG",
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hooze AI — WhatsApp sales automation",
    serviceType: "AI sales automation for WhatsApp Business",
    provider: { "@type": "Organization", name: SITE.name },
    areaServed: { "@type": "Country", name: "Nigeria" },
    description:
      "Done-for-you AI sales system on the WhatsApp Business API: instant replies, lead qualification, bookings and orders, automated follow-up and human handoff.",
    offers: [
      {
        "@type": "Offer",
        name: "Build and first year",
        priceCurrency: "NGN",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 1500000,
          priceCurrency: "NGN",
        },
      },
      {
        "@type": "Offer",
        name: "Yearly retainer (from year two)",
        priceCurrency: "NGN",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 500000,
          priceCurrency: "NGN",
        },
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export const ldScript = (data: object) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});
