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
  title: "GymTracker - The Surgical Workout Tracker",
  description: "Stop guessing. Start growing. The surgical workout tracker for progressive overload. No ads. No social clutter. Just data.",
  keywords: ["gym", "workout", "tracker", "fitness", "progressive overload", "weight lifting"],
  authors: [{ name: "GymTracker" }],
  openGraph: {
    title: "GymTracker - The Surgical Workout Tracker",
    description: "Stop guessing. Start growing. The surgical workout tracker for progressive overload.",
    type: "website",
  },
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
