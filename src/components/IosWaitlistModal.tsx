'use client';

import React, { useState, useEffect } from 'react';
import { Smartphone, X, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';

interface IosWaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IosWaitlistModal({ isOpen, onClose }: IosWaitlistModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [offering, setOffering] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          offering: offering.trim() ? `iOS Waitlist — ${offering.trim()}` : 'iOS Waitlist',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not join waitlist. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please check your connection and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-waitlist-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white border border-[#E5E5E0] shadow-[0_24px_60px_rgba(11,37,69,0.18)] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF4FA] border border-[#D4E2F1] flex items-center justify-center text-[#1E56A0] shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 id="ios-waitlist-title" className="text-lg font-bold text-[#0B2545] leading-snug">
                iOS Early Access
              </h2>
              <p className="text-xs text-[#66645D]">
                iPhone & iPad release waitlist
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close waitlist modal"
            className="p-1.5 rounded-full text-[#71717A] hover:text-[#1C1C1E] hover:bg-[#F4F4F0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="pt-6 pb-2 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F8EA] border border-[#D1F2D9] flex items-center justify-center text-[#16A34A] mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0B2545]">
              You’re on the iOS list
            </h3>
            <p className="text-xs text-[#66645D] leading-relaxed max-w-xs mx-auto">
              We’ll email <strong className="text-[#1C1C1E]">{email}</strong> as soon as the TestFlight and App Store release opens.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 w-full py-2.5 rounded-full bg-[#0B2545] hover:bg-[#07182E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <p className="text-xs text-[#66645D] leading-relaxed">
              Mikana for iPhone is coming soon. Drop your details and we’ll invite you first when early access opens.
            </p>

            <div>
              <label htmlFor="ios-name" className="block text-[12px] font-medium text-[#1C1C1E] mb-1">
                Your Name
              </label>
              <input
                id="ios-name"
                type="text"
                required
                placeholder="e.g. Tinashe Moyo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-[#E5E5E0] text-xs font-medium text-[#1C1C1E] placeholder-[#A1A19A] focus:outline-none focus:border-[#1E56A0] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="ios-email" className="block text-[12px] font-medium text-[#1C1C1E] mb-1">
                Email Address
              </label>
              <input
                id="ios-email"
                type="email"
                required
                placeholder="e.g. tinashe@company.co.zw"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-[#E5E5E0] text-xs font-medium text-[#1C1C1E] placeholder-[#A1A19A] focus:outline-none focus:border-[#1E56A0] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="ios-phone" className="block text-[12px] font-medium text-[#1C1C1E] mb-1">
                WhatsApp Number <span className="text-[#A1A19A] font-normal">(optional)</span>
              </label>
              <input
                id="ios-phone"
                type="tel"
                placeholder="e.g. +263 77 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-[#E5E5E0] text-xs font-medium text-[#1C1C1E] placeholder-[#A1A19A] focus:outline-none focus:border-[#1E56A0] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="ios-offering" className="block text-[12px] font-medium text-[#1C1C1E] mb-1">
                What do you sell? <span className="text-[#A1A19A] font-normal">(optional)</span>
              </label>
              <input
                id="ios-offering"
                type="text"
                placeholder="e.g. Auto parts, hardware, solar..."
                value={offering}
                onChange={(e) => setOffering(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-[#E5E5E0] text-xs font-medium text-[#1C1C1E] placeholder-[#A1A19A] focus:outline-none focus:border-[#1E56A0] focus:bg-white"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-[#E11D48] font-medium">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#0B2545] hover:bg-[#07182E] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Joining waitlist...</span>
                </>
              ) : (
                <>
                  <span>Notify me on iOS launch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
