import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TasteTwin | Good Food. Better Company.",
  description:
    "Discover your food personality, find your TasteTwin and connect through shared food experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}