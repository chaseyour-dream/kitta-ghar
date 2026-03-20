import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NavSpacer from "@/components/NavSpacer";
import SocialSidebar from "@/components/SocialSidebar";
import { getSiteConfig } from "@/lib/api";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lalpurja Nepal | Buy & Rent Properties in Nepal",
  description: "Find verified properties for sale and rent across all 77 districts of Nepal. Lalpurja Nepal — your trusted real estate partner.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteConfig = await getSiteConfig();

  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased bg-white text-gray-900`}>
        <Navbar siteConfig={siteConfig} />
        <NavSpacer />
        <SocialSidebar siteConfig={siteConfig} />
        {children}
        <Footer siteConfig={siteConfig} />
      </body>
    </html>
  );
}
