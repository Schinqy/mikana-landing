'use client';

import React from 'react';
import { ArrowRight, Clock, ShieldCheck, UserCheck } from 'lucide-react';

export function AutoPilotSection() {
  return (
    <section id="autopilot" className="py-12 sm:py-16 border-t border-[#EBEBE6] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF2FA] text-[#1E56A0] text-xs font-semibold">
            AutoPilot
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#1C1C1E] tracking-tight">
            What happens when you’re too busy to answer?
          </h2>
          <p className="text-base sm:text-lg text-[#66645D]">
            AutoPilot keeps the deal alive even while you are working, driving, or asleep.
          </p>
        </div>

        {/* 3-Step Sequence Card */}
        <div className="max-w-4xl mx-auto p-6 sm:p-10 rounded-3xl bg-white border border-[#EBEBE6] shadow-sm">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* 1. Customer */}
            <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#829AB1]">
                CUSTOMER ASKS
              </span>
              <p className="text-sm font-bold text-[#0B2545] leading-snug">
                “Can you supply 30 bags of cement tomorrow?”
              </p>
              <div className="text-[10px] text-[#829AB1]">WhatsApp Message</div>
            </div>

            {/* 2. Business Owner Status */}
            <div className="p-5 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] text-center space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E11D48]">
                BUSINESS OWNER
              </span>
              <div className="text-lg font-black text-[#E11D48]">
                Busy
              </div>
              <p className="text-xs text-[#E11D48]/80">
                Serving another client or driving
              </p>
            </div>

            {/* 3. Mikana AutoPilot */}
            <div className="p-5 rounded-2xl bg-[#0B2545] text-white shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-300">
                  MIKANA AUTOPILOT
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500 text-white font-bold">
                  Replied
                </span>
              </div>
              <p className="text-xs text-blue-100 font-medium leading-relaxed">
                “Yes, we can help with the 30 bags. Let me confirm the delivery details and final price for you.”
              </p>
              <div className="text-[10px] text-blue-300">Human-paced reply (45–90s)</div>
            </div>

          </div>

          {/* 3-Column AutoPilot Safeguards */}
          <div className="mt-8 pt-8 border-t border-[#E2E8F0] space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-[#E5E5E0] space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
                  <UserCheck className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>Instant Human Takeover</span>
                </div>
                <p className="text-xs text-[#66645D] leading-relaxed">
                  The moment you reply from your WhatsApp phone, AutoPilot stands down automatically.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-[#E5E5E0] space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
                  <Clock className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>Human-Paced &amp; Capped</span>
                </div>
                <p className="text-xs text-[#66645D] leading-relaxed">
                  Natural 45–90s typing delay, capped at 3 follow-ups and strict daily anti-ban limits.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-[#E5E5E0] space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
                  <ShieldCheck className="w-4 h-4 text-[#1E56A0] shrink-0" />
                  <span>Smart Hand-Off</span>
                </div>
                <p className="text-xs text-[#66645D] leading-relaxed">
                  Yields straight to you whenever a buyer bargains below your floor or sends photos or voice notes.
                </p>
              </div>
            </div>

            <div className="text-center">
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E56A0] hover:text-[#0B2545] underline underline-offset-4"
              >
                <span>Explore Pro &amp; AutoPilot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
