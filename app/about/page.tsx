import About7 from "@/components/aboutpages/about-7";
import Gallery2 from "@/components/aboutpages/gallery-2";
import Hero11 from "@/components/aboutpages/hero-11";
import Showcase1 from "@/components/aboutpages/showcase-1";
import Logos2 from "@/components/homepages/logos-2";
import Footer6 from "@/components/layout/footer-6";
import Navigation9 from "@/components/layout/navigation-9";
import React from "react";

const AboutPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      {/* <Navigation9 /> */}
      <Hero11 />
      <Showcase1 />
      <About7 />
      <Gallery2 />
      <Logos2 />
      <Footer6 />
    </main>
  );
};

export default AboutPage;
