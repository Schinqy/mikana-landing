import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  ShieldCheck,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { Navbar } from './Navbar';
import { FinalScreen } from './FinalScreen';
import { GooglePlayButton } from './GooglePlayButton';

export interface VerticalLeadExample {
  groupName: string;
  locationTag: string;
  buyerMessage: string;
  matchScore: string;
  matchedItem: string;
  draftReply: string;
}

export interface VerticalBenefit {
  title: string;
  description: string;
}

export interface VerticalRelatedLink {
  href: string;
  title: string;
  subtitle: string;
}

export interface UseCasePageData {
  badge: string;
  headline: string;
  subheadline: string;
  introNote: string;
  examplesTitle: string;
  examplesSubtitle: string;
  examples: VerticalLeadExample[];
  benefitsTitle: string;
  benefits: VerticalBenefit[];
  relatedLinks: VerticalRelatedLink[];
}

const CLAIM_URL = 'https://relay.lui.co.zw/c/PIONEER50';

export function UseCasePageLayout({ data }: { data: UseCasePageData }) {
  const benefitIcons = [BellRing, ShieldCheck, TrendingUp];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1E] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Top Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E56A0] hover:text-[#0B2545] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Mikana Home</span>
            </Link>
          </div>

          <div className="space-y-5 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF2FA] text-[#1E56A0] text-xs font-semibold">
              <span>{data.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2545] tracking-tight leading-[1.08]">
              {data.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#486581] leading-relaxed">
              {data.subheadline}
            </p>

            <div className="p-4 rounded-2xl bg-white border border-[#E5E5E0] text-sm text-[#4A4A48] leading-relaxed">
              {data.introNote}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <GooglePlayButton variant="hero" />
              <a
                href={CLAIM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B2545] hover:bg-[#1E56A0] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <Tag className="w-4 h-4" />
                <span>50% off First Month (PIONEER50)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Realistic Zimbabwe / SADC Trade Group Inquiries */}
        <section className="border-y border-[#E5E5E0] bg-white py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10 space-y-2">
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                {data.examplesTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#486581]">
                {data.examplesSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.examples.map((ex) => (
                <div
                  key={ex.buyerMessage}
                  className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#0B2545] truncate">
                        {ex.groupName}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#EBF2FA] text-[#1E56A0] font-semibold shrink-0">
                        {ex.matchScore}
                      </span>
                    </div>

                    <div className="text-[11px] font-medium text-[#71717A]">
                      {ex.locationTag}
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-[#E5E5E0]">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A] mb-1">
                        Buyer Inquiry
                      </div>
                      <p className="text-xs sm:text-[13px] font-medium text-[#1C1C1E] leading-snug">
                        “{ex.buyerMessage}”
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#EEF4FA] border border-[#D4E2F1]">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#1E56A0] mb-1">
                        <span>Private DM Draft</span>
                        <span>{ex.matchedItem}</span>
                      </div>
                      <p className="text-xs text-[#0B2545] leading-relaxed">
                        “{ex.draftReply}”
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#16A34A] pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Quotes the buyer privately in 1 tap</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Operational Benefits */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              {data.benefitsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.benefits.map((benefit, idx) => {
              const Icon = benefitIcons[idx % benefitIcons.length];
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white border border-[#E5E5E0] p-6 space-y-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF2FA] text-[#1E56A0] flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B2545]">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#486581] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Setup Highlights + Pricing Summary */}
          <div className="mt-10 rounded-3xl bg-white border border-[#E5E5E0] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2545]">
                Start monitoring in under 60 seconds with 1 phone
              </h3>
              <p className="text-xs sm:text-sm text-[#486581] leading-relaxed">
                Pair WhatsApp using an 8-digit Linked Devices code on your Android phone, select up to 2 groups free forever or 15 groups on Pro ($9.99/mo), and pay locally via EcoCash, OneMoney, InnBucks, or Visa / Mastercard.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#pricing"
                className="px-4 py-2.5 rounded-full border border-[#E5E5E0] bg-[#FAFAF8] hover:bg-[#F4F4F0] text-xs font-semibold text-[#0B2545] transition-colors"
              >
                View Pricing
              </Link>
              <a
                href={CLAIM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1E56A0] hover:bg-[#0B2545] text-white text-xs font-semibold transition-colors"
              >
                <span>Apply PIONEER50</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Explore Other Industries */}
          <div className="mt-10 pt-8 border-t border-[#E5E5E0]">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-4">
              Explore Other Trade Verticals
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-2xl bg-white border border-[#E5E5E0] hover:border-[#1E56A0] p-4 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="text-sm font-bold text-[#0B2545] group-hover:text-[#1E56A0] transition-colors">
                      {link.title}
                    </div>
                    <div className="text-xs text-[#66645D] mt-0.5">
                      {link.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#1E56A0] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FinalScreen />
    </div>
  );
}
