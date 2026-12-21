import Footer6 from "@/components/layout/footer-6";
import Banner2 from "@/components/servicepages/banner-2";
import Features10 from "@/components/servicepages/features-10";
import Features7 from "@/components/servicepages/features-7";
import Features8 from "@/components/servicepages/features-8";
import Hero10 from "@/components/servicepages/hero-10";
import React from "react";

const ServicesPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Hero10 />
      <Features8 />
      <Features10 />
      <Features7 />
      <Banner2 />
      <Footer6 />
    </main>
  );
};

export default ServicesPage;
