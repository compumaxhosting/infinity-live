import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import Portfolio from "@/components/Portfolio";
import PortfolioTwo from "@/components/PortfolioTwo";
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
        <Portfolio />
        <PortfolioTwo />
      </div>
      <Footer />
      <PhoneCall />
    </div>
  );
};

export default page;
