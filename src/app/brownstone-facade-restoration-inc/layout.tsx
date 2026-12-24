import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const schemaData = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://www.infinityconstructionnyc.com/#localbusiness",
  name: "Infinity Construction NYC",
  url: "https://www.infinityconstructionnyc.com/",
  logo: "https://www.infinityconstructionnyc.com/logo.webp",
  image:
    "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
  description:
    "Infinity Construction NYC specializes in brownstone facade restoration, historic landmark brownstone and limestone restoration, masonry repair, waterproofing, brick pointing and exterior restoration throughout New York City.",
  telephone: "+1-347-939-5779",
  email: "Infinityconstructionnyc@gmail.com",
  foundingDate: "2015",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1809 Albany Ave",
    addressLocality: "Brooklyn",
    addressRegion: "NY",
    postalCode: "11210",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Brooklyn" },
    { "@type": "City", name: "Manhattan" },
    { "@type": "City", name: "Queens" },
    { "@type": "City", name: "The Bronx" },
    { "@type": "City", name: "New York City" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Brownstone Facade Restoration and Masonry Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Brownstone Facade Restoration" },
      {
        "@type": "OfferCatalog",
        name: "Historic Landmark Brownstone Restoration",
      },
      { "@type": "OfferCatalog", name: "Brownstone and Limestone Repair" },
      { "@type": "OfferCatalog", name: "Brownstone Waterproofing" },
      { "@type": "OfferCatalog", name: "Brick Pointing and Repointing" },
      {
        "@type": "OfferCatalog",
        name: "Facade Structural and Water Damage Repair",
      },
      { "@type": "OfferCatalog", name: "Brownstone Lintel and Molding Repair" },
      { "@type": "OfferCatalog", name: "Stucco and Exterior Wall Repair" },
      {
        "@type": "OfferCatalog",
        name: "Chimney and Brownstone Steps Restoration",
      },
    ],
  },
};

export const metadata: Metadata = {
  title: "Brownstone Facade Restoration NYC | Infinity Construction NYC",
  description:
    "Expert brownstone facade restoration in NYC. Infinity Construction NYC provides historic brownstone repair, masonry, waterproofing and facade restoration.",
  keywords:
    "Brownstone Facade Restoration NYC, Brownstone Restoration Brooklyn, Brownstone Contractors NYC, Brownstone Repair NYC, Facade Restoration NYC, Historic Brownstone Restoration, Brownstone Masonry Contractors, Brownstone Repair Manhattan, Facade Repair Queens, Brownstone Restoration Bronx, Brownstone Waterproofing NYC, Landmark Brownstone Restoration, NYC Brownstone Renovation",
  authors: [{ name: "Infinity Construction NYC" }],
  alternates: {
    canonical:
      "https://www.infinityconstructionnyc.com/brownstone-facade-restoration-inc",
  },
  robots: {
    index: true,
    follow: true,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    title: "Brownstone Facade Restoration NYC | Infinity Construction NYC",
    description:
      "Preserve your property's beauty with professional brownstone facade restoration, historic masonry repair and waterproofing services across NYC.",
    url: "https://www.infinityconstructionnyc.com/brownstone-facade-restoration-inc",
    siteName: "Infinity Construction NYC",
    images: [
      {
        url: "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
        alt: "Professional brownstone facade restoration and historic masonry repair in New York City",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brownstone Facade Restoration NYC | Infinity Construction NYC",
    description:
      "Professional brownstone facade restoration, historic masonry repair and waterproofing in Brooklyn, Manhattan, Queens and The Bronx.",
    images: [
      "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function BrownstoneFacadeRestorationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
