import React, { useState } from "react";
import { ChevronDown, Facebook, Instagram, Twitter, Youtube, Menu, X } from "lucide-react";
import { CMSData } from "../types";

interface NavbarProps {
  cmsData: CMSData;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  scrollProgress: number;
}

export default function Navbar({ cmsData, activeTab, setActiveTab, onOpenBooking, scrollProgress }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainMenuItems = [
    { label: "Home", value: "home" },
    { label: "About Us", value: "about" },
    { label: "Services", value: "services" },
    { label: "Contact Us", value: "contact" },
  ];

  return (
    <nav 
      id="main-navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      {/* Scroll Progress line Indicator */}
      <div 
        className="h-1 transition-all duration-300" 
        style={{ 
          width: `${scrollProgress}%`, 
          backgroundColor: "#4C737E" 
        }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-0">
        <div 
          className="bg-white rounded-b-3xl shadow-[0_12px_40px_-15px_rgba(31,166,166,0.06)] border-x border-b border-slate-100 px-6 md:px-10 h-20 flex items-center justify-between transition-all duration-300"
          style={{
            backdropFilter: "blur(20px)",
            backgroundColor: "rgba(255, 255, 255, 0.98)"
          }}
        >
          {/* Brand logo customized with elegant serif vibe matching reference image */}
          <button 
            id="nav-logo"
            onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            {/* Symmetrical intersecting circular arcs forming an elegant flower */}
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" className="text-slate-800 shrink-0 transform group-hover:rotate-90 transition-transform duration-500">
              <path d="M20 4C20 13 13 20 4 20C13 20 20 27 20 36C20 27 27 20 36 20C27 20 20 13 20 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M20 10C20 15 15 20 10 20C15 20 20 25 20 30C20 25 25 20 30 20C25 20 20 15 20 10Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
            </svg>
            <span 
              className="text-[26px] font-serif font-light tracking-tight text-slate-800 lowercase block"
            >
              neermala
            </span>
          </button>

          {/* Desktop navigation items centered perfectly */}
          <div className="hidden md:flex items-center gap-8 font-sans">
            {mainMenuItems.map((item) => (
              <button
                id={`nav-item-${item.value}`}
                key={item.value}
                onClick={() => {
                  setActiveTab(item.value);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-sm font-medium transition-colors relative py-1 cursor-pointer flex items-center gap-1.5"
                style={{ 
                  color: activeTab === item.value ? "#4C737E" : "#4A5568" 
                }}
              >
                <span>{item.label}</span>
                {item.value === "services" && <ChevronDown className="w-3.5 h-3.5 text-slate-400 opacity-80" />}
                {activeTab === item.value && (
                  <div 
                    className="absolute bottom-[-4px] left-0 right-0 h-[2px] rounded-full"
                    style={{ backgroundColor: "#4C737E" }}
                  />
                )}
              </button>
            ))}


          </div>

          {/* Action Button cluster and Social icons matching reference layout */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-[#E6F5F5] hover:bg-[#D4EFEF] text-[#4C737E] flex items-center justify-center transition-all duration-300"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-[#E6F5F5] hover:bg-[#D4EFEF] text-[#4C737E] flex items-center justify-center transition-all duration-300"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-[#E6F5F5] hover:bg-[#D4EFEF] text-[#4C737E] flex items-center justify-center transition-all duration-300"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-[#E6F5F5] hover:bg-[#D4EFEF] text-[#4C737E] flex items-center justify-center transition-all duration-300"
                title="Youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>


          </div>

          {/* Mobile menu action controls */}
          <div className="md:hidden flex items-center gap-3">
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl transition-all"
              style={{ color: cmsData.colors.text }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer"
          className="md:hidden absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl border shadow-2xl p-6 transition-all duration-300 animate-slide-down"
          style={{ borderColor: `${cmsData.colors.secondary}30` }}
        >
          <div className="flex flex-col gap-4">
            {mainMenuItems.map((item) => (
              <button
                id={`mobile-nav-item-${item.value}`}
                key={item.value}
                onClick={() => {
                  setActiveTab(item.value);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-left py-2.5 px-3 rounded-lg font-medium text-base transition-colors cursor-pointer"
                style={{ 
                  backgroundColor: activeTab === item.value ? `${cmsData.colors.secondary}15` : "transparent",
                  color: activeTab === item.value ? "#4C737E" : cmsData.colors.text 
                }}
              >
                {item.label}
              </button>
            ))}
            <div className="h-[1px] bg-slate-100 my-2" />
            <button
              id="mobile-nav-book-button"
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl text-center text-white font-medium flex items-center justify-center gap-2 hover:brightness-105"
              style={{ backgroundColor: "#4C737E" }}
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
