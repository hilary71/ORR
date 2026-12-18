import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import heroOrr from '../assets/hero-orr.jpg';
import { COMPANY_INFO } from '../data/orrData';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="pb-16 sm:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rounded Dark Navy Banner matching reference newsletter strip */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0B1E36] text-white shadow-xl">
          {/* Right-side subtle photo overlay */}
          <img
            src={heroOrr}
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 object-cover opacity-25 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #071426 0%, #0B1E36 58%, rgba(11, 30, 54, 0.72) 100%)',
            }}
          />

          <div className="relative z-10 px-6 py-9 sm:px-10 sm:py-11 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
                Stay Informed on{' '}
                <span className="text-[#E31818]">ORR Opportunities &amp; Updates</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Receive corporate announcements, procurement tenders, and partnership
                updates across our Health, Trade, Industry, and Technology divisions.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[420px]">
              {submitted ? (
                <div className="flex items-center justify-between gap-3 bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 backdrop-blur-xs">
                  <div className="flex items-center gap-2.5 text-sm text-white">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>
                      Registered <strong>{email}</strong> for corporate updates. Direct
                      inquiries:{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.headOffice.email}`}
                        className="underline font-semibold"
                      >
                        {COMPANY_INFO.headOffice.email}
                      </a>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                    }}
                    className="text-xs text-slate-300 hover:text-white underline shrink-0 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Email address for updates"
                      className="flex-1 h-12 px-4 rounded-xl bg-white text-sm text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E31818]"
                    />
                    <button
                      type="submit"
                      className="h-12 px-6 rounded-xl text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    No spam. Official corporate updates from {COMPANY_INFO.name}.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
