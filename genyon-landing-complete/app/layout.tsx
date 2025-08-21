import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'GENYON — Medicina antes da medicina',
  description: 'Sistema biológico inteligente para saúde natural e longevidade',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}