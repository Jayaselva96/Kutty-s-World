import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Kutty's World | Little Hearts, Big Discoveries!",
  description: "Kutty's World — Little Hearts, Big Discoveries! Bilingual Tamil and English educational platform for children aged 1-6.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
