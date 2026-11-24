import type { Metadata, Viewport } from "next";
import { Cinzel, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Headings: Cinzel (variable font, so no weight list is needed)
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

// Body: Lato
const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lightpathway.in"),
  title: {
    default: "LightPathWay | Crystals, Tarot & Energy Healing",
    template: "%s | LightPathWay",
  },
  description:
    "A spiritual wellness destination for crystals, tarot, Reiki, chakra balancing and Akashic Records readings.",
  openGraph: {
    type: "website",
    siteName: "LightPathWay",
    locale: "en_IN",
    url: "https://lightpathway.in",
  },
};

export const viewport: Viewport = {
  themeColor: "#263b32",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${lato.variable}`}>
      <body>
        <Navbar />
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
