import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono, Outfit, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { GtmProvider } from "@/components/analytics/GtmProvider";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IoT Programmers — Full-Stack Developer & UI Designer",
  description:
    "Full Stack Web Developer & UI Designer passionate about creating beautiful, functional web experiences. React, TypeScript, Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${outfit.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <GtmProvider>
          <div className="nx-shell flex min-h-full flex-1 flex-col">
            <Navbar />
            <main className="flex-1 pb-16 md:pb-0">{children}</main>
            <Footer />
            <MobileBottomNav />
            <WhatsAppFloat />
          </div>
          <Suspense fallback={null}>
            <PageViewTracker />
          </Suspense>
        </GtmProvider>
      </body>
    </html>
  );
}
