import type { Metadata } from 'next';
import { Nunito, Noto_Sans_Tamil } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
  display: 'swap',
});

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-tamil',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Kutty's World (குட்டீஸ் உலகம்) | Little Hearts, Big Discoveries!",
  description:
    "Bilingual Tamil and English preschool educational platform for children aged 2–5. Learn letters, numbers, stories, songs, vocabulary, and games.",
  keywords: [
    "Kutty's World",
    'Tamil learning for kids',
    'English learning for kids',
    'bilingual preschool',
    'Tamil letters',
    'kids stories',
    'children rhymes',
  ],
};

import { AuthProvider } from '@/lib/authContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${notoSansTamil.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
