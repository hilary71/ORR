import React, { useMemo, useState } from 'react';
import {
  Search,
  HeartPulse,
  Ship,
  Factory,
  Cpu,
  ArrowUpRight,
  Filter,
  X,
} from 'lucide-react';
import { ALL_ACTIVITIES, SERVICE_PILLARS } from '../data/orrData';

const PILLAR_ICONS = {
  health: HeartPulse,
  trade: Ship,
  industry: Factory,
  technology: Cpu,
};

export default function ActivitiesExplorer({
  activePillar,
  onChangePillar,
  onInquireActivity,
  embeddedInPage = false,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all'); // 'all' | 'main' | 'complementary'

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ACTIVITIES.filter((act) => {
      if (activePillar !== 'all' && act.pillarId !== activePillar) return false;
      if (tierFilter === 'main' && !act.isMain) return false;
      if (tierFilter === 'complementary' && act.isMain) return false;
      if (!q) return true;
      return (
        act.name.toLowerCase().includes(q) ||
        act.code.toLowerCase().includes(q) ||
        act.subGroup.toLowerCase().includes(q) ||
        act.summary.toLowerCase().includes(q) ||
        act.pillarName.toLowerCase().includes(q)
      );
    });
  }, [activePillar, searchQuery, tierFilter]);

  const activePillarMeta = SERVICE_PILLARS.find((p) => p.id === activePillar);

  return (
    <section
      id="activities"
      className={`${
        embeddedInPage ? 'py-10 sm:py-12' : 'py-16 sm:py-20 border-y border-slate-200/80'
      } bg-[#F5F7FA]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div>
            {embeddedInPage ? (
              <>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C80909] mb-1.5">
                  Explore By Pillar &amp; Code
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
                  {activePillarMeta
                    ? `${activePillarMeta.name} (${activePillarMeta.activities.length} Licensed Activities)`
                    : 'All Registered Activities (33)'}
                </h2>
              </>
            ) : (
              <>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C80909] mb-2">
                  Registered Operations
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E36] tracking-tight">
                  Complete Directory of 33 Licensed Activities
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                  {activePillarMeta
                    ? `${activePillarMeta.name} Division (${activePillarMeta.activities.length} registered activities): ${activePillarMeta.badgeLabel}.`
                    : 'Explore every registered business activity across Health, Trade, Industry, and Technology with official BRELA classification codes.'}
                </p>
              </>
            )}
          </div>

          {/* Search & Main/Complementary Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search activity or BRELA code..."
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-slate-200 text-sm text-[#0B1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C80909]/25 focus:border-[#C80909]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 h-11">
              <Filter className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1 hidden sm:block" />
              {[
                { key: 'all', label: 'All (33)' },
                { key: 'main', label: 'Core (26)' },
                { key: 'complementary', label: 'Support (7)' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTierFilter(opt.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    tierFilter === opt.key
                      ? 'bg-[#0B1E36] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Pillar Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <button
            type="button"
            onClick={() => onChangePillar('all')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
              activePillar === 'all'
                ? 'orr-red-gradient text-white border-transparent shadow-sm'
                : 'bg-white text-[#0B1E36] border-slate-200 hover:border-[#C80909]/40'
            }`}
          >
            All Categories ({ALL_ACTIVITIES.length})
          </button>

          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Factory;
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onChangePillar(pillar.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'orr-red-gradient text-white border-transparent shadow-sm'
                    : 'bg-white text-[#0B1E36] border-slate-200 hover:border-[#C80909]/40'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#C80909]'}`} />
                <span>{pillar.name}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {pillar.activities.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Activities Grid */}
        {filteredActivities.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-base font-semibold text-[#0B1E36] mb-1">
              No matching activities found
            </p>
            <p className="text-sm text-slate-500 mb-4">
              Try clearing your search filter or switching to All Categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTierFilter('all');
                onChangePillar('all');
              }}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-white orr-red-gradient cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredActivities.map((act) => {
              const Icon = PILLAR_ICONS[act.pillarId] || Factory;
              return (
                <div
                  key={act.code}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-[#C80909]/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B1E36]/5 text-[#0B1E36] text-xs font-bold">
                        <Icon className="w-3.5 h-3.5 text-[#C80909]" />
                        {act.pillarName}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-mono font-semibold">
                          Code {act.code}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                            act.isMain
                              ? 'bg-red-50 text-[#C80909]'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {act.isMain ? 'Main' : 'Support'}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      {act.subGroup}
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1E36] leading-snug mb-2">
                      {act.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {act.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onInquireActivity(act.pillarId, act.code)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C80909] hover:text-[#9B0000] transition-colors cursor-pointer"
                    >
                      <span>Inquire about this activity</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
