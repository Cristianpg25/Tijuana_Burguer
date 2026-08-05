import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { Preloader } from "@/components/Preloader";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tijuana Burger — Hamburguesas con actitud fronteriza",
  description:
    "Burgers, tacos, quesadillas y cocina mexicana frente al mar. Carta, ubicación y pedidos de Tijuana Burger.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-(--color-cream-soft) text-(--color-ink)">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
