 "use client";

import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import PhoneCall from "@/components/PhoneCall";
import { Phone, Mail, Globe } from "lucide-react";
import ServiceLinks from "@/components/ServiceLinks";
import Image from "next/image";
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
    src: "/historical-landmark/historical-img-1.webp",
    alt: "Brownstone Facade Restoration",
  },
  {
    src: "/historical-landmark/brownstone-facade-brooklyn.webp",
    alt: "Brownstone facade restoration in Brooklyn",
  },
  {
    src: "/historical-landmark/brownstone-facade-restoration-manhattan.webp",
    alt: "Brownstone facade restoration in Manhattan",
  },
  {
    src: "/historical-landmark/brownstone-facade-restoration-queens.webp",
    alt: "Brownstone facade restoration in Queens",
  },
  {
    src: "/historical-landmark/brownstone-facade-restoration-the-bronx.webp",
    alt: "Brownstone facade restoration in The Bronx",
  },
];

const BrickCMULayeringPage = () => {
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
          {/* HERO SECTION */}
          <section className="mb-10 sm:mb-12 lg:mb-14">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-10 xl:gap-14">
              <div className="min-w-0">
                <p className="mb-4 inline-block max-w-full border-b-2 border-[#e5a078] pb-2 text-[clamp(12px,1.4vw,18px)] font-normal uppercase leading-relaxed tracking-[0.12em] text-[#c97945] sm:mb-5">
                  NYC Brownstone Restoration Specialists
                </p>

                <h1
                  className="mb-5 break-words text-[clamp(35px,5.4vw,76px)] font-normal leading-[1.12] text-[#14233b] lg:text-[clamp(34px,4.2vw,62px)]"
                  itemProp="name"
                >
                  Brownstone Facade Restoration
                  <br className="hidden sm:block" /> in Brooklyn, Manhattan,
                  Queens, and The Bronx
                </h1>

                <p
                  className={`${paragraphStyle} max-w-[850px] text-[#14233b]`}
                  itemProp="description"
                >
                  Brownstone facade restoration protects historic buildings from
                  structural deterioration, water damage, and weathering while
                  preserving their original architectural character.
                </p>
                <p className={`${paragraphStyle} text-justify`}>
                  Infinity Construction NYC provides{" "}
                  <Link href="/" className="text-orange-600 hover:underline">
                    expert brownstone restoration services
                  </Link>{" "}
                  across Brooklyn, Manhattan, Queens, and the Bronx using proven
                  masonry restoration techniques and historically compatible
                  materials.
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
                  for immediate masonry consultation in NYC.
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
          </section>

          {/* BROWNSTONE FACADE GALLERY */}
          <section className={sectionStyle}>
            <div className="mb-6">
              <h2 className={`${headingStyle} mb-3`}>
                Brownstone Facade Restoration Gallery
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

          {/* PROFESSIONAL SERVICES */}
          <section className={sectionStyle}>
            <div className="mb-6">
              <h2 className={`${headingStyle} mb-3`}>
                Professional Brownstone Restoration Services
              </h2>
              <p className={paragraphStyle}>
                Proper restoration extends the lifespan of brownstone buildings
                and helps maintain their historic value through expert
                craftsmanship and preservation-focused repair techniques.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
              {[
                "Brownstone facade restoration Brooklyn",
                "Brownstone facade repair Manhattan",
                "Brownstone restoration Queens",
                "Brownstone facade renovation Bronx",
                "Historic brownstone restoration NYC",
                "Brownstone masonry contractor Brooklyn",
                "Brownstone facade replacement Manhattan",
                "Brownstone exterior restoration Queens",
                "Brownstone stone repair Bronx",
                "Landmark facade restoration NYC",
              ].map((service) => (
                <div
                  key={service}
                  className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 text-[15px] font-normal leading-[1.85] text-slate-700 sm:p-2 lg:mx-8 sm:text-base lg:p-3 text-center"
                >
                  {service}
                </div>
              ))}
            </div>

            <p className={`${paragraphStyle} mt-6 text-justify`}>
              Infinity Construction NYC restores deteriorated sandstone, repairs
              cracked facades, replaces damaged lintels, restores decorative
              cornices, repoints failing mortar joints, resurfaces weathered
              brownstone, waterproofs exterior walls, and rebuilds historic
              stoops. Every project begins with a detailed facade assessment to
              identify moisture intrusion, structural movement, masonry
              deterioration, and aging materials before recommending the most
              effective restoration solution.
            </p>
          </section>

          {/* WHY CHOOSE */}
          <section className={sectionStyle}>
            <h2 className={`${headingStyle} mb-4 text-[#dc7942]`}>
              Why Choose Infinity Construction NYC?
            </h2>

            <p className={`${paragraphStyle} mb-6 text-justify`}>
              Experienced craftsmanship and preservation-focused methods deliver
              durable, code-compliant brownstone restoration that preserves both
              the beauty and structural integrity of historic properties
              throughout New York City.
            </p>

            <p className={`${paragraphStyle} mb-6 text-justify`}>
              The company specializes in brownstone facade contractors Brooklyn,
              brownstone waterproofing Manhattan, brownstone lintel repair
              Queens, brownstone cornice restoration Bronx, brownstone masonry
              repair Brooklyn, brownstone stoop restoration Manhattan,
              brownstone facade resurfacing Queens, brownstone crack repair
              Bronx, brownstone facade preservation NYC, brownstone sandstone
              restoration Brooklyn, brownstone facade maintenance Manhattan,
              brownstone building restoration Queens, brownstone pointing
              contractor Bronx, and professional brownstone restoration NYC.
            </p>

            <p className={`${paragraphStyle} text-justify`}>
              Using premium restoration materials, traditional masonry
              techniques, and modern waterproofing systems, Infinity
              Construction NYC helps property owners preserve the beauty,
              safety, and value of New York City&apos;s iconic brownstone
              buildings. Whether your property requires localized repairs or
              complete facade restoration, our team delivers reliable
              workmanship designed to withstand New York&apos;s demanding
              climate while maintaining the building&apos;s historic appearance.
            </p>
          </section>

          <section className="mb-12 min-w-0">
            <ServiceLinks />
          </section>

          {/* FINAL CONTACT SECTION */}
          <section className="mt-12 mb-10">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#e2d4c5] bg-[#fff9ed] p-5 text-center shadow-sm sm:p-7">
              <p className="mb-4 text-[clamp(20px,2.2vw,28px)] font-bold leading-[1.3] text-[#c97945]">
                Start Your Project with a Free Consultation
              </p>

              <p className={`${paragraphStyle} mb-6`}>
                Whether you are building a new foundation or restoring a
                historical facade, trust the masonry experts at Infinity
                Construction NYC.
              </p>

              <div className="mb-6 flex flex-col items-center gap-3 text-[15px] sm:text-base">
                <a
                  href={contactPhoneHref}
                  className="flex items-center gap-2 font-bold transition hover:text-primary"
                >
                  <Phone size={20} />
                  <span className="font-extrabold">{contactPhone}</span>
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
                className="mb-4 inline-flex min-h-[54px] items-center justify-center rounded-xl bg-[#f47724] px-8 py-3 text-[16px] font-bold text-white transition duration-300 hover:bg-[#e96819] sm:text-lg"
              >
                Request a Quote
              </Link>

              <p className="mt-6 font-semibold text-gray-800">
                Quality Masonry. Built to Last.
              </p>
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

export default BrickCMULayeringPage;
