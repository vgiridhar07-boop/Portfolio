import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolio";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
  description:
    "Personal engineering portfolio of Giridhar Sri Anand Sai Vanama — B.Tech AI & Machine Learning student at VVITU building full-stack, AI, and Agentic AI applications.",
  keywords: [
    "Giridhar Sri Anand Sai Vanama",
    "AI and Machine Learning",
    "Agentic AI",
    "Full-Stack Developer",
    "VVITU",
    "Software Engineering Portfolio",
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: `${PERSONAL_INFO.name} — Portfolio`,
    description: PERSONAL_INFO.heroDescription,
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
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#f8f9fb] text-[#131720] antialiased">
        {children}
      </body>
    </html>
  );
}
