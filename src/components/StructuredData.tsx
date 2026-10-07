import React from 'react';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://mikana.lui.co.zw';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.mikana.mikana';

export function StructuredData() {
  const structuredData = [
    // 1. MobileApplication / SoftwareApplication
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'Mikana',
      alternateName: 'Mikana AI Sales Assistant for WhatsApp',
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      url: BASE_URL,
      downloadUrl: PLAY_STORE_URL,
      installUrl: PLAY_STORE_URL,
      description:
        'Mikana is an AI sales assistant for WhatsApp business groups. It monitors trade groups 24/7, identifies customer inquiries matching what you sell, and delivers instant notifications to your phone.',
      screenshot: `${BASE_URL}/screens/screen_home.jpg`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      featureList: [
        '24/7 continuous WhatsApp trade group monitoring',
        'Real-time customer inquiry notifications in under 30 seconds',
        'AutoPilot AI automated quoting and quick response',
        'Selective trade group connection with Signal protocol encryption',
        'Strict privacy guarantee: Zero private chat or personal message access',
        'Smart product and capability matching for merchants and contractors',
      ],
      author: {
        '@type': 'Organization',
        name: 'Lui Tech',
        url: BASE_URL,
      },
    },

    // 2. Organization
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Lui Tech',
      brand: {
        '@type': 'Brand',
        name: 'Mikana',
        logo: `${BASE_URL}/logo.svg`,
      },
      url: BASE_URL,
      logo: `${BASE_URL}/logo.svg`,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+263-776-432-893',
          contactType: 'customer support',
          email: 'info@lui.co.zw',
          availableLanguage: ['English', 'Shona'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+263-780-331-740',
          contactType: 'sales',
          email: 'luitechzw@gmail.com',
          availableLanguage: ['English', 'Shona'],
        },
      ],
      sameAs: [PLAY_STORE_URL],
    },

    // 3. WebSite
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Mikana',
      alternateName: 'Mikana — AI Sales Assistant for WhatsApp',
      url: BASE_URL,
      description:
        'Mikana watches WhatsApp business groups 24/7, detects customer inquiries matching what you sell, and sends instant notifications.',
    },

    // 4. FAQPage (Directly extracted for Search Engine Rich Snippets & AI Answer Engine citation)
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Mikana?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mikana helps businesses find customer requests in WhatsApp groups that match what they sell or the services they provide.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Mikana replace WhatsApp?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Customers continue using WhatsApp. Mikana helps the business find relevant opportunities within the conversations where those customers are already asking.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Mikana monitor every WhatsApp group?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. The business chooses the specific groups it wants Mikana to monitor.',
          },
        },
        {
          '@type': 'Question',
          name: 'What about privacy? Does Mikana read my private chats?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Mikana only monitors the specific WhatsApp trade groups you explicitly choose to monitor. Your private 1-on-1 chats, calls, and family conversations are never accessed, read, or stored. Multi-device pairing uses end-to-end Signal protocol encryption.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Mikana know what I sell?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You provide information about your products, services, and capabilities so Mikana knows what kinds of opportunities are relevant to you.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens when Mikana finds an opportunity?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mikana identifies the request, provides the relevant opportunity details, and sends an immediate notification so you can act.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Mikana respond for me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. AutoPilot can respond when enabled, using the business information and instructions you have provided.',
          },
        },
        {
          '@type': 'Question',
          name: 'What if I am offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can still receive opportunity notifications when connectivity is available, and AutoPilot can continue responding when you have enabled it.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Mikana only for large businesses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Mikana is designed for merchants, freelancers, contractors, service providers, and small businesses.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Mikana available now?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! Mikana is officially live and available for download on the Google Play Store for Android. You can install it today and start monitoring your trade groups immediately.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there an iPhone / iOS version?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mikana is currently available on Android. Web and iOS versions are currently in development. If your business operates WhatsApp on Android, you can get started right away.',
          },
        },
      ],
    },
  ];

  return (
    <>
      {structuredData.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}
