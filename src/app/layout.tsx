
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "BLOOM - Premium Fashion Accessories & Tools",
  description: "Premium headbands, jewelry, accessories creams, and accessories tools for men. Real results, no BS. Free shipping over $50.",
  openGraph: {
    title: "BLOOM - Premium Fashion Accessories & Tools",
    description: "Premium headbands, jewelry, accessories creams, and accessories tools for men.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}
