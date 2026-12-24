"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import SidebarMenu from "./SidebarMenu";
import Navbar from "./Navbar";

const subscribeToScroll = (onStoreChange: () => void) => {
  window.addEventListener("scroll", onStoreChange);
  return () => window.removeEventListener("scroll", onStoreChange);
};
const getScrollSnapshot = () => window.scrollY > 20;
const getServerScrollSnapshot = () => false;

const Header: React.FC = () => {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerScrollSnapshot,
  );

  return (
    <header
      className={`fixed top-0 z-30 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-none"
      }`}
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <div className="container mx-auto flex flex-wrap items-center justify-between">
        {/* Left: Logo + Text */}
        <div className="flex flex-shrink-0 items-center gap-2">
          <Link href="/" aria-label="Infinity Construction NYC Home">
            <Image
              src="/infinity_logo_new.webp"
              alt="Infinity Construction NYC Logo"
              width={120}
              height={40}
              priority
              className="w-20 cursor-pointer xs:w-24 sm:w-28 2xl:w-32"
            />
          </Link>

          {/* Company Name & Slogan */}
          <div className="flex min-w-0 flex-col justify-center truncate">
            <p
              className="truncate text-sm font-semibold leading-tight text-stone-950 xs:text-base sm:text-xl"
              style={{ fontFamily: "var(--font-forum)" }}
              itemProp="name"
            >
              Infinity Construction NYC
            </p>

            <p
              className="truncate text-xs leading-tight text-stone-700 xs:text-sm sm:text-lg"
              style={{ fontFamily: "var(--font-forum)" }}
              itemProp="slogan"
            >
              Quality is our Specialty
            </p>
          </div>
        </div>

        {/* Right: Desktop Navbar / Mobile Menu */}
        <div className="mt-2 flex items-center gap-2 xs:mt-0 xs:gap-3">
          {/* Desktop Navbar */}
          <nav className="hidden xl:block">
            <Navbar />
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden">
            <SidebarMenu aria-label="Mobile menu" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
