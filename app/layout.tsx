import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/app-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Ambient from "@/components/ambient";
import AiBubble from "@/components/ai-bubble";
import BottomNav from "@/components/bottom-nav";

const nunito = Nunito({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Menstrual Health Hub Kenya — Knowledge. Dignity. Support. Period.",
    template: "%s | Menstrual Health Hub Kenya",
  },
  description:
    "Kenya's trusted digital home for menstrual health education, anonymous questions answered by health professionals, period product guidance, and support services in all 47 counties.",
  keywords: [
    "menstrual health Kenya", "period education", "sanitary pads Kenya", "menstrual cup Kenya",
    "period poverty", "menstrual hygiene", "MHM Kenya", "afya ya hedhi",
  ],
  openGraph: {
    title: "Menstrual Health Hub Kenya",
    description: "Knowledge. Dignity. Support. Period.",
    locale: "en_KE",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9333ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${nunito.className} min-h-screen text-plum-950 dark:text-cream-100 antialiased`}>
        <AppProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-plum-700 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
            Skip to content
          </a>
          <Ambient />
          <Navbar />
          <main id="main" className="relative z-10">{children}</main>
          <Footer />
          <AiBubble />
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
