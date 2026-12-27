import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { PageProgress } from "@/components/ui/PageProgress";
import { siteUrl } from "@/lib/seo/site";
import "./globals.css";

export const metadata: Metadata = { metadataBase: siteUrl };

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`dark ${montserrat.variable} motion-safe:scroll-smooth scroll-pt-[calc(3.75rem+1px)] lg:scroll-pt-[calc(4.75rem+1px)]`}>
      <body className="bg-background font-sans text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
        <PageProgress />
        {children}
      </body>
    </html>
  );
}
