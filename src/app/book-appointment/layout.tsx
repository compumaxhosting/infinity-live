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
    "Infinity Construction NYC provides professional masonry and exterior construction services throughout New York City, specializing in brownstone and limestone restoration, facade restoration, brick pointing, waterproofing, roofing, stucco and concrete work.",
  telephone: "+1-347-939-5779",
  email: "Infinityconstructionnyc@gmail.com",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "1809 Albany Ave",
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: "11210",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "152 E 118th St S1",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10035",
      addressCountry: "US",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Brooklyn" },
    { "@type": "City", name: "Manhattan" },
    { "@type": "City", name: "Queens" },
    { "@type": "City", name: "The Bronx" },
    { "@type": "City", name: "New York City" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction and Restoration Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Brownstone and Limestone Restoration" },
      { "@type": "OfferCatalog", name: "Facade Restoration" },
      { "@type": "OfferCatalog", name: "Brick Pointing and Repointing" },
      { "@type": "OfferCatalog", name: "Waterproofing and Stucco" },
      { "@type": "OfferCatalog", name: "Roof Restoration" },
      { "@type": "OfferCatalog", name: "Fire Escape and Metal Restoration" },
      { "@type": "OfferCatalog", name: "Concrete and Stone Work" },
    ],
  },
};

export const metadata: Metadata = {
  title: "Book an Appointment in NYC | Infinity Construction NYC",
  description:
    "Book an appointment with Infinity Construction NYC for expert masonry, brownstone restoration, facade repair, brick pointing and exterior construction services.",
  keywords:
    "Book Appointment NYC, Construction Appointment NYC, Masonry Contractors NYC, Brownstone Restoration NYC, Facade Restoration NYC, Brick Pointing NYC, Exterior Construction NYC, Infinity Construction NYC",
  authors: [{ name: "Infinity Construction NYC" }],
  alternates: {
    canonical: "https://www.infinityconstructionnyc.com/book-appointment",
  },
  robots: {
    index: true,
    follow: true,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    title: "Book an Appointment in NYC | Infinity Construction NYC",
    description:
      "Schedule your appointment with Infinity Construction NYC for professional masonry, brownstone restoration, facade repair and exterior construction services.",
    url: "https://www.infinityconstructionnyc.com/book-appointment",
    siteName: "Infinity Construction NYC",
    images: [
      {
        url: "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
        alt: "Infinity Construction NYC professional masonry and building restoration services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book an Appointment in NYC | Infinity Construction NYC",
    description:
      "Book your appointment for expert masonry, brownstone restoration, facade repair and construction services across NYC.",
    images: [
      "https://www.infinityconstructionnyc.com/historical-landmark/brownstone-facade-brooklyn.webp",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function BookAppointmentLayout({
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
