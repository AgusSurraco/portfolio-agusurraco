import type { Metadata } from "next";
import { education } from "@/content/education";

export const SITE_URL = "https://portfolio-agusurraco.vercel.app";
export const SITE_NAME = "Agustina Surraco — Product Designer";

type Seo = { title: string; description: string; path: string; image: string; imageAlt: string; type?: "website" | "article" };

/** Título, descripción, dirección oficial y vista previa al compartir, para cada página. */
export function buildMetadata({ title, description, path, image, imageAlt, type = "article" }: Seo): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Agustina Surraco", url: SITE_URL }],
    alternates: { canonical: path },
    openGraph: { type, url: path, title, description, siteName: SITE_NAME, locale: "es_AR", images: [{ url: image, width: 1200, height: 630, alt: imageAlt }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

const PERSON_ID = `${SITE_URL}/#persona`;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Agustina Surraco",
      alternateName: ["Neky Surraco", "Agustina Neky Surraco"],
      jobTitle: "Product Designer",
      url: SITE_URL,
      image: `${SITE_URL}/images/home/hero-portrait.png`,
      address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
      knowsAbout: ["Product Design", "UX/UI", "UX Research", "MVP", "Spec-Driven Development", "Diseño con IA"],
      sameAs: ["https://www.linkedin.com/in/agustina-surraco-uxdesigner/", "https://www.behance.net/agustinasurraco"],
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Nacional de La Plata" },
      hasCredential: education.map((item) => ({
        "@type": "EducationalOccupationalCredential",
        name: item.title,
        credentialCategory: item.category,
        recognizedBy: { "@type": "Organization", name: item.institution },
      })),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#sitio`, url: SITE_URL, name: SITE_NAME, inLanguage: "es-AR", publisher: { "@id": PERSON_ID } },
  ],
};

export function caseJsonLd({ name, description, path, image, keywords }: { name: string; description: string; path: string; image: string; keywords: string[] }) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#caso`, url, name, description, image: `${SITE_URL}${image}`, keywords: keywords.join(", "), inLanguage: "es-AR", creator: { "@type": "Person", "@id": PERSON_ID, name: "Agustina Surraco", url: SITE_URL } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
