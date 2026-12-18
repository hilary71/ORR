import React from 'react';
import {
  ArrowRight,
  Layers,
  Award,
  MapPin,
  Headphones,
  Building2,
} from 'lucide-react';
import heroOrr from '../assets/hero-orr.jpg';
import { HERO_STATS, SERVICE_PILLARS } from '../data/orrData';

const STAT_ICONS = [Layers, Award, MapPin, Headphones];

export default function HeroSection({
  inquiryState,
  onInquiryChange,
  onInquirySubmit,
  onExploreServices,
  onExploreActivities,
}) {
  const selectedPillar =
    SERVICE_PILLARS.find((p) => p.id === inquiryState.pillarId) || SERVICE_PILLARS[0];

  return (
    <section id="home" className="relative bg-white pb-10">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#071426]">
        {/* Background Photo */}
        <img
          src={heroOrr}
          alt="ORR Holding Company Limited commercial port, highway infrastructure, and modern tower"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Deep Navy Overlay matching reference layout contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7, 20, 38, 0.94) 0%, rgba(11, 30, 54, 0.85) 48%, rgba(11, 30, 54, 0.35) 100%)',
          }}
        />

        {/* Subtle crimson accent glow on top-left */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C80909]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-28 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-8 text-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-semibold tracking-wider uppercase text-slate-100 mb-5">
                <span className="w-2 h-2 rounded-full bg-[#E31818]" />
                Health · Trade · Industry · Technology
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight mb-5">
                Diverse Enterprise,
                <br />
                <span className="text-[#E31818]">African Progress.</span>
              </h1>

              <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
                <strong>ORR Holding Company Limited</strong> drives integrated economic growth
                across Tanzania and East Africa through four licensed pillars —{' '}
                <span className="text-white font-medium">
                  Health, Trade, Industry, and Technology
                </span>{' '} <br />
               Discovering Opportunity, Resilience & Responsibility
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#inquiry-bar"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('inquiry-bar')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-lg shadow-red-950/30"
                >
                  Request a Consultation
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm transition-all cursor-pointer"
                >
                  Explore Our Services
                </button>
              </div>

              {/* 4 KPI Stat Strip matching reference layout */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-4 border-t border-white/15 max-w-2xl">
                {HERO_STATS.map((stat, idx) => {
                  const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                  return (
                    <div key={stat.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#C80909]/20 border border-[#E31818]/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#ff5a5a]" />
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-extrabold text-white leading-none">
                          {stat.value}
                        </div>
                        <div className="text-xs font-medium text-slate-300 mt-1">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Floating White Feature Card matching "Livraison express en 24h" */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-sm w-full border border-slate-100">
                

                <ul className="space-y-3 mb-4">
                  <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-red-50 text-[#C80909] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      O
                    </span>
                    <span>
                      <strong className="text-[#0B1E36]">Opportunity</strong> &ndash;
                      Identifying and creating opportunities in healthcare, technology,
                      construction, mining, and real estate.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-red-50 text-[#C80909] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      R
                    </span>
                    <span>
                      <strong className="text-[#0B1E36]">Resilience</strong> &ndash;
                      Building sustainable businesses that adapt and grow over time.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    <span className="w-5 h-5 rounded-md bg-red-50 text-[#C80909] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      R
                    </span>
                    <span>
                      <strong className="text-[#0B1E36]">Responsibility</strong> &ndash;
                      Operating with integrity, good governance, and a commitment to
                      communities.
                    </span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={onExploreActivities}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C80909] hover:text-[#9B0000] transition-colors cursor-pointer"
                >
                  Browse full portfolio
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating Service Inquiry Bar matching "Obtenez votre devis en ligne" */}
      <div
        id="inquiry-bar"
        className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14"
      >
        <form
          onSubmit={onInquirySubmit}
          className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#0B1E36]">
              Start Your <span className="text-[#C80909]">Business Inquiry</span>
            </h2>
            <span className="text-xs font-medium text-slate-500">
              Direct routing to ORR Holding Company Limited · Mwanza 
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            {/* Service Pillar */}
            <div className="lg:col-span-2">
              <label
                htmlFor="inquiry-pillar"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Service Category
              </label>
              <select
                id="inquiry-pillar"
                value={inquiryState.pillarId}
                onChange={(e) => {
                  const nextPillarId = e.target.value;
                  const nextPillar = SERVICE_PILLARS.find((p) => p.id === nextPillarId);
                  onInquiryChange({
                    ...inquiryState,
                    pillarId: nextPillarId,
                    activityCode: nextPillar?.activities[0]?.code || '',
                  });
                }}
                className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-[#0B1E36] font-medium focus:outline-none focus:ring-2 focus:ring-[#C80909]/30 focus:border-[#C80909]"
              >
                {SERVICE_PILLARS.map((pillar) => (
                  <option key={pillar.id} value={pillar.id}>
                    {pillar.name} ({pillar.activities.length})
                  </option>
                ))}
              </select>
            </div>

            {/* Specific BRELA Activity */}
            <div className="lg:col-span-4">
              <label
                htmlFor="inquiry-activity"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Specific Activity
              </label>
              <select
                id="inquiry-activity"
                value={inquiryState.activityCode}
                onChange={(e) =>
                  onInquiryChange({ ...inquiryState, activityCode: e.target.value })
                }
                className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-[#0B1E36] focus:outline-none focus:ring-2 focus:ring-[#C80909]/30 focus:border-[#C80909]"
              >
                {selectedPillar.activities.map((act) => (
                  <option key={act.code} value={act.code}>
                    [{act.code}] {act.name.length > 52 ? `${act.name.slice(0, 52)}...` : act.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Name / Company */}
            <div className="lg:col-span-2">
              <label
                htmlFor="inquiry-name"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Name / Company
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="Your full name"
                value={inquiryState.contactName}
                onChange={(e) =>
                  onInquiryChange({ ...inquiryState, contactName: e.target.value })
                }
                className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C80909]/30 focus:border-[#C80909]"
              />
            </div>

            {/* Email or Phone */}
            <div className="lg:col-span-2">
              <label
                htmlFor="inquiry-contact"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Phone or Email
              </label>
              <input
                id="inquiry-contact"
                type="text"
                required
                placeholder="+255 ... or email"
                value={inquiryState.contactChannel}
                onChange={(e) =>
                  onInquiryChange({ ...inquiryState, contactChannel: e.target.value })
                }
                className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C80909]/30 focus:border-[#C80909]"
              />
            </div>

            {/* Submit Button */}
            <div className="lg:col-span-2 sm:col-span-2">
              <button
                type="submit"
                className="w-full h-11 px-4 rounded-lg text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Send Inquiry
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

