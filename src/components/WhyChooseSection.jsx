import React from 'react';
import { Globe, ShieldCheck, MapPin, Users, ArrowRight } from 'lucide-react';
import whyOrrImg from '../assets/why-orr.jpg';
import { WHY_CHOOSE_FEATURES } from '../data/orrData';

const FEATURE_ICONS = {
  Globe,
  ShieldCheck,
  MapPin,
  Users,
};

export default function WhyChooseSection({ onNavigateToGovernance }) {
  return (
    <section id="about" className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Dark-Left + 2x2 White-Right Card matching reference picture */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 grid lg:grid-cols-12 bg-white">
          {/* Left Dark Navy Image Column */}
          <div className="lg:col-span-5 relative min-h-[340px] flex flex-col justify-center p-8 sm:p-10 lg:p-12 text-white bg-[#0B1E36]">
            <img
              src={whyOrrImg}
              alt="ORR Holding Company infrastructure and commercial tower at twilight"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(7, 20, 38, 0.94) 0%, rgba(11, 30, 54, 0.85) 60%, rgba(11, 30, 54, 0.72) 100%)',
              }}
            />

            <div className="relative z-10">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#ff5a5a] mb-3">
                Why Choose ORR Holding
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
                Your Trusted <span className="text-[#E31818]">Multi-Sector</span> Partner
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
                Incorporated as a Private Company Limited by Shares under the Companies Act
                (Cap 212), ORR Holding Company Limited unites healthcare innovation,
                regional trade logistics, mineral industry, and technology under one
                accountable corporate group.
              </p>

              <button
                type="button"
                onClick={onNavigateToGovernance}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-md cursor-pointer"
              >
                <span>About Leadership &amp; Governance</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 2x2 Grid Column */}
          <div className="lg:col-span-7 bg-[#F5F7FA] p-6 sm:p-8 lg:p-10 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
              {WHY_CHOOSE_FEATURES.map((item) => {
                const Icon = FEATURE_ICONS[item.icon] || Globe;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-100 text-[#C80909] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B1E36] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
