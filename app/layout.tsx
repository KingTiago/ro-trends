import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RO.TRENDS | Descobre Jogos Roblox",
  description: "O melhor radar de jogos do Roblox de 2026.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        {/* Isto força o design a funcionar independentemente da tua configuração local */}
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-slate-900 text-slate-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}