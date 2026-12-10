import type { Metadata } from "next";
import "./globals.css";
import { EmBreveProvider } from "@/components/EmBreve";

export const metadata: Metadata = {
  title: "Suprimentos | Gestão Cultural",
  description: "Módulo de suprimentos da Gestão Cultural",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <EmBreveProvider>{children}</EmBreveProvider>
      </body>
    </html>
  );
}
