import type { Metadata } from 'next';
import { UseCasePageLayout, type UseCasePageData } from '@/components/UseCasePageLayout';

export const metadata: Metadata = {
  title: 'Mikana for Auto Parts Dealers & Spares Shops in Zimbabwe',
  description:
    'Never miss buyer requests for Toyota Hilux, Honda Fit, Nissan, or Isuzu spares in WhatsApp trade groups. Instant lock-screen alerts and 1-tap private quotes for Kaguvi St, Graniteside, and Bulawayo dealers.',
  keywords: [
    'auto parts WhatsApp Zimbabwe',
    'Kaguvi Street motor spares leads',
    'Graniteside auto parts sales assistant',
    'Toyota Hilux spares WhatsApp groups',
    'Honda Fit parts dealers Harare Bulawayo',
    'Mikana auto parts',
  ],
  alternates: {
    canonical: '/use-cases/auto-parts',
  },
  openGraph: {
    title: 'Mikana for Auto Parts Dealers & Spares Shops',
    description:
      'Catch every Toyota, Honda, Nissan, and Isuzu spares request in WhatsApp trade groups before competitors quote.',
    url: '/use-cases/auto-parts',
  },
};

const autoPartsData: UseCasePageData = {
  badge: 'Automotive Spares & Accessories',
  headline: 'Win auto spares deals across Harare, Bulawayo & Mutare before anyone else replies.',
  subheadline:
    'Kaguvi Street, Graniteside, and motor spares WhatsApp groups move in seconds. Mikana watches your spares groups 24/7, matches parts requests against your stock, and alerts your phone so you quote the buyer privately first.',
  introNote:
    'Whether buyers misspell part numbers, use street names, or ask urgently for brakes, injectors, suspensions, or body panels, Mikana filters out group chatter and delivers qualified spares buyers straight to your screen.',
  examplesTitle: 'Real spares inquiries Mikana catches in seconds',
  examplesSubtitle:
    'Each alert opens a pre-drafted private DM quoting the buyer’s exact group request with your part pricing and shop location.',
  examples: [
    {
      groupName: 'Kaguvi & CBD Motor Spares Hub',
      locationTag: 'Harare · Kaguvi St / Graniteside',
      buyerMessage: 'Looking for Toyota Hilux D4D 2KD diesel injector pump today urgent.',
      matchScore: '96% Match',
      matchedItem: '2KD Injector Pump',
      draftReply:
        'Hi, we have clean OEM and tested reconditioned 2KD injector pumps in stock at our Kaguvi St counter. Ready for pickup or bike dispatch.',
    },
    {
      groupName: 'Bulawayo Spares & Mechanics Group',
      locationTag: 'Bulawayo · Belmont / Kelvin',
      buyerMessage: 'Anyone with front wheel bearing for 2009 Toyota Wish in Bulawayo?',
      matchScore: '94% Match',
      matchedItem: 'Wish Front Bearing',
      draftReply:
        'Hi, we carry Japanese Koyo front wheel bearings for the 2009 Wish in Belmont. Let me know if you need fitting or collection.',
    },
    {
      groupName: 'Zim Auto Parts Network',
      locationTag: 'Mutare & Harare Dispatch',
      buyerMessage: 'Need brake pads and lower control arm bushes for Honda Fit GP5.',
      matchScore: '92% Match',
      matchedItem: 'Honda Fit GP5 Suspension',
      draftReply:
        'Morning, both GP5 front brake pads and control arm bushes are in stock. Same-day overnight courier available to Mutare.',
    },
  ],
  benefitsTitle: 'Built for counter sales and busy workshops',
  benefits: [
    {
      title: 'Instant Alert While Serving Walk-Ins',
      description:
        'Get a lock-screen push notification within seconds of a parts inquiry landing in any of your monitored WhatsApp groups — no endless group scrolling.',
    },
    {
      title: 'Private Quoting Without Price Wars',
      description:
        'Tap once to reply privately in the buyer’s DM quoting their group message, so rival spares counters in the group never see your pricing.',
    },
    {
      title: 'Safe AutoPilot & 11-Currency Pipeline',
      description:
        'Enable human-paced AutoPilot (45–90s delay, 3-reply cap) after hours, pause anytime with 1 tap, and track every quote from Unquoted to Won.',
    },
  ],
  relatedLinks: [
    {
      href: '/use-cases/building-hardware',
      title: 'Building Materials, Hardware & Solar',
      subtitle: 'Cement, plumbing, electrical & borehole solar quotes across Msasa & nationwide.',
    },
    {
      href: '/use-cases/transport-logistics',
      title: 'Freight, Haulage & Logistics',
      subtitle: 'Catch urgent 7t–30t load requests along Harare–Bulawayo, Mutare & SADC routes.',
    },
  ],
};

export default function AutoPartsUseCasePage() {
  return <UseCasePageLayout data={autoPartsData} />;
}
