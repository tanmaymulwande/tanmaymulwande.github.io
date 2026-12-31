import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanmay Mulwande — Senior Analyst | P&C Insurance Operations",
  description:
    "Executive portfolio of Tanmay Mulwande — Senior Analyst with 6+ Years of Experience in P&C Insurance Operations, Claims Management, Policy Administration, and Process Excellence.",
  keywords: [
    "Tanmay Mulwande",
    "Senior Analyst",
    "P&C Insurance Operations",
    "Claims Management",
    "Policy Administration",
    "Process Excellence",
    "Arthur J. Gallagher",
    "Insurance Operations",
  ],
  authors: [{ name: "Tanmay Mulwande" }],
  openGraph: {
    title:
      "Tanmay Mulwande — Driving Operational Excellence Through Precision and Experience.",
    description:
      "Senior Analyst | P&C Insurance Operations | Claims Management | Process Excellence. 6+ Years of Experience.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#FFFFFF] font-sans text-[#20242A] antialiased">
        <noscript>
          <style>{`[data-intro-loader] { display: none !important; } .hero-stagger, .hero-plate, .reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
