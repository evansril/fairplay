import type { Metadata } from "next";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const serif = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fair Play Promotions | Event organising and sports promotion in Ghana",
    template: "%s | Fair Play Promotions",
  },
  description:
    "Fair Play Promotions plans and runs corporate events, conferences, award ceremonies, product launches and sports events across Ghana.",
  openGraph: {
    siteName: "Fair Play Promotions",
    type: "website",
    locale: "en_GH",
    images: [{ url: "/playfair.png", width: 2000, height: 1335 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GH" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
