import type { Metadata } from "next";
import { CommandMenu } from "@/components/layout/CommandMenu";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ModeProvider } from "@/components/providers/ModeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MagangHub BPS Kabupaten Karo — Digital Showcase & Yearbook",
    template: "%s | MagangHub BPS Kabupaten Karo",
  },
  description:
    "Website resmi portofolio kolaboratif dan kapsul waktu digital bagi 12 talenta peserta program MagangHub di Badan Pusat Statistik (BPS) Kabupaten Karo, Sumatera Utara.",
  keywords: [
    "MagangHub",
    "BPS Kabupaten Karo",
    "Portfolio IT Developer",
    "Statistik",
    "Digital Yearbook",
    "Kabanjahe",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-mode="official"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-page text-fg selection:bg-accent/20 selection:text-accent">
        <ModeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <CommandMenu />
            <main className="flex-1">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ModeProvider>
      </body>
    </html>
  );
}
