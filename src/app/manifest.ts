import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mikana — AI Sales Assistant for WhatsApp',
    short_name: 'Mikana',
    description:
      'Mikana monitors WhatsApp business groups 24/7, identifies customer inquiries matching what you sell, and delivers instant buyer notifications.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAF8',
    theme_color: '#1C1C1E',
    icons: [
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
