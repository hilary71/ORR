import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Mail,
  Phone,
  Copy,
  Check,
  ArrowRight,
  MapPin,
  Briefcase,
} from 'lucide-react';
import { ALL_ACTIVITIES, COMPANY_INFO, SERVICE_PILLARS } from '../data/orrData';

export function SearchModal({ isOpen, onClose, onSelectActivity }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ACTIVITIES.slice(0, 8);
    return ALL_ACTIVITIES.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.code.includes(q) ||
        a.pillarName.toLowerCase().includes(q) ||
        a.subGroup.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071426]/70 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search registered activities"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#C80909] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Health, Trade, Industry, Technology or BRELA code (e.g. 072911)..."
            className="w-full text-sm text-[#0B1E36] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No activities matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((act) => (
              <button
                key={act.code}
                type="button"
                onClick={() => {
                  onSelectActivity(act.pillarId, act.code);
                  onClose();
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-start justify-between gap-4 cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C80909]">
                      {act.pillarName}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      #{act.code}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1E36] leading-snug">
                    {act.name}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function InquiryModal({ isOpen, onClose, inquiry }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !inquiry) return null;

  const pillar =
    SERVICE_PILLARS.find((p) => p.id === inquiry.pillarId) || SERVICE_PILLARS[0];
  const activity =
    pillar.activities.find((a) => a.code === inquiry.activityCode) ||
    pillar.activities[0];

  const briefText = `Inquiry for ${COMPANY_INFO.name}
Division: ${pillar.name}
Activity: [${activity?.code}] ${activity?.name}
From: ${inquiry.contactName}
Contact: ${inquiry.contactChannel}`;

  const mailtoHref = `mailto:${COMPANY_INFO.headOffice.email}?subject=${encodeURIComponent(
    `ORR Holding Inquiry — ${pillar.name} (${activity?.code})`
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(briefText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071426]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry summary"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="orr-navy-gradient text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <h3 className="text-lg font-bold">Inquiry Ready to Send</h3>
              <p className="text-xs text-slate-300">{COMPANY_INFO.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase text-slate-400">
                Selected Division
              </span>
              <p className="font-bold text-[#C80909]">{pillar.name}</p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase text-slate-400">
                Registered Activity (BRELA {activity?.code})
              </span>
              <p className="font-semibold text-[#0B1E36]">{activity?.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div>
                <span className="text-xs text-slate-400">From</span>
                <p className="font-medium text-[#0B1E36]">{inquiry.contactName}</p>
              </div>
              <div>
                <span className="text-xs text-slate-400">Contact</span>
                <p className="font-medium text-[#0B1E36]">{inquiry.contactChannel}</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Because this is a static frontend website, click below to dispatch your
            formatted inquiry directly via email or call our Mwanza head office.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#0B1E36] border border-slate-200 hover:bg-slate-50 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <a
              href={`tel:${COMPANY_INFO.headOffice.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B1E36] hover:text-[#C80909]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C80909]" />
              <span>{COMPANY_INFO.headOffice.phoneFormatted}</span>
            </a>
            <span>{COMPANY_INFO.headOffice.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BiographyModal({ leader, photo, onClose }) {
  useEffect(() => {
    if (!leader) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [leader, onClose]);

  if (!leader) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071426]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${leader.name} biography`}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Executive Profile Header */}
        <div className="orr-navy-gradient text-white px-6 py-6 flex items-start justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={photo}
              alt={leader.name}
              className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl object-cover object-top bg-white ring-2 ring-white/25 shrink-0"
            />
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff6b6b] mb-1">
                Executive Profile · {leader.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                {leader.name}
              </h3>
              <p className="text-sm font-semibold text-slate-200 mt-0.5">
                {leader.role}
              </p>
              {leader.headline && (
                <p className="text-xs text-slate-300 mt-1">{leader.headline}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer shrink-0"
            aria-label="Close biography"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Biography Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {leader.currentAppointment && (
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C80909]">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Current Role</span>
              </div>
              <p className="text-sm font-semibold text-[#0B1E36]">
                {leader.currentAppointment}
              </p>
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B1E36] mb-2.5">
              Short Biography
            </h4>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {leader.biography?.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {leader.highlights?.length > 0 && (
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0B1E36] mb-2.5">
                Leadership &amp; Impact Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {leader.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#C80909] mb-1">
                      {item.label}
                    </div>
                    <div className="text-xs sm:text-[13px] font-medium text-[#0B1E36] leading-snug">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Contact Footer Strip */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C80909]" />
            <span>{leader.location}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${leader.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B1E36] hover:text-[#C80909]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C80909]" />
              <span>{leader.phone}</span>
            </a>
            <a
              href={`mailto:${leader.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B1E36] hover:text-[#C80909]"
            >
              <Mail className="w-3.5 h-3.5 text-[#C80909]" />
              <span>{leader.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
