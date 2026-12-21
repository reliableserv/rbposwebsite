import Gallery3 from "@/components/eventspage/gallery-3";
import Hero43 from "@/components/eventspage/hero-43";
import Footer6 from "@/components/layout/footer-6";
import { collections } from "@/components/eventspage/collection";
import React from "react";
import SocialProof10 from "@/components/homepages/social-proof-10";

const EventsPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Hero43 />
      <Gallery3 collections={collections} />
      <SocialProof10 />
      <Footer6 />
    </main>
  );
};

export default EventsPage;
