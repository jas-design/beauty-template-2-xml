import React, { useState } from "react";
import { Check } from "lucide-react";
import { CMSData } from "../types";

interface NeedMoreHelpProps {
  cmsData: CMSData;
  onOpenChat: () => void;
  onOpenBooking: () => void;
}

export default function NeedMoreHelp({ cmsData, onOpenChat, onOpenBooking }: NeedMoreHelpProps) {
  const [showStatus, setShowStatus] = useState<string | null>(null);

  const displayStatusMsg = (msg: string) => {
    setShowStatus(msg);
    setTimeout(() => {
      setShowStatus(null);
    }, 4000);
  };

  const supportCardData = [
    {
      title: "Customer Support",
      description: "Connect directly with our support team for instant assistance regarding slot availability and customized clinical paths.",
      buttonText: "Chat us",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[72px] h-[72px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Laptop keyboard and base */}
          <path d="M14,46 L50,46 M10,50 L54,50 M10,50 C10,50 11,46 14,46" />
          {/* User head and shoulders with headset */}
          <circle cx="32" cy="27" r="7" />
          <path d="M23,41 C23,36.5 26,35.5 32,35.5 C38,35.5 41,36.5 41,41" />
          {/* Headset wire and mic */}
          <path d="M24,27 C24,21.5 27,19 32,19 C37,19 40,21.5 40,27" />
          <circle cx="24" cy="27" r="1.5" fill="currentColor" stroke="none" />
          {/* Headset microphone */}
          <path d="M24,27 C24,31.5 27,33 29,33" />
          {/* Accent chat bubble */}
          <path d="M38,13 H46 A1,1 0 0,1 47,14 V20 A1,1 0 0,1 46,21 H42 L39,24 L39,21 H38 A1,1 0 0,1 37,20 V14 A1,1 0 0,1 38,13 Z" />
          {/* Minimal coordinate feedback dots */}
          <circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" />
          <circle cx="48" cy="32" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
      action: onOpenChat
    },
    {
      title: "Ticket Support",
      description: "Submit photographic dermal details or clinical reports privately to our board-certified dermatologists.",
      buttonText: "Send Ticket",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[72px] h-[72px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Beautiful aesthetic paper airplane design */}
          <path d="M54,12 L12,30 L26,38 L54,12 Z" />
          <path d="M54,12 L36,48 L26,38 L54,12 Z" />
          <path d="M26,38 L26,50 L34,42" />
        </svg>
      ),
      action: () => displayStatusMsg("Secure diagnostic clinical ticket launched. A specialist will consult you shortly.")
    },
    {
      title: "Contact us",
      description: "Call our beautiful front-desk directly to handle VIP appointments or custom treatment questions.",
      buttonText: "Call us",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[72px] h-[72px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Back background chat dot outline */}
          <path d="M16,36 H12 C10,36 9,35 9,33 V21 C9,19 10,18 12,18 H28 C30,18 31,19 31,21 V24" strokeDasharray="2 2" opacity="0.6" />
          {/* Main conversation bubble */}
          <path d="M22,26 H46 C48.5,26 50,27.5 50,30 V42 C50,44.5 48.5,46 46,46 H36 L28,52 V46 H22 C19.5,46 18,44.5 18,42 V30 C18,27.5 19.5,26 22,26 Z" />
          {/* Question bubble indicator */}
          <path d="M34,32 C34,31 35,30 36.5,30 C38,30 39,31 39,32 C39,33.5 37.5,34 36.5,35.5 V37" strokeWidth="1.2" />
          <circle cx="36.5" cy="40" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
      action: () => displayStatusMsg(` receptionist line opened. Direct Sanctuary Hotline: ${cmsData.contact.phone}`)
    }
  ];

  // High-end medical practitioner consulting workspace image
  const consultationBg = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600";

  return (
    <section id="need-more-help" className="relative bg-white w-full z-10 overflow-hidden">
      
      {/* Top Banner with desaturated desaturated teal hospital consultation image */}
      <div 
        className="relative w-full pt-28 pb-44 px-6 text-center bg-cover bg-center"
        style={{
          backgroundImage: `url(${consultationBg})`
        }}
      >
        {/* Layered brand tints to achieve perfect pixel-match to screenshot */}
        <div className="absolute inset-0 bg-slate-900/25 z-0" />
        <div 
          className="absolute inset-0 z-10 opacity-[0.78]" 
          style={{
            backgroundColor: "#3A555E", // Brand luxurious slate clinical teal
            mixBlendMode: "multiply"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#203137]/35 via-transparent to-transparent z-10" />

        {/* Header Text block */}
        <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-white font-serif font-light text-3xl sm:text-[44px] md:text-[50px] leading-[1.12] tracking-normal mb-6">
            Need More Help?
          </h2>
          
          <p className="text-white/85 font-sans text-xs sm:text-sm font-light leading-relaxed max-w-2xl text-center tracking-wide">
            Not sure which beauty or clinical skin treatment is best? Connect with our clinic specialists today to build a tailored plan for your aesthetic requirements.
          </p>
        </div>
      </div>

      {/* Floating white support cards layered half-and-half over the banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 -mt-24 pb-20 relative z-30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {supportCardData.map((card, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-8 pt-12 pb-10 shadow-[0_15px_50px_rgba(63,104,115,0.06)] hover:shadow-[0_25px_65px_rgba(63,104,115,0.12)] hover:-translate-y-1 transition-all duration-300 border border-slate-100/60 flex flex-col justify-between items-center text-center h-full group"
            >
              {/* Card Main Segment */}
              <div className="flex flex-col items-center w-full">
                {/* Custom SVG logo container */}
                <div className="mb-6 transform group-hover:scale-105 transition-transform duration-300 select-none">
                  {card.icon}
                </div>

                {/* Card Title styled with brand serif Prata */}
                <h3 className="text-xl sm:text-[22px] font-serif font-normal text-slate-800 mb-4 tracking-wide">
                  {card.title}
                </h3>

                {/* Card Description styled with Inter */}
                <p className="text-xs sm:text-[13px] text-[#64748B] font-sans font-light leading-relaxed max-w-[240px] mb-8">
                  {card.description}
                </p>
              </div>

              {/* Action styled solid button matching color theme perfectly */}
              <button
                onClick={card.action}
                className="bg-[#4D6D75] hover:bg-[#3D575E] text-white font-sans text-xs font-semibold uppercase tracking-wider py-3.5 px-9 rounded-none shadow-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer inline-block w-fit select-none"
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Persistent slide-up toast handler */}
      {showStatus && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B3238] text-white rounded-2xl p-5 shadow-2xl flex items-center gap-3 border border-white/10 animate-fade-in text-left max-w-md">
          <div className="w-8 h-8 rounded-full bg-[#3F6873]/20 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-[#A8D3DA]" />
          </div>
          <p className="text-xs font-sans font-light leading-relaxed text-[#ECF7F9]">{showStatus}</p>
        </div>
      )}

    </section>
  );
}
