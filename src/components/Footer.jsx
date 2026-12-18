import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import orrLogo from '../assets/orr-logo.jpg';
import { COMPANY_INFO, SERVICE_PILLARS } from '../data/orrData';

export default function Footer({ onSelectPillar, onNavigate }) {
  return (
    <footer className="bg-[#071426] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* 5-Column Layout matching reference footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Logo & About */}
          <div className="lg:col-span-3 space-y-4">
            <div className="inline-block bg-white rounded-xl p-2.5 shadow-md">
              <img
                src={orrLogo}
                alt="ORR Holding Company Limited"
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.name} is a {COMPANY_INFO.legalType} incorporated in the
              United Republic of Tanzania, delivering integrated solutions across Health,
              Trade, Industry, and Technology.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#E31818]" />
              <span>{COMPANY_INFO.governingLaw}</span>
            </div>
          </div>

          {/* Column 2: Services (Logo Categories) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPillar(pillar.id)}
                    className="text-slate-400 hover:text-white hover:translate-x-0.5 transition-all cursor-pointer text-left"
                  >
                    {pillar.name} ({pillar.activities.length})
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPillar('all')}
                  className="text-[#ff6b6b] hover:text-white font-medium transition-colors cursor-pointer text-left"
                >
                  All 33 Activities
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Service Divisions' },
                { id: 'about', label: 'About ORR Holding' },
                { id: 'governance', label: 'Leadership' },
                { id: 'inquiry-bar', label: 'Business Inquiry' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Key Sectors */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Key Sectors
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Medical  &amp; Pharmaceutical</li>
              <li>Trade &amp; Logistic Services</li>
              <li>Mining &amp; Real Estate</li>
              <li>Technology&amp; Engenering</li>
              <li>Industry &amp; Constructions  </li>
            </ul>
          </div>

          {/* Column 5: Contact (exact BRELA doc info) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E31818] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.headOffice.shortAddress} · {COMPANY_INFO.headOffice.poBox}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E31818] shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.headOffice.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.headOffice.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E31818] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.headOffice.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.headOffice.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E31818] shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{COMPANY_INFO.tagline}</span>
            <span>&middot;</span>
            <span>Mwanza, Tanzania </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
