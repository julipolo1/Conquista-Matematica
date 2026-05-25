import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conquista Matemática",
  description: "Videojuego web educativo de estrategia y matemáticas manipulativas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
