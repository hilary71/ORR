import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  UserCheck,
  Landmark,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/orrData';
import kenethPhoto from '../assets/Keneth.jpeg';
import victorPhoto from '../assets/Victor.jpeg';
import { BiographyModal } from './Modals';

const LEADER_PHOTOS = {
  keneth: kenethPhoto,
  victor: victorPhoto,
};

export default function GovernanceSection() {
  const [selectedLeader, setSelectedLeader] = useState(null);

  const handleCardKeyDown = (e, leader) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedLeader(leader);
    }
  };

  return (
    <section id="governance" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching reference 3-card section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C80909] mb-2">
            Leadership &amp; Corporate Presence
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E36] tracking-tight mb-3">
            Governance &amp; Regional Operations
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Built on transparent Tanzanian corporate registration and active executive
            stewardship. Click a leadership profile to view their short biography.
          </p>
        </div>

        {/* 3-Card Row matching the 3 elevated white cards in the reference screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {COMPANY_INFO.leadership.map((leader, idx) => {
            const WatermarkIcon = idx === 0 ? Building2 : MapPin;
            return (
              <article
                key={leader.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedLeader(leader)}
                onKeyDown={(e) => handleCardKeyDown(e, leader)}
                aria-label={`View biography of ${leader.name}, ${leader.role}`}
                className="group relative bg-white rounded-2xl border border-slate-200/90 p-7 shadow-sm hover:shadow-xl hover:border-[#C80909]/40 transition-all flex flex-col justify-between cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#C80909]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#C80909] text-xs font-bold">
                      <UserCheck className="w-3.5 h-3.5" />
                      {leader.badge}
                    </span>
                    <WatermarkIcon className="w-6 h-6 text-slate-200 group-hover:text-[#C80909]/30 transition-colors" />
                  </div>

                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={LEADER_PHOTOS[leader.id]}
                      alt={`${leader.name} — ${leader.role}`}
                      className="w-20 h-24 rounded-2xl object-cover object-top bg-slate-100 ring-2 ring-slate-200 group-hover:ring-[#C80909]/50 shadow-sm shrink-0 transition-all"
                    />
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B1E36] group-hover:text-[#C80909] transition-colors leading-snug">
                        {leader.name}
                      </h3>
                      <p className="text-xs text-[#C80909] font-bold mt-0.5">
                        {leader.role}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {leader.headline}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    &ldquo;{leader.focus}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <div className="space-y-1 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C80909] shrink-0" />
                      <span>{leader.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#C80909] shrink-0" />
                      <a
                        href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#0B1E36] font-medium"
                      >
                        {leader.phone}
                      </a>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C80909] pt-1">
                    <span>Read short biography</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            );
          })}

          {/* Card 3: BRELA Corporate Profile */}
          <article className="relative bg-white rounded-2xl border border-slate-200/90 p-7 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1E36]/8 text-[#0B1E36] text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C80909]" />
                  Corporate Standing
                </span>
                <Landmark className="w-6 h-6 text-slate-200" />
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                &ldquo;Formally structured as a Private Company Limited by Shares under
                Tanzania&apos;s Companies Act (Cap 212), uniting 26 core and 7 support
                activities under 4 operating divisions.&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-full bg-slate-100 text-[#0B1E36] font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200">
                  ORR
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1E36]">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="text-xs text-[#C80909] font-semibold">
                    {COMPANY_INFO.legalType}
                  </p>
                </div>
              </div>
              <div className="space-y-1 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-[#C80909] shrink-0" />
                  <span>{COMPANY_INFO.registrar}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#C80909] shrink-0" />
                  <a
                    href={`mailto:${COMPANY_INFO.headOffice.email}`}
                    className="hover:text-[#0B1E36] font-medium"
                  >
                    {COMPANY_INFO.headOffice.email}
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Registered Contact Directory Strip (exact BRELA contacts) */}
        <div
          id="contact"
          className="rounded-2xl bg-[#F5F7FA] border border-slate-200/90 p-6 sm:p-8 grid md:grid-cols-2 gap-6"
        >
          {/* Head Office Card */}
          <div className="bg-white rounded-xl p-6 border border-slate-200/80">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C80909] mb-2">
              <Building2 className="w-4 h-4" />
              Registered Head Office
            </div>
            <h3 className="text-lg font-bold text-[#0B1E36] mb-3">
              {COMPANY_INFO.headOffice.label}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C80909] shrink-0 mt-1" />
                <span>
                  {COMPANY_INFO.headOffice.fullAddress} · {COMPANY_INFO.headOffice.poBox}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C80909] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.headOffice.phone}`}
                  className="font-semibold text-[#0B1E36] hover:text-[#C80909]"
                >
                  {COMPANY_INFO.headOffice.phoneFormatted} ({COMPANY_INFO.headOffice.phone})
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C80909] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.headOffice.email}`}
                  className="font-medium text-[#0B1E36] hover:text-[#C80909]"
                >
                  {COMPANY_INFO.headOffice.email}
                </a>
              </p>
            </div>
          </div>

          {/* Regional Operations Card */}
          <div className="bg-white rounded-xl p-6 border border-slate-200/80">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E36] mb-2">
              <MapPin className="w-4 h-4 text-[#C80909]" />
              Regional Desk
            </div>
            <h3 className="text-lg font-bold text-[#0B1E36] mb-3">
              {COMPANY_INFO.regionalOffice.label}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C80909] shrink-0 mt-1" />
                <span>
                  {COMPANY_INFO.regionalOffice.fullAddress} ·{' '}
                  {COMPANY_INFO.regionalOffice.poBox}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C80909] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.regionalOffice.phone}`}
                  className="font-semibold text-[#0B1E36] hover:text-[#C80909]"
                >
                  {COMPANY_INFO.regionalOffice.phoneFormatted} (
                  {COMPANY_INFO.regionalOffice.phone})
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C80909] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.regionalOffice.email}`}
                  className="font-medium text-[#0B1E36] hover:text-[#C80909]"
                >
                  {COMPANY_INFO.regionalOffice.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <BiographyModal
        leader={selectedLeader}
        photo={selectedLeader ? LEADER_PHOTOS[selectedLeader.id] : null}
        onClose={() => setSelectedLeader(null)}
      />
    </section>
  );
}
