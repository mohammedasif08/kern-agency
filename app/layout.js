import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Kern — Brand & Web Design Studio",
  description:
    "Kern is a brand and web design studio that gives ambitious startups their voice — identity, product design, and web experiences with precision and craft.",
  keywords: [
    "design agency",
    "brand identity",
    "web design studio",
    "UI/UX design",
    "Kern studio",
  ],
  authors: [{ name: "Kern Studio" }],
  openGraph: {
    title: "Kern — Brand & Web Design Studio",
    description:
      "We give ambitious brands their voice. Identity, product design, and web experiences, crafted with precision.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kern — Brand & Web Design Studio",
    description:
      "We give ambitious brands their voice. Identity, product design, and web experiences, crafted with precision.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
