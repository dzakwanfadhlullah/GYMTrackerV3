import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LiftNode - Elevate Your Strength. Precision Tracking, Redefined.",
  description: "LiftNode is a high-tech workout assistant designed for those serious about pushing limits. A fusion of modern aesthetics and precision data for peak performance.",
  keywords: ["gym", "workout", "tracker", "fitness", "progressive overload", "weight lifting", "precision tracking"],
  authors: [{ name: "LiftNode" }],
  openGraph: {
    title: "LiftNode - Precision Tracking, Redefined",
    description: "The high-tech workout assistant for serious lifters. Modern aesthetics meet precision data.",
    type: "website",
  },
};

export const viewport = {
  width: 1280,
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
