import type { Metadata } from 'next';
import './globals.css';
import { Inter, Manrope } from 'next/font/google';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const viewport = {
  themeColor: '#0F172A',
};

export const metadata: Metadata = {
  title: 'Appify | تبدیل وب‌سایت به اپلیکیشن پیش‌رو',
  description:
    'Appify وب‌سایت شما را در چند دقیقه به یک اپلیکیشن موبایل و PWA کامل تبدیل می‌کند. تجربه‌ای روان، سریع و نصب‌پذیر برای کاربران‌تان بسازید.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icons/icon-192.png', rel: 'icon', sizes: '192x192' },
      { url: '/icons/icon-512.png', rel: 'icon', sizes: '512x512' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  applicationName: 'Appify',
  metadataBase: new URL('https://agentic-c0308b9e.vercel.app'),
  openGraph: {
    title: 'Appify | تبدیل وب‌سایت به اپلیکیشن پیش‌رو',
    description:
      'وب‌سایت خود را به اپلیکیشن موبایل و PWA با عملکرد عالی تبدیل کنید. تجربه نصب و استفاده مثل یک اپ بومی.',
    url: 'https://agentic-c0308b9e.vercel.app',
    siteName: 'Appify',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Appify - تبدیل وب‌سایت به اپلیکیشن',
      },
    ],
    locale: 'fa_IR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appify | تبدیل وب‌سایت به اپلیکیشن پیش‌رو',
    description:
      'بدون دردسر وب‌سایت خود را به اپلیکیشن موبایل و PWA نصب‌پذیر تبدیل کنید.',
    images: ['/og-card.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-background text-white antialiased">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
