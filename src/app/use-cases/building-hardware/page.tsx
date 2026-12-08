import type { Metadata } from 'next';
import { UseCasePageLayout, type UseCasePageData } from '@/components/UseCasePageLayout';

export const metadata: Metadata = {
  title: 'Mikana for Building Materials, Hardware & Solar Suppliers',
  description:
    'Intercept bulk cement, plumbing, roofing, steel, and borehole solar buyer inquiries in WhatsApp trade groups across Zimbabwe and SADC.',
  keywords: [
    'building materials WhatsApp leads Zimbabwe',
    'hardware supplier WhatsApp assistant',
    'PPC cement Msasa Graniteside quotes',
    'borehole solar inverter leads Zimbabwe',
    'Mikana building hardware',
  ],
  alternates: {
    canonical: '/use-cases/building-hardware',
  },
  openGraph: {
    title: 'Mikana for Building Materials, Hardware & Solar Suppliers',
    description:
      'Detect bulk hardware, plumbing, cement, and solar system buyer inquiries in WhatsApp trade groups and quote privately in 1 tap.',
    url: '/use-cases/building-hardware',
  },
};

const buildingHardwareData: UseCasePageData = {
  badge: 'Building Materials, Hardware & Solar',
  headline: 'Capture high-ticket hardware, cement, and solar inquiries before contractors buy elsewhere.',
  subheadline:
    'Site managers, hardware resellers, and solar installers post urgent bill-of-quantities requests in WhatsApp contractor groups every hour. Mikana matches your yard inventory and alerts your team first.',
  introNote:
    'Stop losing full-load cement, steel, plumbing, and lithium solar system orders simply because your sales desk missed a fast-moving contractor chat.',
  examplesTitle: 'Hardware & solar requests captured automatically',
  examplesSubtitle:
    'Mikana pairs your stock list, delivery radius, and warranty terms into clean private quotes ready for instant dispatch.',
  examples: [
    {
      groupName: 'Zim Contractors & Builders Exchange',
      locationTag: 'Harare · Msasa / Norton',
      buyerMessage: 'Need 200 bags PPC 32.5 cement delivered to Norton site tomorrow morning.',
      matchScore: '97% Match',
      matchedItem: 'PPC 32.5 Cement (Bulk)',
      draftReply:
        'Hi, we have 200 bags PPC 32.5 fresh stock ready in Msasa with dedicated flatbed delivery to Norton tomorrow morning. Sending delivered pricing now.',
    },
    {
      groupName: 'Plumbing & Borehole Trade Group',
      locationTag: 'Harare · Graniteside / Ruwa',
      buyerMessage: 'Who has 110mm PVC waste pipes, solvent cement, and brass gate valves in stock?',
      matchScore: '93% Match',
      matchedItem: '110mm PVC & Valves',
      draftReply:
        'Morning, we hold full stock of SABS 110mm PVC lengths, solvent weld, and heavy-duty brass gate valves in Graniteside ready for site collection.',
    },
    {
      groupName: 'Zimbabwe Solar & Electrical Traders',
      locationTag: 'Harare · Bulawayo · Gweru',
      buyerMessage: 'Looking for 5kVA hybrid inverter + 5.12kWh lithium battery with 5yr warranty.',
      matchScore: '95% Match',
      matchedItem: '5kVA Lithium Solar Kit',
      draftReply:
        'Hi, we have Tier-1 5kVA hybrid inverters paired with 5.12kWh LiFePO4 batteries carrying a full 5-year local warranty. Happy to send the spec sheet.',
    },
  ],
  benefitsTitle: 'Close bulk orders with speed and precision',
  benefits: [
    {
      title: 'Monitor Yards & Trade Channels 24/7',
      description:
        'Watch up to 15 contractor and supplier groups on Pro (or 50 on Agency) simultaneously without paying staff to scroll chat streams all day.',
    },
    {
      title: 'Quote Bill-of-Quantities Leads Privately',
      description:
        'Send volume pricing, yard pickup locations, and delivery turnaround directly to the buyer’s private DM without exposing trade rates publicly.',
    },
    {
      title: 'Deal Pipeline CRM in 11 Currencies',
      description:
        'Track pending tenders and contractor orders from Quoted to Negotiating to Won across USD, ZAR, ZiG, and 8 more supported currencies.',
    },
  ],
  relatedLinks: [
    {
      href: '/use-cases/auto-parts',
      title: 'Auto Parts & Spares Dealers',
      subtitle: 'Win Toyota, Honda, Nissan & Isuzu spares requests across Kaguvi St & Belmont.',
    },
    {
      href: '/use-cases/transport-logistics',
      title: 'Freight, Haulage & Logistics',
      subtitle: 'Fill 7t–30t trucks faster by intercepting haulage requests in real time.',
    },
  ],
};

export default function BuildingHardwareUseCasePage() {
  return <UseCasePageLayout data={buildingHardwareData} />;
}
