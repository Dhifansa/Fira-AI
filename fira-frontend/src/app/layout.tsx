import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FIRA: Pencatatan Kas, Evaluasi Pengeluaran, dan Simulasi Keuangan Pribadi',
  description: 'Aplikasi web buku kas pribadi untuk mencatat transaksi, mengatur pagu anggaran, mengaudit langganan, dan menguji simulasi keuangan.',
  icons: {
    icon: '/FIRA-Logo-Full-Vector.svg',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
