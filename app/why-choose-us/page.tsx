import Logos2 from "@/components/homepages/logos-2";
import Footer6 from "@/components/layout/footer-6";
import Hero20 from "@/components/whychooseuspages/hero-20";
import React from "react";

const WhyChooseUsPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Hero20 />
      <Logos2 />
      <Footer6 />
    </main>
  );
};

export default WhyChooseUsPage;
