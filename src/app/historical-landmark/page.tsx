"use client";

import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { Merriweather } from "next/font/google";
import { Phone } from "lucide-react";
import ServiceLinks from "@/components/ServiceLinks";
import HistoricalLandmarkNav from "@/components/extras/HistoricalLandmarkNav";

// Load Merriweather directly for this page.
const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const contactPhone = "347 939 5779";
const contactPhoneHref = "tel:+13479395779";

// Shared section heading style.
const headingStyle =
  "text-[clamp(28px,2.2vw,30px)] lg:text-[clamp(26px,1.8vw,29px)] font-normal leading-tight tracking-[0.2px] text-[#14233b] dark:text-white";

// Consistent body paragraph style across the entire page.
const paragraphStyle =
  "break-words text-[15px] sm:text-base font-normal leading-[1.85] tracking-[0.15px]";

const sectionStyle = "mb-12 sm:mb-14 lg:mb-16";

// ==================================================
// HISTORICAL LANDMARK GALLERY IMAGES
// ==================================================

const images = [
  {
    src: "/historical-landmark/historical-img-1.webp",
    alt: "LPC-compliant brownstone and limestone restoration in NYC",
  },
  {
    src: "/historical-landmark/historical-img-2.webp",
    alt: "Historical brownstone facade restoration",
  },
  {
    src: "/historical-landmark/historical-img-3.webp",
    alt: "Limestone building restoration in New York City",
  },
  {
    src: "/historical-landmark/historical-img-4.webp",
    alt: "Historic masonry and facade restoration",
  },
  {
    src: "/historical-landmark/historical-img-5.webp",
    alt: "Detailed brownstone architectural restoration",
  },
  {
    src: "/historical-landmark/historical-img-6.webp",
    alt: "NYC landmark building exterior restoration",
  },
];

// ==================================================
// MAIN COMPONENT
// ==================================================

const HistoricalLandmarkRestorationPage = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const maxIndex = Math.max(0, images.length - visible);
  const currentIndex = Math.min(index, maxIndex);

  // ==================================================
  // RESPONSIVE SLIDER
  // ==================================================

  useEffect(() => {
    const updateVisible = () => {
      const width = window.innerWidth;

      setVisible(width < 640 ? 1 : width < 1024 ? 2 : 3);
    };

    updateVisible();

    window.addEventListener("resize", updateVisible);

    return () => {
      window.removeEventListener("resize", updateVisible);
    };
  }, []);

  // ==================================================
  // LIGHTBOX FUNCTIONS
  // ==================================================

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
    setZoom(1);
  }, []);

  const changeImage = useCallback((direction: number) => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current + direction + images.length) % images.length,
    );

    setZoom(1);
  }, []);

  const openLightbox = (i: number) => {
    setActiveImage(i);
    setZoom(1);
  };

  // ==================================================
  // LIGHTBOX KEYBOARD CONTROLS
  // ==================================================

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();

      if (e.key === "ArrowRight") changeImage(1);

      if (e.key === "ArrowLeft") changeImage(-1);

      if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(z + 0.2, 3));
      }

      if (e.key === "-") {
        setZoom((z) => Math.max(z - 0.2, 1));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, closeLightbox, changeImage]);

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <div className={merriweather.className}>
      <HeaderSpecial />

      <main
        className="mx-auto w-full max-w-[1440px] border-b border-gray-200 px-4 pt-28 text-slate-800 sm:px-6 sm:pt-36 md:px-8 lg:px-12 lg:pt-40 xl:px-16"
        style={{ fontOpticalSizing: "auto" }}
        itemScope
        itemType="https://schema.org/Service"
      >
        {/* ================================================== */}
        {/* HERO SECTION */}
        {/* ================================================== */}

        <section
          className="mb-10 sm:mb-12 lg:mb-14"
          itemScope
          itemType="https://schema.org/LocalBusiness"
        >
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-10 xl:gap-14">
            {/* LEFT: MAIN HEADING AND INTRODUCTION */}

            <div className="min-w-0">
              <p className="mb-4 inline-block max-w-full border-b-2 border-[#e5a078] pb-2 text-[clamp(12px,1.4vw,18px)] font-normal uppercase leading-relaxed tracking-[0.12em] text-[#c97945] sm:mb-5">
                NYC Historic Property Specialists
              </p>

              <h1
                className="mb-4 break-words text-[clamp(35px,5.4vw,76px)] font-normal leading-[1.12] text-[#14233b] sm:mb-5 lg:text-[clamp(34px,4.2vw,62px)]"
                itemProp="name"
              >
                NYC Historical
                <br className="hidden sm:block" /> Landmark Restoration
              </h1>

              <h2 className="mb-4 break-words text-[clamp(24px,3.5vw,45px)] font-normal leading-[1.25] text-[#dc7942] sm:mb-5 lg:text-[clamp(24px,2.8vw,38px)]">
                Brownstone &amp; Limestone Experts
              </h2>

              <p
                className={`${paragraphStyle} max-w-[850px] text-[#14233b]`}
                itemProp="description"
              >
                Premium restoration for landmarked buildings across Brooklyn,
                Manhattan, Queens, and The Bronx.
              </p>
            </div>

            {/* RIGHT: CONTACT AND CALL TO ACTION */}

            <div className="min-w-0 rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] p-5 shadow-sm sm:p-7 lg:p-6 xl:p-8">
              <p className="mb-2 text-[12px] font-normal uppercase tracking-[0.15em] text-[#b66d40] sm:text-sm">
                Infinity Construction NYC
              </p>

              <h2 className="mb-3 text-[clamp(23px,2.3vw,32px)] font-normal leading-[1.3] text-[#14233b] lg:text-[clamp(22px,1.9vw,28px)]">
                Discuss Your Landmark Restoration Project
              </h2>

              <p className={`${paragraphStyle} mb-5 text-slate-700`}>
                Contact our team to discuss your brownstone, limestone, or
                historical facade restoration requirements.
              </p>

              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#f47724] px-5 py-3 text-center text-[16px] font-bold leading-snug text-white transition duration-300 hover:bg-[#e96819] sm:text-lg"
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

          {/* AREAS WE SERVE */}

          <div className="mt-9 w-full rounded-2xl border border-[#d8cbb8] bg-[#fff9ed] p-4 sm:mt-11 sm:p-6">
            <div className="mb-4 flex items-center gap-3 sm:gap-5">
              <span className="h-px min-w-0 flex-1 bg-[#c9bdad]" />

              <h2 className="shrink-0 text-center text-[clamp(15px,2vw,23px)] font-bold uppercase leading-snug tracking-[0.08em] text-[#14233b] lg:text-[clamp(15px,1.7vw,20px)]">
                Areas We Serve
              </h2>

              <span className="h-px min-w-0 flex-1 bg-[#c9bdad]" />
            </div>

            <HistoricalLandmarkNav />
          </div>
        </section>

        {/* ================================================== */}
        {/* FACADE RESTORATION */}
        {/* ================================================== */}

        <section className={sectionStyle}>
          <div className="mb-6">
            <h2 className="mb-3 break-words text-[clamp(29px,4.5vw,56px)] font-normal leading-[1.2] text-[#14233b] lg:text-[clamp(28px,3.2vw,46px)]">
              Expert Facade Restoration
            </h2>

            <p className={paragraphStyle}>For NYC landmarked buildings</p>
          </div>

          {/* ================================================== */}
          {/* RESPONSIVE IMAGE SLIDER */}
          {/* ================================================== */}

          <div className="relative">
            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              onClick={() => setIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              aria-label="Previous images"
              className="absolute -left-2 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-[#f47724] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-left-5 sm:h-12 sm:w-12"
            >
              &#10094;
            </button>

            {/* SLIDER TRACK */}

            <div className="overflow-hidden">
              <div
                className="flex gap-5 transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(calc(${currentIndex} * (-100% / ${visible} - 20px / ${visible})))`,
                }}
              >
                {images.map((image, i) => (
                  <button
                    type="button"
                    key={image.src}
                    onClick={() => openLightbox(i)}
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

            {/* NEXT BUTTON */}

            <button
              type="button"
              onClick={() => setIndex(Math.min(maxIndex, currentIndex + 1))}
              disabled={currentIndex >= maxIndex}
              aria-label="Next images"
              className="absolute -right-2 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-[#f47724] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-right-5 sm:h-12 sm:w-12"
            >
              &#10095;
            </button>
          </div>

          {/* SLIDER DOTS */}

          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={currentIndex === i ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === i
                    ? "w-7 bg-[#f47724]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </section>

        {/* ================================================== */}
        {/* RESTORATION PROCESS */}
        {/* ================================================== */}

        <section className={sectionStyle}>
          <div className="mb-6">
            <h2 className={`${headingStyle} mb-3 sm:mb-4`}>
              Our Restoration Process
            </h2>

            <h3 className="mb-4 text-[clamp(19px,2.2vw,27px)] font-normal leading-[1.4] text-[#14233b] lg:text-[clamp(19px,1.8vw,24px)]">
              A Scientific Approach to Historical Preservation
            </h3>

            <p className={paragraphStyle}>
              To ensure your building qualifies for SGE snapshots, we outline
              our technical process clearly:
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6"
            itemProp="hasOfferCatalog"
            itemScope
            itemType="https://schema.org/OfferCatalog"
          >
            <div
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <h3 className={`${headingStyle} mb-3`}>
                Step 1: LPC-Compliant Structural Inspection
              </h3>

              <p className={paragraphStyle} itemProp="description">
                We perform a deep-layer assessment to identify spalling,
                scaling, and cracks. This includes evaluating the mortar joints
                to prevent water infiltration and structural shifts.
              </p>
            </div>

            <div
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <h3 className={`${headingStyle} mb-3`}>
                Step 2: Custom Material Matching
              </h3>

              <p className={paragraphStyle} itemProp="description">
                We create bespoke mortar and stone mixtures, color-matched to
                your building&apos;s original 19th-century facade. This ensures
                a seamless blend that is historically accurate and physically
                compatible with the original stone.
              </p>
            </div>

            <div
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <h3 className={`${headingStyle} mb-3`}>
                Step 3: Specialized Non-Abrasive Cleaning
              </h3>

              <p className={paragraphStyle} itemProp="description">
                Using low-pressure steam and eco-friendly chemical solutions, we
                remove carbon crust, pollutants, and biological growth without
                damaging the delicate face of the historical masonry.
              </p>
            </div>

            <div
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <h3 className={`${headingStyle} mb-3`}>
                Step 4: Precision Patching and Resurfacing
              </h3>

              <p className={paragraphStyle} itemProp="description">
                Damaged layers are removed to the sound stone base. We then
                apply multiple layers of specialized mortar to recreate the
                original profiles, moldings, and cornices.
              </p>
            </div>

            <div
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:p-6 md:col-span-2"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <h3 className={`${headingStyle} mb-3`}>
                Step 5: Advanced Weatherproofing
              </h3>

              <p className={paragraphStyle} itemProp="description">
                We apply breathable, vapor-permeable sealants that protect
                against NYC&apos;s harsh freeze-thaw cycles while allowing the
                building to breathe, preventing future stone rot.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* RESTORATION BENEFITS */}
        {/* ================================================== */}

        <section className={sectionStyle}>
          <h2 className={`${headingStyle} mb-5`}>
            Why Landmark Restoration is Vital for Property Owners
          </h2>

          <div className="w-full overflow-x-auto rounded-lg">
            <table className="w-full min-w-[560px] table-auto border-collapse border border-gray-300 text-left text-sm font-normal sm:text-base">
              <thead>
                <tr className="bg-gray-100">
                  <th className="w-[30%] border border-gray-300 p-3 font-normal sm:p-4">
                    Benefit
                  </th>

                  <th className="border border-gray-300 p-3 font-normal sm:p-4">
                    Description
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Code Compliance
                  </td>

                  <td className="border border-gray-300 p-3 sm:p-4">
                    Avoid costly LPC violations and Department of Buildings
                    (DOB) stop-work orders.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Increased ROI
                  </td>

                  <td className="border border-gray-300 p-3 sm:p-4">
                    Professionally restored facades significantly increase
                    market value in historic districts.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-300 p-3 sm:p-4">
                    Local Law 11 (FISP)
                  </td>

                  <td className="border border-gray-300 p-3 sm:p-4">
                    Regular restoration helps buildings over 6 stories pass
                    mandatory facade inspections.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ================================================== */}
        {/* FREQUENTLY ASKED QUESTIONS */}
        {/* ================================================== */}

        <section
          className={sectionStyle}
          itemProp="review"
          itemScope
          itemType="https://schema.org/Review"
        >
          <h2 className={`${headingStyle} mb-5`}>
            Common Questions About NYC Landmark Restoration
          </h2>

          <div className="space-y-4">
            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  Do I need an LPC permit for brownstone facade repair?
                </span>

                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                Yes. Any work that alters the exterior of a landmarked building
                or a building within a historic district requires a permit from
                the Landmarks Preservation Commission (LPC). We assist owners in
                obtaining the necessary Certificate of Appropriateness.
              </p>
            </details>

            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  What causes brownstone to crumble or spall?
                </span>

                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                NYC&apos;s moisture and freeze-thaw cycles cause water to enter
                the stone&apos;s layers. When the water freezes, it expands and
                forces the outer layers to flake off. Professional resurfacing
                is required to stop this decay.
              </p>
            </details>

            <details className="group rounded-xl border border-gray-300 bg-white p-4 transition-colors sm:p-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[clamp(15px,1.3vw,18px)] font-normal leading-[1.7]">
                <span className="min-w-0">
                  How do I choose the right contractor for a landmarked
                  building?
                </span>

                <span className="shrink-0 text-xl text-orange-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p
                className={`${paragraphStyle} mt-4 text-left lg:text-justify`}
                itemProp="reviewBody"
              >
                Ensure the contractor has experience with NYC-specific
                materials, understands the Administrative Code, and uses
                custom-mixed mortars rather than off-the-shelf cement, which can
                damage historical stone.
              </p>
            </details>
          </div>
        </section>

        {/* ================================================== */}
        {/* ADDITIONAL SERVICES */}
        {/* ================================================== */}

        <section className={sectionStyle}>
          <h2 className={`${headingStyle} mb-4`}>
            Beyond Restoration: Masonry and Construction Services
          </h2>

          <h3 className="mb-4 text-[clamp(19px,2vw,26px)] font-normal leading-[1.4] text-[#14233b] lg:text-[clamp(19px,1.8vw,24px)]">
            Expert Brickwork and CMU Block Layering
          </h3>

          <ul className="mb-8 list-disc space-y-3 pl-5 text-[15px] font-normal leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
            <li>
              <strong className="font-normal">Precision Brickwork:</strong>{" "}
              Perfect alignment and mortar application for extensions and new
              builds.
            </li>

            <li>
              <strong className="font-normal">CMU Block Layering:</strong>{" "}
              Durable, high-strength foundation and wall construction tailored
              to your design vision.
            </li>

            <li>
              <strong className="font-normal">Tailored Solutions:</strong> We
              work within your budget and timeline without compromising on
              craftsmanship.
            </li>
          </ul>

          <h2 className={`${headingStyle} mb-4`}>Serving All NYC Boroughs</h2>

          <ul className="mb-6 list-disc space-y-2 pl-5 text-[15px] leading-[1.85] tracking-[0.15px] sm:pl-6 sm:text-base">
            <li>Brooklyn</li>
            <li>Manhattan</li>
            <li>The Bronx and Queens</li>
          </ul>
        </section>

        {/* ================================================== */}
        {/* SERVICE LINKS */}
        {/* ================================================== */}

        <section className="mb-12 min-w-0">
          <ServiceLinks />
        </section>

        {/* ================================================== */}
        {/* FINAL CONTACT SECTION */}
        {/* ================================================== */}
      </main>

      {/* ================================================== */}
      {/* LIGHTBOX */}
      {/* ================================================== */}

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          {/* CLOSE BUTTON */}

          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image"
            className="absolute right-5 top-5 z-[110] text-4xl text-white transition hover:text-gray-300"
          >
            &times;
          </button>

          {/* PREVIOUS IMAGE */}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              changeImage(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-[110] -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white transition hover:bg-white/20 sm:left-8"
          >
            &#10094;
          </button>

          {/* ACTIVE IMAGE AND CONTROLS */}

          <div
            className="flex h-full w-full flex-col items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
              <Image
                src={images[activeImage].src}
                alt={images[activeImage].alt}
                width={1800}
                height={1200}
                priority
                sizes="100vw"
                draggable={false}
                className="max-h-full max-w-full object-contain transition-transform duration-200"
                style={{
                  transform: `scale(${zoom})`,
                }}
              />
            </div>

            {/* ZOOM CONTROLS */}

            <div className="mt-5 flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, z - 0.2))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="rounded-lg bg-white/15 px-4 py-2 text-xl text-white transition hover:bg-white/30 disabled:opacity-40"
              >
                −
              </button>

              <span className="min-w-16 text-center text-sm text-white">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, z + 0.2))}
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

            {/* IMAGE CAPTION */}

            <p className="mt-3 text-center text-sm text-gray-300">
              {images[activeImage].alt}
            </p>
          </div>

          {/* NEXT IMAGE */}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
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
  );
};

export default HistoricalLandmarkRestorationPage;
