import type { Metadata } from "next";
import { Providers } from "./providers";
import type { RootLayoutProps } from "./types/props";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kissa Originals",
  description: "Original stories, free to watch.",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
