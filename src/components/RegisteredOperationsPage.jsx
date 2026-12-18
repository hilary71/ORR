import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { ALL_ACTIVITIES, SERVICE_PILLARS } from '../data/orrData';
import ActivitiesExplorer from './ActivitiesExplorer';

export default function RegisteredOperationsPage({
  activePillar,
  onChangePillar,
  onInquireActivity,
  onBackToServices,
  onBackHome,
}) {
  const selectedPillar = SERVICE_PILLARS.find((p) => p.id === activePillar);
  const displayedCount = selectedPillar
    ? selectedPillar.activities.length
    : ALL_ACTIVITIES.length;
  const mainCount = selectedPillar
    ? selectedPillar.activities.filter((a) => a.isMain).length
    : ALL_ACTIVITIES.filter((a) => a.isMain).length;
  const supportCount = displayedCount - mainCount;

  return (
    <div className="bg-[#F5F7FA]">
      {/* Page Hero / Breadcrumb Banner */}
      <section className="orr-navy-gradient text-white relative overflow-hidden border-b border-white/10">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C80909]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {/* Breadcrumb & Back Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={onBackToServices}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Our Services
              </button>
              <span>/</span>
              <span className="text-[#ff6b6b] font-semibold">
                Registered Operations
              </span>
            </div>

            <button
              type="button"
              onClick={onBackToServices}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Services</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold tracking-[0.18em] uppercase text-[#ff6b6b] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Registered Operations · BRELA Form 15a</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight mb-3">
                {selectedPillar
                  ? `${selectedPillar.name} Division Operations`
                  : 'Complete Directory of 33 Licensed Activities'}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {selectedPillar
                  ? `${selectedPillar.badgeLabel} — ${selectedPillar.summary}`
                  : 'Explore every registered business activity across Health, Trade, Industry, and Technology with official BRELA classification codes.'}
              </p>
            </div>

            {/* Summary Metrics Card */}
            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-5 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-2xl font-extrabold text-white">
                    {displayedCount}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Total Listed
                  </div>
                </div>
                <div className="border-x border-white/15">
                  <div className="text-2xl font-extrabold text-[#ff6b6b]">
                    {mainCount}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Main Core
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white">
                    {supportCount}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Support
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 33-Activity Directory */}
      <ActivitiesExplorer
        activePillar={activePillar}
        onChangePillar={onChangePillar}
        onInquireActivity={onInquireActivity}
        embeddedInPage
      />

      {/* Bottom Consultation Callout */}
      <section className="pb-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-[#C80909] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B1E36] mb-1">
                  Need a Proposal or Service Partnership?
                </h2>
                <p className="text-sm text-slate-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C80909] shrink-0" />
                  <span>
                    Select any activity above or return to submit an inquiry directly to
                    our Mwanza &amp; Kigoma team.
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onBackToServices}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#0B1E36] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Back to Services
              </button>
              <button
                type="button"
                onClick={() =>
                  onInquireActivity(
                    selectedPillar?.id || SERVICE_PILLARS[0].id,
                    selectedPillar?.activities[0]?.code ||
                      SERVICE_PILLARS[0].activities[0].code
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-sm cursor-pointer"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
