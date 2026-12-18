import React from 'react';
import {
  HeartPulse,
  Ship,
  Factory,
  Cpu,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SERVICE_PILLARS } from '../data/orrData';
import healthImg from '../assets/pillar-health.jpg';
import tradeImg from '../assets/pillar-trade.jpg';
import industryImg from '../assets/pillar-industry.jpg';
import techImg from '../assets/pillar-technology.jpg';

const PILLAR_IMAGES = {
  health: healthImg,
  trade: tradeImg,
  industry: industryImg,
  technology: techImg,
};

const PILLAR_ICONS = {
  health: HeartPulse,
  trade: Ship,
  industry: Factory,
  technology: Cpu,
};

export default function ServicesSection({ onSelectPillar }) {
  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching "NOS SERVICES" */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C80909] mb-2">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1E36] tracking-tight mb-3">
            Four Strategic Divisions Built for Impact
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Aligned with our corporate mandate —{' '}
            <span className="font-semibold text-[#0B1E36]">
              Health, Trade, Industry, and Technology
            </span>{' '}
            — ORR Holding Company Limited operates 33 BRELA-licensed commercial and
            industrial services across Tanzania.
          </p>
        </div>

        {/* 4-Card Grid matching reference screenshot card layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Factory;
            const imgSrc = PILLAR_IMAGES[pillar.imageKey];
            const mainCount = pillar.activities.filter((a) => a.isMain).length;

            return (
              <article
                key={pillar.id}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Top Card Photo */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={imgSrc}
                    alt={`${pillar.name} division — ${pillar.badgeLabel}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E36]/45 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0B1E36]/85 backdrop-blur-xs text-[11px] font-semibold text-white">
                    {pillar.activities.length} Activities
                  </span>
                </div>

                {/* Card Body */}
                <div className="px-5 pb-6 pt-0 flex-1 flex flex-col">
                  {/* Overlapping Icon Badge matching reference */}
                  <div className="w-12 h-12 rounded-xl orr-red-gradient text-white flex items-center justify-center shadow-md -mt-6 mb-4 relative z-10 ring-4 ring-white">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {pillar.badgeLabel}
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1E36] mb-2.5 group-hover:text-[#C80909] transition-colors">
                    {pillar.name}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {pillar.summary}
                  </p>

                  {/* Sub-capabilities */}
                  <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100">
                    {pillar.crossTags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C80909] shrink-0" />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectPillar(pillar.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C80909] hover:text-[#9B0000] transition-colors cursor-pointer"
                    >
                      <span>Explore {pillar.name}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <span className="text-[11px] font-medium text-slate-400">
                      {mainCount} core
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
