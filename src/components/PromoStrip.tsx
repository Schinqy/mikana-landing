'use client';

import React, { useState } from 'react';
import { Tag, Copy, Check, ArrowUpRight } from 'lucide-react';

const PIONEER_CODE = 'PIONEER50';
const CLAIM_URL = 'https://relay.lui.co.zw/c/PIONEER50';

export function PromoStrip() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PIONEER_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions unavailable
    }
  };

  return (
    <div className="w-full bg-[#0B2545] text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1E56A0] text-white text-[10px] font-bold tracking-wider uppercase">
          <Tag className="w-3 h-3" />
          <span>Launch Offer</span>
        </span>

        <span className="text-slate-200 font-medium text-center">
          50% off Monthly Pro with code
        </span>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-[11px] font-bold tracking-wider text-white transition-colors cursor-pointer"
          aria-label="Copy PIONEER50 promo code"
        >
          <span>{PIONEER_CODE}</span>
          {copied ? (
            <Check className="w-3 h-3 text-emerald-400" />
          ) : (
            <Copy className="w-3 h-3 text-slate-300" />
          )}
        </button>

        <span className="text-[11px] text-slate-300 hidden sm:inline">
          (First 30 merchants)
        </span>

        <a
          href={CLAIM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-[#0B2545] hover:bg-slate-100 text-[11px] font-bold transition-colors"
        >
          <span>{copied ? 'Copied — Claim Offer' : 'Claim Offer'}</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
