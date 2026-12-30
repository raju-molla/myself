import type { Metadata } from "next";
import TampleteOne from "./east/page";
import { SITE_URL, personSchema } from "@/libs/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Raju Molla",
      url: `${SITE_URL}/`,
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <TampleteOne />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
