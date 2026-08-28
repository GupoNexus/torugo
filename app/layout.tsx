import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Torugo Móveis & Decoração",
  description: "Conforto, design e personalidade para transformar sua casa. Conheça a coleção Torugo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
