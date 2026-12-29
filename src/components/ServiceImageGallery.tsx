"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

type GalleryImage = {
  src: string;
  alt: string;
};

type ServiceImageGalleryProps = {
  title?: string;
  description?: ReactNode;
  descriptionItemProp?: string;
  images: GalleryImage[];
  showControls?: boolean;
  showHeading?: boolean;
  fullWidth?: boolean;
  className?: string;
  maxVisibleSlides?: 1 | 2 | 3;
  imageItemProp?: string;
  imageSizes?: string;
  preload?: boolean;
  children?: ReactNode;
};

const ServiceImageGallery = ({
  title,
  description,
  images,
  showControls: showControlsProp,
  showHeading = true,
  fullWidth = false,
  className = "mb-12 sm:mb-14 lg:mb-16",
  maxVisibleSlides = 3,
  descriptionItemProp,
  imageItemProp,
  imageSizes,
  preload = false,
  children,
}: ServiceImageGalleryProps) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState<number>(maxVisibleSlides);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const maxIndex = Math.max(0, images.length - visible);
  const currentIndex = Math.min(index, maxIndex);
  const canSlide = maxIndex > 0;
  const showControls = showControlsProp ?? canSlide;

  useEffect(() => {
    const updateVisible = () => {
      const width = window.innerWidth;
      const responsiveVisible = width < 640 ? 1 : width < 1024 ? 2 : 3;
      setVisible(Math.min(maxVisibleSlides, responsiveVisible));
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);

    return () => window.removeEventListener("resize", updateVisible);
  }, [maxVisibleSlides]);

  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, images.length]);

  return (
    <section className={className}>
      {showHeading && (title || description) && (
        <div className="mb-6">
          {title && (
            <h2 className="mb-3 break-words text-[clamp(29px,4.5vw,56px)] font-normal leading-[1.2] text-[#14233b] lg:text-[clamp(28px,3.2vw,46px)]">
              {title}
            </h2>
          )}
          {description && (
            <p
              className="break-words text-[15px] font-normal leading-[1.85] tracking-[0.15px] sm:text-base"
              itemProp={descriptionItemProp}
            >
              {description}
            </p>
          )}
        </div>
      )}
      {children}

      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(${currentIndex} * (-100% / ${visible} - 20px / ${visible})))`,
            }}
          >
            {images.map((image, imageIndex) => (
              <button
                type="button"
                key={image.src}
                onClick={() => setActiveImage(imageIndex)}
                aria-label={`View ${image.alt}`}
                className={`group min-w-0 shrink-0 cursor-pointer text-left ${
                  fullWidth
                    ? "basis-full"
                    : "basis-full sm:basis-[calc(50%-10px)] lg:basis-[calc(33.333%-13.333px)]"
                }`}
              >
                <div className="relative overflow-hidden bg-gray-100 shadow-md">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1400}
                    height={900}
                    sizes={
                      imageSizes ??
                      (fullWidth
                        ? "(max-width: 1023px) 100vw, 50vw"
                        : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw")
                    }
                    itemProp={imageItemProp}
                    preload={preload}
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

        {showControls && (
          <>
            <button
              type="button"
              onClick={() => setIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              aria-label="Previous images"
              className="absolute -left-2 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-gray-800 shadow-lg transition hover:bg-[#f47724] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:-left-5 sm:h-12 sm:w-12"
            >
              &#10094;
            </button>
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
          </>
        )}
      </div>

      {showControls && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, slideIndex) => (
            <button
              type="button"
              key={slideIndex}
              onClick={() => setIndex(slideIndex)}
              aria-label={`Go to slide ${slideIndex + 1}`}
              aria-current={currentIndex === slideIndex ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === slideIndex
                  ? "w-7 bg-[#f47724]"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}

      {activeImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[activeImage].alt}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close image viewer"
            className="absolute inset-0 bg-black/90"
          />
          <div className="relative z-10 flex max-h-full max-w-full items-center justify-center">
            <Image
              src={images[activeImage].src}
              alt={images[activeImage].alt}
              width={1600}
              height={1100}
              sizes="100vw"
              className="max-h-[90vh] w-auto max-w-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage(
                      (activeImage - 1 + images.length) % images.length,
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-gray-900 sm:left-4 sm:h-12 sm:w-12"
                >
                  &#10094;
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage((activeImage + 1) % images.length)
                  }
                  aria-label="Next image"
                  className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-gray-900 sm:right-4 sm:h-12 sm:w-12"
                >
                  &#10095;
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close image viewer"
              className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-gray-900 shadow-lg sm:-right-4 sm:-top-4"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServiceImageGallery;
