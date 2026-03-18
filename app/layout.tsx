import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zen Pilates | Studio",
  description: "Descubrí el poder del movimiento consciente. Clases de pilates mat y reformer con enfoque en bienestar integral.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="grain-overlay">{children}</body>
    </html>
  );
}
