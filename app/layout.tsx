import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ilanginlatar — Hapus Background Gambar Gratis",
  description:
    "Hapus background gambar secara otomatis langsung di browser. Gratis, tanpa upload ke server, 100% privasi terjaga. Powered by AI.",
  keywords: ["hapus background", "remove background", "background remover", "AI", "gratis", "ilanginlatar"],
  openGraph: {
    title: "ilanginlatar — Hapus Background Gambar Gratis",
    description:
      "Hapus background gambar secara otomatis langsung di browser. Gratis, tanpa upload ke server.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
