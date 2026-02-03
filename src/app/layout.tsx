import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DionAI from "@/components/DionAI"; // Ensure the path matches your file structure

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dion Digital Agency | Scale Your Brand Beyond Limits",
    template: "%s | Dion Digital Agency",
  },
  description: 
    "Dion Digital Agency (DionGroups) is a performance-driven marketing company focused on scaling D2C brands and lead-generation businesses through data-backed advertising and revenue-focused sales systems.",
  keywords: [
    "Dion Digital Agency",
    "DionGroups",
    "Performance Marketing Bengaluru",
    "D2C Brand Scaling",
    "Meta Verified Partner",
    "Lead Generation",
    "Saikiran Ambuthoti",
    "Digital Marketing India"
  ],
  authors: [{ name: "Saikiran Ambuthoti" }],
  creator: "Dion Digital Agency",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://diongroups.com", 
    siteName: "Dion Digital Agency",
    title: "Dion Digital Agency | Performance Marketing Experts",
    description: "Engineering unstoppable growth for D2C brands and service-based businesses.",
    images: [
      {
        url: "/og-image.jpg", 
        width: 1200,
        height: 630,
        alt: "Dion Digital Agency",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body 
        className={`${inter.variable} font-sans antialiased bg-[#0a0a0a] text-white selection:bg-blue-500/30`}
      >
        {/* Main Page Content */}
        {children}

        {/* 
            Global AI Assistant 
            Stays at the bottom-right across all pages
        */}
        <DionAI />
      </body>
    </html>
  );
}