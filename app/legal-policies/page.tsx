import Footer6 from "@/components/layout/footer-6";
import Navigation9 from "@/components/layout/navigation-9";
import LegalPolicies from "@/components/legalpoliciespages/legalpolicies";
import React from "react";

const LegalPoliciesPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      {/* <Navigation9 /> */}
      <LegalPolicies />
      <Footer6 />
    </main>
  );
};

export default LegalPoliciesPage;
