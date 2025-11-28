import './globals.scss';
import Header from '../../components/Header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Brindear Brindes'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}