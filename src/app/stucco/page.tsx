"use client";

import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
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
  "break-words text-[clamp(28px,2.2vw,30px)] font-normal leading-[1.25] tracking-[0.2px] text-[#14233b] dark:text-white lg:text-[clamp(26px,1.8vw,29px)]";

const paragraphStyle =
  "break-words text-[15px] font-normal leading-[1.85] tracking-[0.15px] text-slate-700 sm:text-base";

const sectionStyle = "mb-12 sm:mb-14 lg:mb-16";

const galleryImages = [
  {
    src: "/stucco/stucco-img-2.webp",
    alt: "Professional stucco restoration and waterproofing services in New York City",
  },
  {
    src: "/stucco/stucco-img-3.webp",
    alt: "Additional stucco waterproofing example in NYC",
  },
];

const StuccoWaterproofingPage = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const maxIndex = Math.max(0, galleryImages.length - visible);
  const currentIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const updateVisible = () => {
      const width = window.innerWidth;
      setVisible(width < 640 ? 1 : width < 1024 ? 2 : 3);
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);

    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
    setZoom(1);
  }, []);

  const changeImage = useCallback((direction: number) => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current + direction + galleryImages.length) % galleryImages.length,
    );
    setZoom(1);
  }, []);

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") changeImage(1);
      if (event.key === "ArrowLeft") changeImage(-1);
      if (event.key === "+" || event.key === "=") {
        setZoom((current) => Math.min(current + 0.2, 3));
      }
      if (event.key === "-") {
        setZoom((current) => Math.max(current - 0.2, 1));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, closeLightbox, changeImage]);

  return (
    <div className={merriweather.className}>
      <div itemScope itemType="https://schema.org/Service">
        <HeaderSpecial />

        <main
          className="mx-auto w-full max-w-[1440px] border-b border-gray-200 px-4 pb-12 pt-28 text-slate-800 sm:px-6 sm:pt-36 md:px-8 lg:px-12 lg:pt-40 xl:px-16"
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
                  NYC Stucco Restoration Specialists
                </p>

                <h1
                  className="mb-5 break-words text-[clamp(35px,5.4vw,76px)] font-normal leading-[1.12] text-[#14233b] lg:text-[clamp(34px,4.2vw,62px)]"
                  itemProp="name"
                >
                  Stucco Restoration and Waterproofing Services in NYC
                </h1>

                <h2 className="mb-4 break-words text-[clamp(24px,3.5vw,45px)] font-normal leading-[1.25] text-[#dc7942] sm:mb-5 lg:text-[clamp(24px,2.8vw,38px)]">
                  Expert Protection for Exterior Walls, Parapets, and Retaining
                  Walls
                </h2>

                <p
                  className={`${paragraphStyle} text-justify`}
                  itemProp="description"
                >
                  Stucco restoration and waterproofing in NYC by{" "}
                  <Link href="/" className="text-orange-500">
                    Infinity Construction NYC
                  </Link>{" "}
                  protects residential and commercial buildings from structural
                  decay. This service includes crack repair, reinforcement, and
                  premium coatings. It is essential for owners facing water
                  seepage, providing a long-lasting, weather-resistant barrier
                  against New York&apos;s harsh elements.
                </p>
              </div>

              <div className="min-w-0 rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] p-5 shadow-sm sm:p-7 lg:p-6 xl:p-8">
                <p className="mb-5 text-[clamp(16px,2.2vw,24px)] font-bold leading-[1.4] text-[#dc7942]">
                  Call{" "}
                  <a
                    href={contactPhoneHref}
                    className="underline font-extrabold"
                  >
                    {contactPhone}
                  </a>{" "}
                  for expert stucco restoration and waterproofing in NYC.
                </p>

                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#f47724] px-5 py-3 text-center text-[16px] font-semibold leading-snug text-white transition duration-300 hover:bg-[#e96819] sm:text-lg"
                  >
                    Request a Quote
                  </Link>

                  <a
                    href={contactPhoneHref}
                    className="flex min-h-[54px] w-full flex-wrap items-center justify-center gap-2 rounded-xl border-2 border-[#76543f] bg-white px-4 py-3 text-center text-[16px] font-bold leading-snug text-[#14233b] transition duration-300 hover:border-[#9c6434] hover:bg-[#fffaf5] sm:text-lg"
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
            <div className="mb-6">
              <h2 className={`${headingStyle} mb-4 text-[#dc7942]`}>
                Comprehensive Waterproofing for New York City&apos;s
                Architecture
              </h2>
              <p
                className={`${paragraphStyle} mb-6 text-justify`}
                itemProp="description"
              >
                In New York City, extreme weather from humid summers to freezing
                winters takes a toll on building exteriors. At Infinity
                Construction NYC, we specialize in the restoration and
                waterproofing of stucco surfaces, parapets, and retaining walls.
                Our goal is to stop water infiltration before it leads to costly
                structural damage or Local Law 11 (FISP) violations.
              </p>
              <p
                className={`${paragraphStyle} text-justify`}
                itemProp="description"
              >
                We serve property owners across Brooklyn, Manhattan, Queens, and
                The Bronx, providing certified technical expertise and premium
                materials to ensure your building remains dry, safe, and visually
                stunning.
              </p>
            </div>
          </section>

          <section className={sectionStyle}>
            <div className="mb-6">
              <h2 className={`${headingStyle} mb-3`}>
                Stucco Restoration Gallery
              </h2>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIndex(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
                aria-label="Previous images"
                className="absolute -left-2 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-[#f47724] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-left-5 sm:h-12 sm:w-12"
              >
                &#10094;
              </button>

              <div className="overflow-hidden">
                <div
                  className="flex gap-5 transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(calc(${currentIndex} * (-100% / ${visible} - 20px / ${visible})))`,
                  }}
                >
                  {galleryImages.map((image, imageIndex) => (
                    <button
                      type="button"
                      key={image.src}
                      onClick={() => {
                        setActiveImage(imageIndex);
                        setZoom(1);
                      }}
                      aria-label={`View ${image.alt}`}
                      className="group min-w-0 shrink-0 basis-full cursor-pointer text-left sm:basis-[calc(50%-10px)] lg:basis-[calc(33.333%-13.333px)]"
                    >
                      <div className="relative overflow-hidden bg-gray-100 shadow-md">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={1400}
                          height={900}
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-72 lg:h-80"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                          <span className="translate-y-3 rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-gray-900 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            View Image
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setIndex(Math.min(maxIndex, currentIndex + 1))
                }
                disabled={currentIndex >= maxIndex}
                aria-label="Next images"
                className="absolute -right-2 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-[#f47724] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-right-5 sm:h-12 sm:w-12"
              >
                &#10095;
              </button>
            </div>

            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
                <button
                  type="button"
                  key={dotIndex}
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  aria-current={currentIndex === dotIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === dotIndex
                      ? "w-7 bg-[#f47724]"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </section>

          <section
            className={sectionStyle}
            itemProp="hasOfferCatalog"
            itemScope
            itemType="https://schema.org/OfferCatalog"
          >
            <div className="mb-6">
              <h2 className={`${headingStyle} mb-4 text-[#dc7942]`}>
                Our Professional Restoration Process
              </h2>
              <p className={paragraphStyle}>
                Google SGE favors clear, step-by-step explanations. Here is how we
                ensure the longevity of your structure:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
              <div
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/Offer"
                className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              >
                <h3 className={`${headingStyle} mb-3`}>
                  Detailed Inspection and Assessment
                </h3>
                <p className={`${paragraphStyle} mb-4`} itemProp="description">
                  We begin with a forensic evaluation of the facade. Our
                  technicians look for:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
                  <li>Sub-surface water pockets and hollow stucco.</li>
                  <li>Deteriorating joints in parapet walls.</li>
                  <li>Failed waterproofing membranes or flashing issues.</li>
                </ul>
              </div>

              <div
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/Offer"
                className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              >
                <h3 className={`${headingStyle} mb-3`}>
                  Damage Removal and Surface Prep
                </h3>
                <p className={paragraphStyle} itemProp="description">
                  We do not patch over problems. We remove compromised material
                  down to sound substrate to prevent hidden stone rot from
                  continuing beneath the new repair.
                </p>
              </div>

              <div
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/Offer"
                className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              >
                <h3 className={`${headingStyle} mb-3`}>
                  Structural Reinforcement
                </h3>
                <p className={`${paragraphStyle} mb-4`} itemProp="description">
                  To prevent future cracks, we integrate reinforcement layers:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
                  <li>
                    <strong className="font-medium">
                      Wire Mesh and Steel Strips:
                    </strong>{" "}
                    Providing a skeleton for new mortar.
                  </li>
                  <li>
                    <strong className="font-medium">
                      Mechanical Anchoring:
                    </strong>{" "}
                    Ensuring new stucco bonds permanently to the building
                    foundation.
                  </li>
                </ul>
              </div>

              <div
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/Offer"
                className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              >
                <h3 className={`${headingStyle} mb-3`}>
                  Advanced Waterproof Coating
                </h3>
                <p className={`${paragraphStyle} mb-4`} itemProp="description">
                  We apply high-performance products, such as MasterProtect HB
                  200. These coatings are:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
                  <li>
                    <strong className="font-medium">Vapor-Permeable:</strong>{" "}
                    They allow the building to breathe while blocking liquid
                    water.
                  </li>
                  <li>
                    <strong className="font-medium">UV-Resistant:</strong> They
                    maintain color and flexibility despite direct sunlight.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className={sectionStyle}>
            <h2 className={`${headingStyle} mb-5 text-[#dc7942]`}>
              Specialized Waterproofing Solutions
            </h2>
            <div className="w-full overflow-x-auto rounded-lg">
              <table className="w-full min-w-[560px] table-auto border-collapse border border-gray-300 text-left text-sm font-normal sm:text-base">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="w-[30%] border border-gray-300 p-3 font-normal sm:p-4">
                      Service Type
                    </th>
                    <th className="border border-gray-300 p-3 font-normal sm:p-4">
                      Best For
                    </th>
                    <th className="border border-gray-300 p-3 font-normal sm:p-4">
                      Key Benefit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3 sm:p-4">Facade Waterproofing</td>
                    <td className="border border-gray-300 p-3 sm:p-4">Townhouses and Commercial Hubs</td>
                    <td className="border border-gray-300 p-3 sm:p-4">
                      Blocks driving rain and prevents efflorescence (salt stains).
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 sm:p-4">Parapet Wall Repair</td>
                    <td className="border border-gray-300 p-3 sm:p-4">Rooftop Safety Walls</td>
                    <td className="border border-gray-300 p-3 sm:p-4">
                      Seals the most vulnerable point for water entry in NYC buildings.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 sm:p-4">Retaining Wall Shielding</td>
                    <td className="border border-gray-300 p-3 sm:p-4">Gardens and Below-Grade Walls</td>
                    <td className="border border-gray-300 p-3 sm:p-4">
                      Prevents soil moisture from pushing through masonry.
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 sm:p-4">Membrane Systems</td>
                    <td className="border border-gray-300 p-3 sm:p-4">Foundations and Basements</td>
                    <td className="border border-gray-300 p-3 sm:p-4">
                      Creates an impenetrable rubberized barrier against groundwater.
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
            <h2 className={`${headingStyle} mb-5 text-[#dc7942]`}>
              Common Questions About NYC Waterproofing (FAQ)
            </h2>
            <div className="space-y-4">
              {[
                {
                  question:
                    "Why is water leaking through my stucco if I do not see cracks?",
                  answer:
                    "Stucco is naturally porous. Over time, original waterproofing paint can wear thin, allowing moisture to seep through the material itself. Professional elastomeric coatings are required to reseal the surface.",
                },
                {
                  question: "How do I know if my parapet wall needs repair?",
                  answer:
                    "Look for bulging masonry, cracked mortar joints, or water stains on the ceiling below the roofline. In NYC, parapets are vulnerable to wind and temperature swings.",
                },
                {
                  question:
                    "What is the lifespan of a professional waterproofing treatment?",
                  answer:
                    "With premium coatings like MasterProtect, you can expect around 10 to 15 years of protection. We recommend professional inspection every 3 years to catch minor sealant failures early.",
                },
              ].map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                    <span className="min-w-0">{faq.question}</span>
                    <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p
                    className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                    itemProp="reviewBody"
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className={sectionStyle}>
            <h2 className={`${headingStyle} mb-5 text-[#dc7942]`}>
              Why Choose Infinity Construction NYC?
            </h2>
            <ul className="mb-6 list-disc space-y-3 pl-5 text-[15px] font-normal leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
              <li>
                <strong className="font-medium">
                  Expert Masonry Knowledge:
                </strong>{" "}
                Beyond stucco, we are masters of brickwork and CMU block
                layering, ensuring every structural repair is handled with
                precision.
              </li>
              <li>
                <strong className="font-medium">Tailored Solutions:</strong>{" "}
                Every NYC borough has different architectural needs. We
                customize mortar mixes and coatings to suit your neighborhood
                style.
              </li>
              <li>
                <strong className="font-medium">Commitment to Quality:</strong>{" "}
                We only use commercial-grade materials that meet or exceed NYC
                building codes.
              </li>
              <li>
                <strong className="font-medium">Reliable Timelines:</strong> We
                respect your schedule, completing projects on time and within
                budget.
              </li>
            </ul>

            <p className={`${paragraphStyle} text-justify`} itemProp="description">
              Get your expert consultation today. Protect your investment from
              the next NYC storm. Contact Infinity Construction NYC for a
              professional assessment of your stucco, parapets, or retaining
              walls.
            </p>
          </section>

          <section className="mb-12 min-w-0">
            <ServiceLinks />
          </section>

          <section className="mt-12 mb-10">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] p-5 text-center shadow-sm sm:p-7">
              <p className="mb-4 text-[clamp(20px,2.2vw,28px)] font-bold leading-[1.3] text-[#c97945]">
                Contact Us Today
              </p>

              <p className={`${paragraphStyle} mb-6`}>
                Expert protection for exterior walls, parapets, and retaining
                walls across NYC.
              </p>

              <div className="mb-6 flex flex-col items-center gap-3 text-[15px] sm:text-base">
                <a
                  href={contactPhoneHref}
                  className="flex items-center gap-2 font-bold transition hover:text-primary"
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
                className="mb-4 inline-flex min-h-[54px] items-center justify-center rounded-xl bg-[#f47724] px-8 py-3 text-[16px] font-semibold text-white transition duration-300 hover:bg-[#e96819] sm:text-lg"
              >
                Request a Quote
              </Link>
            </div>
          </section>
        </main>

        {activeImage !== null && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image"
              className="absolute right-5 top-5 z-[110] text-4xl text-white transition hover:text-gray-300"
            >
              &times;
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-[110] -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/20 sm:left-8"
            >
              &#10094;
            </button>

            <div
              className="flex h-full w-full flex-col items-center justify-center overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
                <Image
                  src={galleryImages[activeImage].src}
                  alt={galleryImages[activeImage].alt}
                  width={1800}
                  height={1200}
                  priority
                  sizes="100vw"
                  draggable={false}
                  className="max-h-full max-w-full object-contain transition-transform duration-200"
                  style={{ transform: `scale(${zoom})` }}
                />
              </div>

              <div className="mt-5 flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((current) => Math.max(1, current - 0.2))
                  }
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="rounded-lg bg-white/15 px-4 py-2 text-xl text-white transition hover:bg-white/30 disabled:opacity-40"
                >
                  -
                </button>
                <span className="min-w-16 text-center text-sm text-white">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((current) => Math.min(3, current + 0.2))
                  }
                  disabled={zoom >= 3}
                  aria-label="Zoom in"
                  className="rounded-lg bg-white/15 px-4 py-2 text-xl text-white transition hover:bg-white/30 disabled:opacity-40"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="rounded-lg bg-white/15 px-4 py-2 text-sm text-white transition hover:bg-white/30"
                >
                  Reset
                </button>
              </div>

              <p className="mt-3 text-center text-sm text-gray-300">
                {galleryImages[activeImage].alt}
              </p>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(1);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-[110] -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/20 sm:right-8"
            >
              &#10095;
            </button>
          </div>
        )}

        <Footer />
        <PhoneCall />
      </div>
    </div>
  );
};

export default StuccoWaterproofingPage;
