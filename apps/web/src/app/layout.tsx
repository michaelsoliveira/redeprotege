import type { Metadata } from 'next';
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';

// `next/font` baixa as fontes no build e as serve do próprio domínio — nada é
// requisitado ao Google em runtime, o que preserva a CSP `font-src 'self'`.
const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-atkinson',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

// Favicon e theme-color ficam em `(public)/` e `admin/`, nunca aqui: a página
// disfarce `/tempo` não pode exibir nenhum traço da identidade RedeProtege.
export const metadata: Metadata = {
  title: 'RedeProtege',
  description: 'Informação e orientação sobre violência doméstica e familiar, e canais oficiais de atendimento.',
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${atkinson.variable} ${bricolage.variable}`}>
      <body>{children}</body>
    </html>
  );
}
