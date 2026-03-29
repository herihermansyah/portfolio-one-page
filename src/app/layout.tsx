import type {Metadata} from "next";
import {Lato} from "next/font/google";
import "./globals.css";
import SiteLayouts from "./layouts/site-layouts";

const latoFonts = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "heri hermansyah",
  description: "portfolio heri hermansyah",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${latoFonts.className} h-full antialiased`}>
      <body className="bg-black text-white">
        <SiteLayouts>{children}</SiteLayouts>
      </body>
    </html>
  );
}
