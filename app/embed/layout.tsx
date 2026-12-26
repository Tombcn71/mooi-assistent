import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm", subsets: ["latin"] });

export const metadata: Metadata = { title: "Klerk", robots: { index: false, follow: false } };

/** The widget lives in an iframe on the customer's website: no page background, nothing but the chat. */
export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${dmSans.variable} antialiased`}>
      <body className="bg-transparent! font-sans">{children}</body>
    </html>
  );
}
