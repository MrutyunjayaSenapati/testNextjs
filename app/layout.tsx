import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Shop - Your One-Stop Shop",
  description: "A complete e-commerce landing page.",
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