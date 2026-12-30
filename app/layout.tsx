import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alman Sikder — Walking Tour & Portfolio",
  description:
    "First-generation builder, INTJ systems thinker, researcher, developer, and CEO of ATIMESM. From Ramdia to atmospheric modeling, CERN neutrino research, and multi-venture execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F4EFE6] text-[#2A241E] font-sans selection:bg-[#C47D2B]/25 selection:text-[#181512]">
        {children}
      </body>
    </html>
  );
}
