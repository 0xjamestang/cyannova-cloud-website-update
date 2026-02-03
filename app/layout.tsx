import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteCopy } from "@/content/copy";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://cyannova-cloud.com"),
  title: {
    default: "Cyannova Cloud | Global AWS Cloud Services",
    template: "%s | Cyannova Cloud"
  },
  description: siteCopy.description,
  openGraph: {
    title: "Cyannova Cloud | Global AWS Cloud Services",
    description: siteCopy.description,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyannova Cloud | Global AWS Cloud Services",
    description: siteCopy.description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="min-h-screen bg-background text-dark">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
