
import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "BLOOM — Trendy Hair Accessories & Jewelry",
  description: "Cute hair accessories, jewelry, and headbands for every style. Pastel scrunchies, pearl clips, gold hoops, and more. Free shipping over $50.",
  openGraph: {
    title: "BLOOM — Trendy Hair Accessories & Jewelry",
    description: "Cute hair accessories, jewelry, and headbands for every style. Free shipping over $50.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={playfair.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
