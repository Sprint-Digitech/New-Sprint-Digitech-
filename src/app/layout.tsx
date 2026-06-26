import "./custom-why-choose.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rankio – SEO Agency WordPress Theme",
  description: "Rankio – SEO Agency WordPress Theme",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
