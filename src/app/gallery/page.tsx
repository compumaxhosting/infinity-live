import Footer from "@/components/Footer";
import GalleryMain from "@/components/GalleryMain.";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import OurTestimonial from "@/components/OurTestimonial";
import PhoneCall from "@/components/PhoneCall";
import React from "react";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const page = () => {
  return (
    <div>
      <HeaderSpecial />
      <div className={`${merriweather.className} reference-page pt-28 sm:pt-36 lg:pt-40`}>
        <GalleryMain />
        <OurTestimonial />
      </div>
      <Footer />
      <PhoneCall />
    </div>
  );
};

export default page;
