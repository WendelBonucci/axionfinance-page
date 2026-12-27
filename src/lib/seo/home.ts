import type { Metadata } from "next";
import { appUrl, description, indexable, name, siteUrl, title } from "./site";

export const homeMetadata: Metadata = {
  title,
  description,
  applicationName: name,
  alternates: { canonical: siteUrl },
  robots: { index: indexable, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name,
  url: siteUrl.href,
  description,
  inLanguage: "pt-BR",
  about: {
    "@type": "WebApplication",
    name,
    url: appUrl,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
  },
};
export const homeJsonLd = JSON.stringify(schema).replace(/</g, "\\u003c");
