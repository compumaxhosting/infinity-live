import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import PhoneCall from "@/components/PhoneCall";
import { Phone, Mail, Globe } from "lucide-react";
import ServiceLinks from "@/components/ServiceLinks";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const contactPhone = "347 939 5779";
const contactPhoneHref = "tel:+13479395779";

const headingStyle =
  "text-[clamp(28px,2.2vw,30px)] lg:text-[clamp(26px,1.8vw,29px)] font-normal leading-tight tracking-[0.2px] text-[#14233b]";

const paragraphStyle =
  "break-words text-[15px] sm:text-base font-normal leading-[1.85] tracking-[0.15px]";

const sectionStyle = "mb-12 sm:mb-14 lg:mb-16";

const FireEscapeRestorationPage = () => {
  return (
    <div className={merriweather.className}>
      <HeaderSpecial />

      <main
        className="mx-auto w-full max-w-[1440px] border-b border-gray-200 px-4 pt-28 text-slate-800 sm:px-6 sm:pt-36 md:px-8 lg:px-12 lg:pt-40 xl:px-16"
        style={{ fontOpticalSizing: "auto" }}
      >
        <section
          className="mb-10 sm:mb-12 lg:mb-14"
          itemScope
          itemType="https://schema.org/LocalBusiness"
        >
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-10 xl:gap-14">
            <div className="min-w-0">
              <p className="mb-4 inline-block max-w-full border-b-2 border-[#e5a078] pb-2 text-[clamp(12px,1.4vw,18px)] font-normal uppercase leading-relaxed tracking-[0.12em] text-[#c97945] sm:mb-5">
                NYC Metal Restoration Specialists
              </p>

              <h1
                className="mb-4 break-words text-[clamp(35px,5.4vw,76px)] font-normal leading-[1.12] text-[#14233b] sm:mb-5 lg:text-[clamp(34px,4.2vw,62px)]"
                itemProp="name"
              >
                Certified Fire Escape
                <br className="hidden sm:block" /> Restoration and Metal Repair
                in NYC
              </h1>

              <h2 className="mb-4 break-words text-[clamp(24px,3.5vw,45px)] font-normal leading-[1.25] text-[#dc7942] sm:mb-5 lg:text-[clamp(24px,2.8vw,38px)]">
                Ensuring Structural Safety and Building Code Compliance Across
                the Five Boroughs
              </h2>

              <p
                className={`${paragraphStyle} max-w-[850px] text-[#14233b]`}
                itemProp="description"
              >
                Professional fire escape restoration in NYC by{" "}
                <Link href="/" className="text-[#c97945] hover:underline">
                  Infinity Construction NYC
                </Link>{" "}
                includes rust removal, structural welding, and weather-resistant
                coating. This service is for building owners needing to meet FDNY
                safety codes, providing essential emergency egress reliability,
                preventing legal violations, and extending the lifespan of metal
                structures.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] p-5 shadow-sm sm:p-7 lg:p-6 xl:p-8">
              <p className="mb-2 text-[12px] font-normal uppercase tracking-[0.15em] text-[#b66d40] sm:text-sm">
                Infinity Construction NYC
              </p>

              <h2 className="mb-3 text-[clamp(23px,2.3vw,32px)] font-normal leading-[1.3] text-[#14233b] lg:text-[clamp(22px,1.9vw,28px)]">
                Discuss Your Fire Escape Restoration Project
              </h2>

              <p className={`${paragraphStyle} mb-5 text-slate-700`}>
                Call{" "}
                <a href={contactPhoneHref} className="underline">
                  {contactPhone}
                </a>{" "}
                for immediate help with fire escape restoration and metal repair
                in NYC.
              </p>

              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#f47724] px-5 py-3 text-center text-[16px] font-bold leading-snug text-white transition duration-300 hover:bg-[#e96819]"
                >
                  Request a Quote
                </Link>

                <a
                  href={contactPhoneHref}
                  className="flex min-h-[54px] w-full flex-wrap items-center justify-center gap-2 rounded-xl border-2 border-[#76543f] bg-white px-4 py-3 text-center text-[16px] font-bold leading-snug text-[#14233b] transition duration-300 hover:border-[#9c6434] hover:bg-[#fffaf5]"
                >
                  <Phone
                    size={21}
                    strokeWidth={2.5}
                    className="shrink-0 fill-[#6b3f25] text-[#6b3f25]"
                  />
                  <span>Call {contactPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionStyle}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2 lg:gap-10">
            <div className="relative overflow-hidden rounded-lg bg-gray-100 shadow-md">
              <Image
                src="/fire-escape/fire-escape-img-1.webp"
                width={1400}
                height={900}
                alt="Certified fire escape restoration and metal repair service in NYC"
                className="h-64 w-full object-cover transition duration-500 sm:h-72 lg:h-80"
                itemProp="image"
                priority
              />
            </div>

            <div>
              <h2 className={`${headingStyle} mb-4`}>
                Is Your NYC Fire Escape Safe and Compliant?
              </h2>
              <p
                className={`${paragraphStyle} mb-6`}
                itemProp="description"
              >
                In New York City, a fire escape is more than just metal. It is a
                life-saving exit. Over time, NYC&apos;s salty air and humidity cause
                oxidation, leading to structural rust-jacking that can weaken bolts
                and platforms.
              </p>
              <p className={paragraphStyle} itemProp="description">
                At Infinity Construction NYC, we specialize in the full-scale
                restoration of fire escapes, metal railings, and fences. We help
                property owners navigate the strict requirements of the NYC
                Department of Buildings (DOB) and the FDNY, ensuring your emergency
                exits are both beautiful and battle-ready.
              </p>
            </div>
          </div>
        </section>

        <section className={sectionStyle}>
          <div className="mb-6">
            <h2 className={`${headingStyle} mb-3 sm:mb-4`}>
              Our Comprehensive Restoration and Repair Process
            </h2>
            <p className={paragraphStyle}>
              To satisfy Google SGE&apos;s preference for detailed how-to
              information, here is our expert process for metal restoration:
            </p>
          </div>

          <div
            itemProp="hasOfferCatalog"
            itemScope
            itemType="https://schema.org/OfferCatalog"
            className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6"
          >
            {[
              {
                title: "1. Structural Integrity Inspection",
                description:
                  "We identify silent killers like internal rust in support brackets, loose lead anchors, and thinning metal steps. We ensure every connection point to the building's facade is rock-solid.",
              },
              {
                title: "2. Mechanical Scraping and Rust Removal",
                description:
                  "We do not just paint over rust. We use wire brushing, sanding, or needle scaling to strip the metal down to a clean surface. This is critical for the new primer to bond correctly.",
              },
              {
                title: "3. Precision Welding and Component Replacement",
                description:
                  "If a stair or platform is too far gone, we do not patch it. We replace it. Our certified welders repair cracked joints and reinforce weak brackets using high-grade structural steel.",
              },
              {
                title: "4. Rust-Inhibitive Priming and Triple-Coat Painting",
                description:
                  "We apply a heavy-duty rust-inhibitor primer followed by specialized exterior metal enamel. This creates a multi-layer shield against the freeze-thaw cycles and salt that destroy NYC metalwork.",
              },
              {
                title: "5. Safety Load Testing and Scraping Affidavit",
                description:
                  "If required, we perform load testing to verify the system can support its rated weight. We help you maintain the documentation needed to prove your building is in compliance during city inspections.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className={`min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6 ${
                  index === 4 ? "md:col-span-2" : ""
                }`}
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/Offer"
              >
                <h3 className={`${headingStyle} mb-3`}>{step.title}</h3>
                <p className={paragraphStyle} itemProp="description">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={sectionStyle}>
          <h2 className={`${headingStyle} mb-5`}>
            Why Regular Maintenance is a Legal Necessity
          </h2>
          <div className="w-full overflow-x-auto rounded-lg">
            <table className="w-full min-w-[560px] table-auto border-collapse border border-gray-300 text-left text-sm font-normal sm:text-base">
              <thead>
                <tr className="bg-gray-100">
                  <th className="w-[30%] border border-gray-300 p-3 font-normal sm:p-4">
                    Benefit
                  </th>
                  <th className="border border-gray-300 p-3 font-normal sm:p-4">
                    Impact on NYC Property Owners
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Avoid Violations
                  </td>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Prevents failure-to-maintain violations from the DOB and
                    FDNY.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Liability Reduction
                  </td>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Ensures the safety of tenants, reducing the risk of legal
                    action during emergencies.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Cost Avoidance
                  </td>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Scraping and painting every 5 years is significantly cheaper
                    than full metal replacement.
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Aesthetic Value
                  </td>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    A freshly painted fire escape improves curb appeal for
                    Brooklyn and Manhattan townhouses.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          className={sectionStyle}
          itemProp="review"
          itemScope
          itemType="https://schema.org/Review"
        >
          <h2 className={`${headingStyle} mb-5`}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  How often should a fire escape be painted in NYC?
                </span>
                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                According to NYC code, fire escapes must be kept painted and
                free from rust. In the NYC climate, we recommend a professional
                scrape and paint every 5 to 7 years to prevent deep structural
                corrosion.
              </p>
            </details>

            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  What is scraping and painting vs. full restoration?
                </span>
                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                Scraping and painting is preventative maintenance. Full
                restoration is required when there is structural damage, such as
                holes in the steps, loose railings, or brackets pulled away from
                the brickwork.
              </p>
            </details>

            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  Can I be fined for a rusty fire escape?
                </span>
                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                Yes. NYC inspectors can issue violations for peeling paint or
                significant rust. These violations can lead to heavy fines and
                may delay property sale or refinancing.
              </p>
            </details>
          </div>
        </section>

        <section className={sectionStyle}>
          <h2 className={`${headingStyle} mb-4`}>
            Beyond Fire Escapes: Metal Railing and Fence Services
          </h2>
          <ul
            className="mb-8 list-disc space-y-3 pl-5 text-[15px] font-normal leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base"
            itemProp="hasOfferCatalog"
            itemScope
            itemType="https://schema.org/OfferCatalog"
          >
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <span itemProp="description">
                <strong className="font-normal">Wrought Iron Fences:</strong>{" "}
                Restoration of decorative perimeter fencing.
              </span>
            </li>
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <span itemProp="description">
                <strong className="font-normal">Stoop Railings:</strong>{" "}
                Securing and painting handrails for Brooklyn and Manhattan
                brownstones.
              </span>
            </li>
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <span itemProp="description">
                <strong className="font-normal">Roof Railings:</strong> Ensuring
                safety compliance for rooftop terraces and bulkheads.
              </span>
            </li>
          </ul>
        </section>

        <section className={sectionStyle}>
          <h2 className={`${headingStyle} mb-4`}>
            Why Choose Infinity Construction NYC?
          </h2>
          <ul className="mb-8 list-disc space-y-3 pl-5 text-[15px] font-normal leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
            <li>
              <strong className="font-normal">Safety First:</strong> We
              prioritize structural soundness above all else.
            </li>
            <li>
              <strong className="font-normal">Premium Materials:</strong> We
              use industrial-strength coatings designed specifically for
              NYC&apos;s harsh environment.
            </li>
            <li>
              <strong className="font-normal">Local Knowledge:</strong> We are
              experts in the specific fire escape designs found in historic
              districts like Park Slope, Harlem, and Astoria.
            </li>
            <li>
              <strong className="font-normal">Reliable Timelines:</strong> We
              work efficiently to minimize disruption to tenants while ensuring
              a flawless finish.
            </li>
          </ul>

          <p className={`${paragraphStyle} mb-6`} itemProp="description">
            Protect your tenants and your property. Do not wait for a city
            inspection to find out your fire escape is unsafe. Contact Infinity
            Construction NYC today for a professional safety evaluation.
          </p>
        </section>

        <section className="mb-12 min-w-0">
          <ServiceLinks />
        </section>

        <section className="mb-12 rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] px-5 py-8 sm:px-8 sm:py-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[clamp(23px,2.3vw,32px)] font-normal leading-[1.3] text-[#14233b] lg:text-[clamp(22px,1.9vw,28px)]">
              Start Your Project with a Free Consultation
            </p>

            <p className={`${paragraphStyle} mb-6 text-gray-700`}>
              Whether you are restoring a fire escape or repairing metal
              railings, trust the experts at Infinity Construction NYC.
            </p>

            <div
              className={`${paragraphStyle} mb-6 flex flex-col items-center gap-3 text-gray-700`}
            >
              <a
                href={contactPhoneHref}
                className="flex items-center gap-2 transition hover:text-primary"
              >
                <Phone size={20} />
                <span className="font-semibold">{contactPhone}</span>
              </a>

              <a
                href="mailto:infinityconstructionnyc@gmail.com"
                className="flex items-center gap-2 transition hover:text-primary"
              >
                <Mail size={20} />
                <span>infinityconstructionnyc@gmail.com</span>
              </a>

              <Link
                href="/"
                className="flex items-center gap-2 transition hover:text-primary"
                target="_blank"
              >
                <Globe size={20} />
                <span>www.infinityconstructionnyc.com</span>
              </Link>
            </div>

            <Link
              href="/contact"
              className="mb-4 inline-block rounded-xl bg-[#f47724] px-8 py-3 text-[16px] font-bold leading-snug text-white transition duration-300 hover:bg-[#e96819] sm:text-lg"
            >
              Request a Quote
            </Link>

            <p className="mt-2 font-semibold text-gray-800">
              Safety Without Compromise.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <PhoneCall />
    </div>
  );
};

export default FireEscapeRestorationPage;
