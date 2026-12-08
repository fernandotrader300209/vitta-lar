import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VittaLar | Seu próximo capítulo começa aqui",
  description: "Encontre imóveis para comprar ou alugar diretamente com proprietários.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
