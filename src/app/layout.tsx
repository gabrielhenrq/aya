import type { Metadata, Viewport } from "next";
import { Fredoka, Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/toast";
import { site } from "@/config/site";
import { AppProvider } from "@/hooks/use-app";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Só o modo infantil usa; sem preload para não pesar nas outras telas.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", preload: false });

export const metadata: Metadata = {
  title: { default: `${site.name} | Seu futuro começa com acesso`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export const viewport: Viewport = { themeColor: "#f4efe5" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${inter.variable} ${fredoka.variable}`}>
      <body>
        <AppProvider>
          <ToastProvider>{children}</ToastProvider>
        </AppProvider>
      </body>
    </html>
  );
}
