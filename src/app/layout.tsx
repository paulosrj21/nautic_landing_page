import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Tipografia do brand book: Jayagiri Sans (títulos) + Codec Pro (corpo).
// Inter Tight entra só como reserva para os caracteres que as fontes da marca não trazem.
const jayagiri = localFont({
  src: "../../public/fonts/JayagiriSans.ttf",
  variable: "--font-display",
  display: "swap",
});

const codec = localFont({
  src: "../../public/fonts/CodecPro-Regular.ttf",
  variable: "--font-sans",
  display: "swap",
});

const fallback = Inter_Tight({
  variable: "--font-fallback",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "nautic | contabilidade, BI e automações",
  description:
    "Consultoria de contabilidade, BI e automações para pequenos e médios negócios. Três pontas, um rumo: contas em ordem, dados que mostram o caminho e processos que andam sozinhos.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${jayagiri.variable} ${codec.variable} ${fallback.variable}`}>
        {children}
      </body>
    </html>
  );
}
