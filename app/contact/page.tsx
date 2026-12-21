import Contact5 from "@/components/contactpages/contact-5";
import Footer6 from "@/components/layout/footer-6";
import Navigation9 from "@/components/layout/navigation-9";
import React from "react";

const ContactPage = () => {
  return (
    <main
      className="w-full"
      style={{ "--rb-section-min-h": "0px" } as React.CSSProperties}
    >
      <Contact5 />
      <Footer6 />
    </main>
  );
};

export default ContactPage;
