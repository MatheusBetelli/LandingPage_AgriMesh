import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agri Mesh | O campus como campo inteligente",
  description: "Sensores, redes LoRa e nuvem transformando a FATEC Pompeia em uma infraestrutura viva de pesquisa e inovação.",
  openGraph: {
    title: "Agri Mesh | O campus como campo inteligente",
    description: "Uma infraestrutura viva de sensores, redes LoRa e dados em nuvem.",
    images: [{ url: "/og.png", width: 1792, height: 936, alt: "Agri Mesh - O campus como campo inteligente" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
