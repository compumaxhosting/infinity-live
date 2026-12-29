import { Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import { specialityData } from "@/data/ourServicesData";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer
      className="site-footer relative bg-secondary pt-16 pb-24 text-gray-100 overflow-hidden sm:pb-20 lg:pb-4"
      style={{
        background:
          "linear-gradient(200deg, #b07740 0%, #9c6434 25%, #9c6434 50%, #945e2c 75%, #cc9054 100%)",
      }}
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Infinity Construction NYC",
          image: "/logo.webp",
          telephone: "+13479395779",
          email: "Infinityconstructionnyc@gmail.com",
          openingHours: "Mo-Su 06:00-20:00",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1809 Albany Ave",
            addressLocality: "Brooklyn",
            addressRegion: "NY",
            postalCode: "11210",
            addressCountry: "US",
          },
          sameAs: [
            "https://www.instagram.com/infinity_construction_nyc/",
            "https://www.facebook.com/InfinityConstructionNYC",
            "https://www.linkedin.com/in/imrul-hassan-403724268",
            "https://www.yelp.com/biz/infinity-construction-nyc-brooklyn",
            "https://www.brownstoner.com/services/general-contractor-nyc/d6761b28e9652d/infinity-construction-nyc/",
          ],
        })}
      </script>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-30"></div>

      <div className="container mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-4">
        {/* FOOTER COLUMNS */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:gap-x-8">
          {/* COLUMN 1 - COMPANY INFO */}
          <div className="min-w-0 space-y-6">
            <div className="group">
              <div
                className="flex items-center space-x-3 group"
                itemProp="name"
              >
                <Image
                  src="/logo-white.webp"
                  alt="Infinity Construction NYC Logo"
                  width={230}
                  height={60}
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                  style={{ width: "auto", height: "auto" }}
                  loading="eager"
                  priority
                  itemProp="image"
                />
              </div>

              <span className="block h-0.5 w-16 bg-gradient-to-r from-primary to-secondary mt-2 transition-all duration-300 group-hover:w-24"></span>

              <p
                className="mt-4 text-gray-100 text-sm leading-relaxed"
                itemProp="description"
              >
                Infinity Construction NYC provides expert masonry and exterior
                construction services throughout New York City, specializing in
                brownstone and limestone restoration, brick pointing,
                waterproofing, roofing, stucco, and concrete work.
              </p>

              <br />

              <p
                className="mt-4 bg-yellow-400 inline p-2 lg:p-4 rounded-xl text-slate-800 text-sm font-semibold"
                itemProp="description"
              >
                LICENSED & INSURED
              </p>
            </div>
          </div>

          {/* COLUMN 2 - QUICK LINKS */}
          <div className="min-w-0 space-y-6">
            {/* MOBILE DROPDOWN - QUICK LINKS */}
            <details className="group sm:hidden">
              <summary className="relative mt-4 flex cursor-pointer list-none items-center justify-between overflow-hidden rounded-none border border-amber-200/50 bg-gradient-to-r from-white/15 via-white/10 to-white/5 px-5 py-4 text-lg font-bold leading-7 text-white shadow-[0_4px_18px_rgba(0,0,0,0.10)] transition-all duration-300 hover:border-amber-200/80 hover:bg-white/20 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 [&::-webkit-details-marker]:hidden before:absolute before:bottom-3 before:left-0 before:top-3 before:w-1 before:rounded-r-full before:bg-yellow-300">
                <span>Quick Links</span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-300/20 text-yellow-200 ring-1 ring-yellow-200/40 transition-all duration-300 group-open:rotate-180 group-open:bg-yellow-300 group-open:text-[#70451f]">
                  <ChevronDown size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </summary>

              <ul className="hidden space-y-3 group-open:block">
                {[
                  { name: "Home", path: "/" },
                  { name: "About Us", path: "/about" },
                  { name: "Services", path: "/services" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.path}
                      className="text-gray-100 hover:text-gray-300 transition-colors flex items-center gap-2 group"
                      aria-label={link.name}
                    >
                      <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>

                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            {/* TABLET & DESKTOP - ORIGINAL QUICK LINKS */}
            <div className="hidden sm:block">
              <h3 className="mt-4 text-lg font-bold leading-7 text-gray-100">
                Quick Links
              </h3>

              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "About Us", path: "/about" },
                  { name: "Services", path: "/services" },
                  { name: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.path}
                      className="text-gray-100 hover:text-gray-300 transition-colors flex items-center gap-2 group"
                      aria-label={link.name}
                    >
                      <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>

                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* COLUMN 3 - SERVICES */}
          <div className="min-w-0 space-y-6">
            {/* MOBILE DROPDOWN - SERVICES */}
            <details className="group sm:hidden">
              <summary className="relative mt-4 flex cursor-pointer list-none items-center justify-between overflow-hidden rounded-none border border-amber-200/50 bg-gradient-to-r from-white/15 via-white/10 to-white/5 px-5 py-4 text-lg font-bold leading-7 text-white shadow-[0_4px_18px_rgba(0,0,0,0.10)] transition-all duration-300 hover:border-amber-200/80 hover:bg-white/20 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 [&::-webkit-details-marker]:hidden before:absolute before:bottom-3 before:left-0 before:top-3 before:w-1 before:rounded-r-full before:bg-yellow-300">
                <span>Our Services</span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-300/20 text-yellow-200 ring-1 ring-yellow-200/40 transition-all duration-300 group-open:rotate-180 group-open:bg-yellow-300 group-open:text-[#70451f]">
                  <ChevronDown size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </summary>

              <ul className="hidden space-y-3 group-open:block">
                {specialityData.map((service) => (
                  <li key={service.path || service.id}>
                    <Link
                      href={service.path}
                      className="text-gray-100 hover:text-gray-300 transition-colors flex items-center gap-2 group"
                      aria-label={service.heading}
                    >
                      <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>

                      {service.heading}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            {/* TABLET & DESKTOP - ORIGINAL SERVICES */}
            <div className="hidden sm:block">
              <h3 className="mt-4 text-lg font-bold leading-7 text-gray-100">
                Our Services
              </h3>

              <ul className="space-y-3">
                {specialityData.map((service) => (
                  <li key={service.path || service.id}>
                    <Link
                      href={service.path}
                      className="text-gray-100 hover:text-gray-300 transition-colors flex items-center gap-2 group"
                      aria-label={service.heading}
                    >
                      <span className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>

                      {service.heading}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* COLUMN 4 - LOCATIONS */}
          <div className="min-w-0 space-y-6">
            <h3 className="mt-4 text-lg font-bold leading-7 text-gray-100">
              Our Locations
            </h3>

            <div className="space-y-6">
              {/* BROOKLYN */}
              <Link
                href="https://share.google/x2afcKJ9BTCn2r4Hp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full min-w-0 items-start gap-3 hover:underline"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <MapPin className="text-primary" size={18} />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="font-semibold leading-5 text-white">
                    Brooklyn, New York :
                  </p>

                  <p className="break-words text-sm leading-5 text-gray-100">
                    <span itemProp="streetAddress">1809 Albany Ave</span>,{" "}
                    <span itemProp="addressLocality">Brooklyn</span>,{" "}
                    <span itemProp="addressRegion">NY</span>{" "}
                    <span itemProp="postalCode">11210</span>
                  </p>
                </div>
              </Link>

              {/* MANHATTAN */}
              <Link
                href="https://share.google/OuJfkyBgaowURan8S"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full min-w-0 items-start gap-3 hover:underline"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <MapPin className="text-primary" size={18} />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="font-semibold leading-5 text-white">
                    Manhattan, New York :
                  </p>

                  <p className="break-words text-sm leading-5 text-gray-100">
                    <span itemProp="streetAddress">152 E 118th St S1</span>,{" "}
                    <span itemProp="addressLocality">New York</span>,{" "}
                    <span itemProp="addressRegion">NY</span>{" "}
                    <span itemProp="postalCode">10035</span>
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* COLUMN 5 - CONTACT US */}
          <div className="min-w-0 space-y-6">
            <h3 className="mt-4 text-lg font-bold leading-7 text-gray-100">
              Contact Us
            </h3>

            <div className="space-y-6">
              {/* PHONE */}
              <div
                className="flex min-w-0 items-start gap-3"
                itemProp="telephone"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <Phone className="text-primary" size={18} />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="font-semibold">Phone</p>

                  <Link
                    href="tel:3479395779"
                    className="text-gray-100 text-sm"
                    aria-label="Call 347 939 5779"
                  >
                    347 939 5779
                  </Link>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex min-w-0 items-start gap-3" itemProp="email">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800">
                  <Mail className="text-primary" size={18} />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="font-semibold">Email</p>

                  <Link
                    href="mailto:Infinityconstructionnyc@gmail.com"
                    className="block break-words text-sm text-gray-100 transition-colors hover:text-gray-300"
                    itemProp="email"
                  >
                    Infinityconstructionnyc@gmail.com
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-200 mt-8 pt-12 md:pt-4 text-center text-gray-100 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Infinity Construction NYC. All
            Rights Reserved. Privacy Policy | Terms & Conditions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
