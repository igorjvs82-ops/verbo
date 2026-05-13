import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VERBO — DROP 001 FOR THE BROKEN",
  description: "Pré-lançamento VERBO: lista VIP do DROP 001 — FOR THE BROKEN.",
  openGraph: {
    title: "GOOD NEWS FOR THE BROKEN",
    description: "Quebrado não é identidade. É ponto de reconstrução.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="noise font-sans antialiased">{children}</body>
    </html>
  );
}
