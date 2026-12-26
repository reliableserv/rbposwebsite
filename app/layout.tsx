import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navigation9 from "@/components/layout/navigation-9";
import Banner3 from "@/components/layout/banner-3";
import { Analytics } from "@vercel/analytics/next";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RBPOS - Reliable BPO Services",
  description:
    "Built for the travel industry, RBPOS is a reliable BPO services provider that offers back-office and customer support solutions to help businesses streamline their operations and enhance customer experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${roboto.variable} antialiased`}>
        <Navigation9 />
        {children}
        <Banner3 />
        <Analytics />
      </body>
    </html>
  );
}
