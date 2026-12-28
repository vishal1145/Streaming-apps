import type { Metadata } from "next";
import { Anton, DM_Mono, Figtree } from "next/font/google";
import { APPLY_SAVED_THEME_SCRIPT } from "@/core/theme";
import { Providers } from "./providers";
import type { RootLayoutProps } from "./types/props";
import "./globals.css";

const _figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const _anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const _dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono" });

export const metadata: Metadata = {
  title: "Kissa Originals",
  description: "Original stories, free to watch.",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${_figtree.variable} ${_anton.variable} ${_dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_THEME_SCRIPT }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
