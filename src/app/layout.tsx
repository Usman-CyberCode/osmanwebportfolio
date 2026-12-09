import type { Metadata, Viewport } from "next";
import {
  Anton,
  Cormorant_Garamond,
  Great_Vibes,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-editorial",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Usman Tahir — Full Stack Web Developer",
  description:
    "Portfolio of Muhammad Usman Tahir — Web Developer & Problem Solver in C++. Building modern, responsive, and accessible web experiences with React, Next.js, TypeScript, Prisma, and Tailwind CSS.",
  keywords: [
    "Muhammad Usman Tahir",
    "Usman Tahir",
    "Full Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Prisma ORM",
    "C++",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  themeColor: "#080609",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${greatVibes.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-clip bg-[#080609] font-sans text-[#F5F2F2] antialiased selection:bg-[#E50920]/40 selection:text-[#F5F2F2]">
        {children}
      </body>
    </html>
  );
}
