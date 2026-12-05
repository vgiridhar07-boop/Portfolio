import type { Metadata } from "next";
import {
  Anton,
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolio";

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.headline}`,
  description:
    "Personal portfolio of Giridhar Sri Anand Sai Vanama — B.Tech Artificial Intelligence and Machine Learning student at VVITU building full-stack software and exploring agentic AI systems.",
  keywords: [
    "Giridhar Sri Anand Sai Vanama",
    "AI and ML Engineering Student",
    "Aspiring Agentic AI Engineer",
    "VVITU",
    "Next.js Portfolio",
    "Full-Stack Engineering",
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: `${PERSONAL_INFO.name} — Portfolio`,
    description: PERSONAL_INFO.heroIntro,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${playfair.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#f4f1ea] text-[#14171f] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
