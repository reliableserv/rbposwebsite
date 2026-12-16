import Hero20 from "@/components/homepages/hero-20";
import Features12 from "@/components/homepages/features-12";
import SocialProof10 from "@/components/homepages/social-proof-10";
import Faq11 from "@/components/homepages/faq-11";
import Faq9 from "@/components/homepages/faq-9";
import Logos2 from "@/components/homepages/logos-2";
import Footer6 from "@/components/layout/footer-6";
import Navigation9 from "@/components/layout/navigation-9";
import Gallery4 from "@/components/homepages/gallery-4";
import Mission from "@/components/homepages/missionvision";

export default function Page() {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Navigation9 />
      <Hero20 />
      {/* <Features12 /> */}
      <Mission />
      <Gallery4 />
      <SocialProof10 />
      <Faq11 />
      {/* <Faq9 /> */}
      <Logos2 />
      <Footer6 />
    </main>
  );
}
