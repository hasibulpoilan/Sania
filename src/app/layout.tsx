import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Surprise for Sania 🌸",
  description: "A special digital gift celebrating our moments together.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#200B29] text-[#FFF0E5] antialiased selection:bg-[#FF378F]/35 selection:text-[#FFF0E5]">
        {children}
      </body>
    </html>
  );
}
