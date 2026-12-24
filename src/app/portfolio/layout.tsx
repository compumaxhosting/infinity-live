import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const schemaData = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://www.infinityconstructionnyc.com/#localbusiness",
  name: "Infinity Construction NYC",
  url: "https://www.infinityconstructionnyc.com/",
  telephone: "+1-347-939-5779",
  email: "Infinityconstructionnyc@gmail.com",
  description:
    "Infinity Construction NYC provides professional brownstone and limestone restoration, stoop restoration, facade restoration, brick pointing, waterproofing, roofing, stucco and concrete services throughout New York City.",
  logo: "https://www.infinityconstructionnyc.com/logo.webp",
  image:
    "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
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
    name: "Brownstone and Exterior Restoration Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Brownstone Restoration" },
      { "@type": "OfferCatalog", name: "Limestone Stoop Restoration" },
      { "@type": "OfferCatalog", name: "Brownstone Stoop Restoration" },
      { "@type": "OfferCatalog", name: "Facade Restoration" },
      { "@type": "OfferCatalog", name: "Brick Pointing and Repointing" },
      { "@type": "OfferCatalog", name: "Waterproofing and Stucco" },
      { "@type": "OfferCatalog", name: "Concrete and Stone Restoration" },
    ],
  },
};

export const metadata: Metadata = {
  title: "Brownstone Restoration Projects NYC | Infinity Construction NYC",
  description:
    "Explore completed brownstone and limestone restoration projects in NYC. See expert stoop, masonry and facade restoration work by Infinity Construction NYC.",
  keywords:
    "Brownstone Restoration Projects NYC, Brownstone Restoration Brooklyn, Brownstone Stoop Restoration NYC, Limestone Stoop Restoration NYC, Brownstone Contractors NYC, Masonry Restoration Projects NYC, Facade Restoration NYC, Brownstone Repair Bronx, Stoop Restoration Manhattan, Historic Brownstone Restoration, NYC Masonry Contractors, Brownstone Renovation NYC",
  authors: [{ name: "Infinity Construction NYC" }],
  alternates: {
    canonical: "https://www.infinityconstructionnyc.com/portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    title: "Brownstone Restoration Projects NYC | Infinity Construction NYC",
    description:
      "View our completed brownstone, limestone stoop, masonry and facade restoration projects across Brooklyn, Manhattan and the Bronx.",
    url: "https://www.infinityconstructionnyc.com/portfolio",
    siteName: "Infinity Construction NYC",
    images: [
      {
        url: "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
        alt: "Completed brownstone and limestone stoop restoration projects by Infinity Construction NYC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brownstone Restoration Projects NYC | Infinity Construction NYC",
    description:
      "Explore professional brownstone, limestone stoop and masonry restoration projects completed throughout New York City.",
    images: [
      "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function PortfolioLayout({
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
