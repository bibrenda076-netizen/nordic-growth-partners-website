import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nordic Growth Partners",
  description: "Strategic growth partners for ambitious companies in the Nordic region.",
  verification: {
    google: "bMZz68nbwwk79YYR7A9wYQgoOs6UhTNEjFLRlCsiaak",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
