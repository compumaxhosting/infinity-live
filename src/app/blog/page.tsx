import React from "react";
import BlogData from "@/components/BlogSection";
import { BlogsOverview } from "@/components/extras/BlogsOverview";
import Footer from "@/components/Footer";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const Page = () => {
  return (
    <div>
      {/* Page Layout */}
      <div>
        <BlogsOverview />
        <HeaderSpecial />
        <div className={`${merriweather.className} reference-page border-b border-gray-200 pt-28 sm:pt-36 lg:pt-40`}>
          <BlogData />
        </div>
        <Footer />

        <PhoneCall />
      </div>
    </div>
  );
};

export default Page;
