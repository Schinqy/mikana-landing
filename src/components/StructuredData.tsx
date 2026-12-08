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
      softwareVersion: '1.0.1',
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      url: BASE_URL,
      downloadUrl: PLAY_STORE_URL,
      installUrl: PLAY_STORE_URL,
      description:
        'Mikana is an AI sales assistant for WhatsApp business groups. It monitors trade groups 24/7, identifies customer inquiries matching what you sell, delivers instant notifications, and organizes deals in a 11-currency Deal Pipeline CRM.',
      screenshot: `${BASE_URL}/screens/screen_home.jpg`,
      offers: [
        {
          '@type': 'Offer',
          name: 'Mikana Free',
          price: '0',
          priceCurrency: 'USD',
          description: 'Free forever for up to 2 WhatsApp trade groups with real-time alerts and catalog matching.',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          name: 'Mikana Pro Monthly',
          price: '9.99',
          priceCurrency: 'USD',
          description:
            'Up to 15 WhatsApp trade groups, 24/7 human-paced AutoPilot, Deal Pipeline CRM, and multi-device access. 50% off first month ($5.00) with promo code PIONEER50.',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          name: 'Mikana Pro Annual',
          price: '79.99',
          priceCurrency: 'USD',
          description:
            'Annual Pro billing ($6.67/month, Save 33%) with up to 15 WhatsApp trade groups, 24/7 AutoPilot, and Deal Pipeline CRM.',
          availability: 'https://schema.org/InStock',
        },
      ],
      featureList: [
        '24/7 continuous WhatsApp trade group monitoring (2 Free, 15 Pro, or 50 Agency groups)',
        'Real-time customer inquiry notifications in under 30 seconds',
        'Single-phone 8-digit WhatsApp Linked Devices pairing in under 60 seconds',
        'Human-paced AutoPilot (45–90s delays, 3-reply buyer cap, daily limits, instant human takeover)',
        '1-tap Standby Pause and Resume monitoring without unlinking',
        'Private 1-on-1 reply quoting directly referencing the buyer’s group message',
        'Deal Pipeline CRM supporting 11 currencies from Unquoted to Won',
        'Strict privacy guarantee: zero private chat or personal message access',
        'Local payments via EcoCash, OneMoney, InnBucks, and global Visa or Mastercard on Google Play',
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

    // 4. FAQPage (Synced 1:1 with visible FaqSection)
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
            text: 'No. The business chooses the groups it wants Mikana to monitor.',
          },
        },
        {
          '@type': 'Question',
          name: 'What about privacy? Does Mikana read my private chats?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Mikana only monitors the specific WhatsApp trade groups you explicitly choose to monitor. Your private 1-on-1 chats, calls, and family conversations are never accessed, read, or stored. Multi-device pairing uses encrypted WhatsApp Linked Devices.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Mikana know what I sell?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You provide information about your products, services and capabilities so Mikana knows what kinds of opportunities are relevant to you.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens when Mikana finds an opportunity?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mikana identifies the request, provides the relevant opportunity details and sends an immediate notification so you can act.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I link WhatsApp using just one phone?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. You can link in under 60 seconds using an 8-digit WhatsApp pairing code on the same phone — no second phone or QR scan required.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Mikana respond for me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. AutoPilot can respond when enabled, using the business information and instructions you’ve provided.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is AutoPilot safe for my WhatsApp number?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. AutoPilot uses human-paced 45–90 second delays, caps follow-ups at 3 replies per buyer, enforces daily limits, and immediately stands down if you reply manually from WhatsApp. You can also pause and resume monitoring anytime with 1 tap without unlinking.',
          },
        },
        {
          '@type': 'Question',
          name: 'What if I am offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can still receive opportunity notifications when connectivity is available, and AutoPilot can continue responding when you’ve enabled it.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does Mikana cost and how can I pay?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mikana is Free forever for up to 2 groups. Mikana Pro is $9.99/month or $79.99/year (up to 15 groups, 24/7 AutoPilot, Deal Pipeline CRM, and multi-device access), and Agency supports up to 50 groups. Pay locally with EcoCash, OneMoney, or InnBucks, or globally via Visa / Mastercard on Google Play. Use code PIONEER50 for 50% off your first month.',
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
            text: 'iOS early access is coming soon. You can join the iOS waitlist directly on this page to be invited first when TestFlight and the App Store release open. If you use WhatsApp on Android, you can get started right away.',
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
