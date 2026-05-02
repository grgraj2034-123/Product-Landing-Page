import type { Metadata } from "next";
import "./globals.css";
import { product } from "@/lib/product";

export const metadata: Metadata = {
  title: `${product.brandName} | Fresh Cash On Delivery Apples`,
  description: product.shortDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
