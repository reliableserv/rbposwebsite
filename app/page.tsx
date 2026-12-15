import Hero20 from "@/components/homepages/hero-20";
import Features12 from "@/components/homepages/features-12";
import SocialProof10 from "@/components/homepages/social-proof-10";
import Faq11 from "@/components/homepages/faq-11";
import Faq9 from "@/components/homepages/faq-9";
import Logos2 from "@/components/homepages/logos-2";
import Footer5 from "@/components/homepages/footer-5";
import Navigation9 from "@/components/homepages/navigation-9";

/**
 * Untitled landing page
 *
 * Composed with the React Bits Landing Builder.
 *
 * The wrapper below sets `--rb-section-min-h: 0px`, which lets content
 * sections take their natural height instead of each filling the viewport.
 * Remove it and every section reverts to full-screen, which is the correct
 * behaviour when a block is used on its own.
 */
export default function Page() {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Hero20 />
      <Features12 />
      <SocialProof10 />
      <Faq11 />
      <Faq9 />
      <Logos2 />
      <Footer5 />
      <Navigation9 />
    </main>
  );
}
