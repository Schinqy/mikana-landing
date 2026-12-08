import type { Metadata } from 'next';
import { UseCasePageLayout, type UseCasePageData } from '@/components/UseCasePageLayout';

export const metadata: Metadata = {
  title: 'Mikana for Freight, Haulage & Transport Operators in Zimbabwe & SADC',
  description:
    'Fill trucks faster and catch urgent 7-tonne, 15-tonne, and 30-tonne haulage load requests in WhatsApp logistics groups along Harare, Bulawayo, Mutare, Beira, and Johannesburg corridors.',
  keywords: [
    'transport loads WhatsApp Zimbabwe',
    'haulage freight leads SADC',
    '30 tonne truck loads Harare Bulawayo',
    'Beira Johannesburg corridor loads WhatsApp',
    'Mikana transport logistics',
  ],
  alternates: {
    canonical: '/use-cases/transport-logistics',
  },
  openGraph: {
    title: 'Mikana for Freight, Haulage & Transport Operators',
    description:
      'Detect available cargo loads, return backloads, and urgent dispatch requests in WhatsApp haulage groups in seconds.',
    url: '/use-cases/transport-logistics',
  },
};

const transportLogisticsData: UseCasePageData = {
  badge: 'Freight, Haulage & Cross-Border Logistics',
  headline: 'Fill empty return legs and win urgent haulage loads before brokers lock them in.',
  subheadline:
    'Freight dispatchers and cargo owners post loads in WhatsApp haulage groups and book the first reliable operator who replies. Mikana monitors your route groups 24/7 and alerts you whenever cargo matches your fleet.',
  introNote:
    'Configure tonnage capacities, flatbed or tautliner specs, and preferred corridors (Harare–Bulawayo, Mutare–Beira, Beitbridge–Johannesburg, Lusaka) so Mikana surfaces only the loads your trucks can pull.',
  examplesTitle: 'Live freight & backload leads caught in seconds',
  examplesSubtitle:
    'Reply immediately from your phone with truck readiness, GIT cover details, and rate per tonne without broadcasting to competing hauliers.',
  examples: [
    {
      groupName: 'SADC Cross-Border Hauliers Network',
      locationTag: 'Harare · Mutare · Beira Corridor',
      buyerMessage: 'Need 30 tonne flatbed truck for bagged fertilizer Harare to Mutare loading today.',
      matchScore: '96% Match',
      matchedItem: '30T Flatbed Unit',
      draftReply:
        'Morning, we have an empty 30T flatbed with tarps and full GIT insurance parked in Msasa ready to load today for Mutare.',
    },
    {
      groupName: 'Zimbabwe Local Freight & Tipper Hub',
      locationTag: 'Harare · Graniteside / Southerton',
      buyerMessage: 'Any 7-tonne rigid truck available around Graniteside for hardware load to Chinhoyi?',
      matchScore: '94% Match',
      matchedItem: '7T Rigid Truck',
      draftReply:
        'Hi, our 7-tonne enclosed rigid unit is available in Graniteside right now and can deliver to Chinhoyi same day.',
    },
    {
      groupName: 'Beitbridge–JHB Backload Exchange',
      locationTag: 'Johannesburg → Harare Backload',
      buyerMessage: 'Looking for return load capacity 18 pallets FMCG Johannesburg to Harare this week.',
      matchScore: '91% Match',
      matchedItem: 'JHB–HRE Return Backload',
      draftReply:
        'Hi, we have a tri-axle tautliner clearing Johannesburg Wednesday morning heading back to Harare with 18-pallet space available.',
    },
  ],
  benefitsTitle: 'Keep wheels turning across local and SADC routes',
  benefits: [
    {
      title: 'Instant Load Alerts While on the Road',
      description:
        'Receive sub-30-second lock-screen notifications when shippers post cargo matching your exact truck tonnage, trailer type, and corridor.',
    },
    {
      title: 'Pause & Resume Dispatch with 1 Tap',
      description:
        'Put monitoring on Standby when your fleet is fully booked and resume in 1 tap when a truck finishes offloading — without ever re-linking WhatsApp.',
    },
    {
      title: 'Track Every Charter & Rate Privately',
      description:
        'Negotiate rates directly in private DM and log booked loads inside your Deal Pipeline CRM across USD, ZAR, ZiG, and 8 other regional currencies.',
    },
  ],
  relatedLinks: [
    {
      href: '/use-cases/auto-parts',
      title: 'Auto Parts & Spares Dealers',
      subtitle: 'Win Toyota, Honda, Nissan & Isuzu spares requests across Kaguvi St & Belmont.',
    },
    {
      href: '/use-cases/building-hardware',
      title: 'Building Materials, Hardware & Solar',
      subtitle: 'Cement, plumbing, electrical & borehole solar quotes across Msasa & nationwide.',
    },
  ],
};

export default function TransportLogisticsUseCasePage() {
  return <UseCasePageLayout data={transportLogisticsData} />;
}
