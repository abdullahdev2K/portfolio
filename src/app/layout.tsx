import type { Metadata } from 'next';
import { Red_Hat_Display } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const redHat = Red_Hat_Display({
  variable: '--font-red-hat',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Abdullah Irfan — Full Stack Engineer',
  description:
    'Full-stack engineer based in Lahore, Pakistan, building modern web applications with React, Next.js, and Node.js. Focused on clean interfaces and scalable backend services.',
  icons: {
    icon: '/favicon.jpeg',
    shortcut: '/favicon.jpeg',
    apple: '/favicon.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${redHat.variable} antialiased`}>
      <body className="overflow-x-hidden bg-background px-4 font-sans text-lg leading-normal text-foreground sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
