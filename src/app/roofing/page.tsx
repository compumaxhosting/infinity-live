import HeaderSpecial from "@/components/headerSection/HeaderSpecial";
import PhoneCall from "@/components/PhoneCall";
import Footer from "@/components/Footer";
import Roofing from "@/components/service-areas/Roofing";
const Page = () => {
  return (
    <div className="brownstone-reference-page">
      <HeaderSpecial />
      <Roofing />
      <Footer />
      <PhoneCall />
    </div>
  );
};

export default Page;
