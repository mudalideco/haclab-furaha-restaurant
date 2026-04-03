import type { Metadata } from "next";
import { DM_Serif_Display, Nunito, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Furaha Restaurant & Lounge | Authentic Swahili Fine Dining in Kampala",
  description: "Kampala's first world-class fine dining Swahili restaurant. Authentic spices, warm hospitality, and unforgettable moments on Makerere Hill. Catering services available.",
  keywords: "Swahili restaurant, fine dining Kampala, authentic Swahili cuisine, catering Kampala, Makerere Hill restaurant, Furaha restaurant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Analytics 4 - MANDATORY */}
        <Script 
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'}`}
          strategy="afterInteractive"
        />
        <Script id="ga-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'}');
          `}
        </Script>
      </head>
      <body className={`${dmSerif.variable} ${nunito.variable} ${playfair.variable} min-h-full flex flex-col bg-[#FFFAF5] text-[#2D1B0E]`}>
        {children}
      </body>
    </html>
  );
}
