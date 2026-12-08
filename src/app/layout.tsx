import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { StructuredData } from '@/components/StructuredData';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mikana.lui.co.zw';

export const viewport: Viewport = {
  themeColor: '#1C1C1E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Mikana — AI Sales Assistant for WhatsApp | Available on Google Play',
    template: '%s | Mikana',
  },
  description:
    'Mikana watches WhatsApp business groups 24/7, detects customer inquiries matching what you sell, and sends instant notifications. Download now on the Google Play Store.',
  applicationName: 'Mikana',
  authors: [{ name: 'Lui Tech', url: BASE_URL }],
  creator: 'Lui Tech',
  publisher: 'Lui Tech',
  category: 'Business & Productivity',
  keywords: [
    'WhatsApp sales assistant',
    'WhatsApp business leads',
    'WhatsApp trade groups monitor',
    'WhatsApp lead detection',
    'automated WhatsApp lead notifications',
    'WhatsApp commerce Zimbabwe',
    'buyer request notification',
    'AutoPilot WhatsApp seller',
    'Mikana',
    'Lui Tech',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
  },
  openGraph: {
    title: 'Mikana — AI Sales Assistant for WhatsApp',
    description:
      'Never miss your next customer in WhatsApp trade groups. Live now on Google Play.',
    url: BASE_URL,
    siteName: 'Mikana',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mikana — AI Sales Assistant for WhatsApp',
    description:
      'Never miss your next customer in WhatsApp trade groups. Live now on Google Play.',
    creator: '@luitechzw',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-[#FAFAF8] text-[#18181B] font-sans antialiased selection:bg-[#1E56A0] selection:text-white">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}

