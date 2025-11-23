import type { Metadata } from 'next';
import './globals.css';
import { Cairo } from 'next/font/google';

const cairo = Cairo({ subsets: ['arabic'], weight: ['400','600','700'] });

export const metadata: Metadata = {
  title: '????? ??????',
  description: '????? ?????? ???? ????? ????? ??????',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}
