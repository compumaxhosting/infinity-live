import OurServices from "../components/servicesSection/OurServices";
import CarouselSection from "../components/carouselSection/CarouselSection";
import Footer from "../components/Footer";
import HeroSection from "../components/Hero";
import MapComponent from "../components/MapComponent";
import ServicesSection from "@/components/ContactSection";
import SocialLinks from "@/components/SocialLinks";
import OurTestimonial from "@/components/OurTestimonial";
import OurAffiliatesSection from "@/components/OurAffiliatesSection";
import ContactScroll from "@/components/extras/ContactScroll";
import PhoneCall from "@/components/PhoneCall";
import FaqHomeSection from "@/components/FaqHomeSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import RestorationProcess from "@/components/RestorationProcess";
import ServiceAreas from "@/components/ServiceAreas";
import { Merriweather } from "next/font/google";
import HeaderSpecial from "@/components/headerSection/HeaderSpecial";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

export default function Home() {
  return (
    <>
      {/* Page Sections */}
      <HeaderSpecial />
      <main className={`${merriweather.className} reference-typography`}>
        <CarouselSection />
        <HeroSection />
        <OurServices />
        <WhyChooseUs />
        <RestorationProcess />
        <ServiceAreas />
        <FaqHomeSection />
        <OurTestimonial />
        <OurAffiliatesSection />
        <ServicesSection />
        <SocialLinks />
        <ContactScroll />
        <MapComponent />
      </main>
      <Footer />
      <PhoneCall />
    </>
  );
}
