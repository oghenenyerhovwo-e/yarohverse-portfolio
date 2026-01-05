import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import {
  Header,
  Footer,
} from "@/components"
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Digital Solutions for Schools & Businesses | Process Automation',
  description: 'I help schools and growing businesses automate manual work using practical digital solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}