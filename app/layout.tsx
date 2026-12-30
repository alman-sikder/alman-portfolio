import type { Metadata } from "next";
import { Fraunces, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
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
      className={`${fraunces.variable} ${spaceGrotesk.variable} ${jetbrains.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#111211] text-[#EDE8DF] font-sans selection:bg-[#D48C3B]/30 selection:text-[#EDE8DF]">
        {children}
      </body>
    </html>
  );
}
