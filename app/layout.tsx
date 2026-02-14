import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vizinho Indica",
  description: "Marketplace de serviços comunitário"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
