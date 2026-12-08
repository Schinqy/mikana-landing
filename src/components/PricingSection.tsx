'use client';

import React, { useState } from 'react';
import { Check, Tag, Copy, ArrowUpRight, CreditCard } from 'lucide-react';
import { PLAY_STORE_URL } from './GooglePlayButton';

const PIONEER_CODE = 'PIONEER50';
const PIONEER_CLAIM_URL = 'https://relay.lui.co.zw/c/PIONEER50';
const AGENCY_WHATSAPP_URL =
  'https://wa.me/263776432893?text=Hi%20Mikana%20team%2C%20I%27m%20interested%20in%20Agency%20%26%20Teams%20pricing.';

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PIONEER_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard write unavailable
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#FAFAF8] border-t border-[#EBEBE6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF2FA] text-[#1E56A0] text-xs font-semibold">
            Simple, Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#0B2545] tracking-tight">
            Start free. Upgrade when you’re ready to scale.
          </h2>
          <p className="text-base sm:text-lg text-[#486581]">
            One extra closed deal covers months of Mikana Pro.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-semibold ${!annual ? 'text-[#0B2545]' : 'text-[#829AB1]'}`}>
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              aria-label="Toggle annual billing"
              onClick={() => setAnnual(!annual)}
              className="relative w-12 h-6 rounded-full bg-[#E2E8F0] border border-[#CBD5E1] p-0.5 transition-colors focus:outline-none cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#0B2545] shadow-xs transform transition-transform ${
                  annual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span
              className={`text-xs font-semibold flex items-center gap-1.5 ${
                annual ? 'text-[#0B2545]' : 'text-[#829AB1]'
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E8F8EA] text-[#16A34A] font-bold border border-[#BBF7D0]">
                Save 33%
              </span>
            </span>
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {/* Tier 1: Free */}
          <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E5E5E0] shadow-xs flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#0B2545]">Free</h3>
                <p className="text-xs text-[#66645D] mt-1">
                  Everything you need to start catching live buyer requests.
                </p>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-[#0B2545] tracking-tight">$0</span>
                <span className="text-xs text-[#829AB1]">/ forever</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-[#F0F0EB] text-xs sm:text-[13px] text-[#334E68]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Up to 2 WhatsApp trade groups</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Instant lock-screen buyer alerts</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>1-tap catalog quote composer</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>20,000 daily AI capacity</span>
                </li>
              </ul>
            </div>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-[#F4F4F0] hover:bg-[#EBEBE6] text-[#0B2545] font-semibold text-xs text-center transition-colors block"
            >
              Get Started Free
            </a>
          </div>

          {/* Tier 2: Mikana Pro (Highlighted) */}
          <div className="relative p-7 sm:p-8 rounded-3xl bg-white border-2 border-[#0B2545] shadow-[0_20px_50px_rgba(11,37,69,0.08)] flex flex-col justify-between space-y-7">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0B2545] text-white text-[10px] font-bold tracking-wider uppercase shadow-sm">
              Most Popular
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#0B2545]">Mikana Pro</h3>
                <p className="text-xs text-[#66645D] mt-1">
                  For active merchants, suppliers, contractors, and transporters.
                </p>
              </div>

              {annual ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold text-[#0B2545] tracking-tight">$79.99</span>
                  <span className="text-xs text-[#486581]">/ year ($6.67/mo · Save 33%)</span>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-[#0B2545] tracking-tight">$9.99</span>
                    <span className="text-xs text-[#486581]">/ month</span>
                  </div>

                  <div className="rounded-xl bg-[#EEF4FA] border border-[#D4E2F1] px-3 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0B2545]">
                      <Tag className="w-3.5 h-3.5 text-[#1E56A0] shrink-0" />
                      <span>
                        First month <strong className="text-[#1E56A0]">$5.00</strong> with{' '}
                        <span className="font-mono font-bold">{PIONEER_CODE}</span> (30 spots)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      aria-label="Copy PIONEER50 code"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#D4E2F1] text-[10px] font-bold text-[#1E56A0] hover:text-[#0B2545] shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-[#16A34A]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <ul className="space-y-3 pt-4 border-t border-[#F0F0EB] text-xs sm:text-[13px] text-[#0B2545]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>
                    <strong>Up to 15 WhatsApp trade groups</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>
                    <strong>24/7 AutoPilot</strong> with instant human takeover
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>
                    <strong>Deal Pipeline CRM</strong> &amp; cloud lead sync
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>
                    <strong>150,000 daily AI capacity</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>Multi-device access on one WhatsApp line</span>
                </li>
              </ul>
            </div>

            {annual ? (
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-[#0B2545] hover:bg-[#07182E] text-white font-semibold text-xs text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Get Pro on Google Play</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <a
                href={PIONEER_CLAIM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-[#1E56A0] hover:bg-[#0B2545] text-white font-semibold text-xs text-center transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Claim 50% Off with {PIONEER_CODE}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Tier 3: Agency & Teams */}
          <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E5E5E0] shadow-xs flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#0B2545]">Agency &amp; Teams</h3>
                <p className="text-xs text-[#66645D] mt-1">
                  For multi-device sales desks and high-volume wholesalers.
                </p>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-[#0B2545] tracking-tight">Custom</span>
                <span className="text-xs text-[#829AB1]">/ up to 50 groups</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-[#F0F0EB] text-xs sm:text-[13px] text-[#334E68]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Up to 50 WhatsApp trade groups</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Shared multi-device sales desk access</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Custom catalog &amp; onboarding setup</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Priority WhatsApp &amp; email support</span>
                </li>
              </ul>
            </div>

            <a
              href={AGENCY_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-white hover:bg-[#FAFAF8] border border-[#D0D0CA] text-[#0B2545] font-semibold text-xs text-center transition-colors block"
            >
              Talk to Sales on WhatsApp
            </a>
          </div>
        </div>

        {/* Local & Global Payment Methods Strip */}
        <div className="mt-10 max-w-4xl mx-auto rounded-2xl bg-white border border-[#E5E5E0] px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-semibold text-[#486581] text-center sm:text-left">
            Pay locally or globally — instant activation
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <img src="/logos/ecocash.webp" alt="EcoCash" className="h-5 w-auto object-contain rounded-xs" />
              <span className="text-xs font-semibold text-[#0B2545]">EcoCash</span>
            </div>

            <div className="flex items-center gap-2">
              <img src="/logos/onemoney.webp" alt="OneMoney" className="h-5 w-auto object-contain rounded-xs" />
              <span className="text-xs font-semibold text-[#0B2545]">OneMoney</span>
            </div>

            <div className="flex items-center gap-2">
              <img src="/logos/innbucks.png" alt="InnBucks" className="h-5 w-auto object-contain rounded-xs" />
              <span className="text-xs font-semibold text-[#0B2545]">InnBucks</span>
            </div>

            <div className="flex items-center gap-1.5 text-[#0B2545]">
              <CreditCard className="w-4 h-4 text-[#1E56A0]" />
              <span className="text-xs font-semibold">Visa / Mastercard (Google Play)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
