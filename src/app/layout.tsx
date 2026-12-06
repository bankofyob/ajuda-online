import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Ajuda Online | Pagamentos simples e seguros", description: "Crie cobranças e receba pagamentos via Pix." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
