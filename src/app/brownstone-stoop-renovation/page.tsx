import BrownstoneStoopRestoration from "@/components/BrownstoneStoopRestoration";
import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import ProjectsSection from "@/components/ProjectsSection";
import React from "react";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const BrownstoneStoopRenovationPage = () => {
  return (
    <div>
      <HeaderSpecial />
      <main
        className={`${merriweather.className} brownstone-reference-page container mx-auto pt-36 pb-12 text-base leading-relaxed sm:pt-32 sm:text-lg md:pt-32`}
      >
        <BrownstoneStoopRestoration />
        <ProjectsSection />
      </main>

      <Footer />
      <PhoneCall />
    </div>
  );
};

export default BrownstoneStoopRenovationPage;
