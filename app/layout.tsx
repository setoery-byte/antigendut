import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { Manrope } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ANTIGENDUT — Premium Diet & Fitness Diary",
  description:
    "Track your meals, workouts, and weight loss journey with ANTIGENDUT. A premium health tracking diary with photo & video logging.",
  keywords: ["diet", "fitness", "weight loss", "food diary", "calorie tracker"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${lexend.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-background text-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
