'use client';

import { CartProvider } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePathname } from "next/navigation";

export default function LayoutWrapper({ logoUrl, children }: { logoUrl: string; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <CartProvider>
      <Header logoUrl={logoUrl} />
      <main className="flex-1">{children}</main>
      {pathname !== "/cart" && <Footer logoUrl={logoUrl} />}
    </CartProvider>
  );
}
