import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agri Mesh | Projeto de Pesquisa Aplicada",
  description: "Conheça a Agri Mesh, projeto que transforma a FATEC Pompeia em um campo inteligente com sensores, rede LoRa e dados em nuvem.",
  openGraph: {
    title: "Agri Mesh | A FATEC como campo inteligente",
    description: "Sensores, comunicação de longo alcance e dados em nuvem em uma infraestrutura permanente de pesquisa.",
    images: [{ url: "/og.png", width: 1792, height: 936, alt: "Agri Mesh - A FATEC como campo inteligente" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
