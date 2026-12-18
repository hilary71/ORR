import React, { useState } from 'react';
import { Phone, MapPin, ShieldCheck, Building2, Search, Menu, X } from 'lucide-react';
import orrLogo from '../assets/orr-logo.jpg';
import { COMPANY_INFO } from '../data/orrData';

export default function Navbar({ activeSection, onOpenSearch, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'governance', label: 'Leadership' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Top Utility Bar - matches dark navy bar in layout reference */}
      <div className="bg-[#0B1E36] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E31818] shrink-0" />
              <span>BRELA Registered Holding</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#E31818] shrink-0" />
              <span>4 Core Divisions · 33 Licensed Activities</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E31818] shrink-0" />
              <span>Mwanza, Tanzania</span>
            </span>
          </div>

          <a
            href={`tel:${COMPANY_INFO.headOffice.phone}`}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#ff6b6b] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E31818]" />
            <span>Call us: {COMPANY_INFO.headOffice.phoneFormatted}</span>
          </a>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[84px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="ORR Holding Company Limited Home"
          >
            <img
              src={orrLogo}
              alt="ORR Holding Company Limited — Health | Trade | Industry | Technology"
              className="h-16 sm:h-[70px] w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#C80909]'
                      : 'text-[#0B1E36] hover:text-[#C80909]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C80909] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2.5 rounded-lg text-[#0B1E36] hover:bg-slate-100 hover:text-[#C80909] transition-colors cursor-pointer"
              aria-label="Search registered activities"
              title="Search 33 BRELA Activities"
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href="#inquiry-bar"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('inquiry-bar');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white orr-red-gradient hover:brightness-110 transition-all shadow-sm"
            >
              Request Inquiry
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-[#0B1E36] hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                  activeSection === link.id
                    ? 'bg-red-50 text-[#C80909]'
                    : 'text-[#0B1E36] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-[#0B1E36]"
              >
                <Search className="w-4 h-4 text-[#C80909]" />
                Search 33 Activities
              </button>
              <a
                href="#inquiry-bar"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('inquiry-bar');
                }}
                className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white orr-red-gradient"
              >
                Request Inquiry
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
