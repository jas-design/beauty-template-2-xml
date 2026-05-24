import React from "react";
import { CMSData } from "../types";

interface HowItWorksProps {
  cmsData: CMSData;
  onOpenConsultation: () => void;
  onOpenPricing: () => void;
  onOpenServices: () => void;
}

export default function HowItWorks({ cmsData, onOpenConsultation, onOpenPricing, onOpenServices }: HowItWorksProps) {
  const steps = [
    {
      step: "STEP 1",
      title: "Consultations",
      description: "Imperdiet class parturient nascetur dapibus facilisis iaculis eleifend in suspendisse lacus efficitur",
      buttonText: "Chat Now",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[68px] h-[68px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="16" width="36" height="26" rx="3" />
          <line x1="22" y1="23" x2="32" y2="23" />
          <line x1="22" y1="29" x2="42" y2="29" strokeWidth="2" />
          <line x1="22" y1="35" x2="36" y2="35" />
          <path d="M42,42 L42,48 L48,48 L52,52 L52,48 C55,48 56,46 56,44 L56,41" />
        </svg>
      ),
      action: onOpenConsultation,
    },
    {
      step: "STEP 2",
      title: "Choose Package",
      description: "Imperdiet class parturient nascetur dapibus facilisis iaculis eleifend in suspendisse lacus efficitur",
      buttonText: "Choose Package",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[68px] h-[68px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24,14 H46 A2,2 0 0,1 48,16 V44 A2,2 0 0,1 46,46 H24" />
          <rect x="16" y="20" width="24" height="30" rx="2" />
          <line x1="20" y1="28" x2="28" y2="28" />
          <line x1="20" y1="36" x2="28" y2="36" />
          <path d="M33,26 C33,25 35,24 36,25 C37,26 36,28 34,28 C32,28 32,30 34,31 C35,32 37,31 37,30 M35,24 V32" strokeWidth="1.2" />
          <path d="M33,34 C33,33 35,32 36,33 C37,34 36,36 34,36 C32,36 32,38 34,39 C35,40 37,39 37,38 M35,32 V40" strokeWidth="1.2" />
        </svg>
      ),
      action: onOpenPricing,
    },
    {
      step: "STEP 3",
      title: "Get Service",
      description: "Imperdiet class parturient nascetur dapibus facilisis iaculis eleifend in suspendisse lacus efficitur",
      buttonText: "Learn More",
      icon: (
        <svg viewBox="0 0 64 64" className="w-[68px] h-[68px] text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32,12 C40,12 48,15 48,15 V33 C48,44 32,52 32,52 C32,52 16,44 16,33 V15 C16,15 24,12 32,12 Z" />
          <line x1="32" y1="26" x2="32" y2="38" />
          <line x1="26" y1="32" x2="38" y2="32" />
        </svg>
      ),
      action: onOpenServices,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-[#FAFDFD] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Spaced aesthetic centered header */}
        <div className="text-center flex flex-col items-center mb-20">
          <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 text-center block">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-[44px] md:text-[48px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight max-w-3xl text-center">
            Treat your skin with the best<br className="hidden sm:inline" /> treatment.
          </h2>
        </div>

        {/* 3 Step Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto items-stretch mt-8">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl border border-slate-100 p-8 pt-14 pb-10 shadow-[0_8px_30px_rgba(63,104,115,0.02)] hover:shadow-[0_20px_50px_rgba(63,104,115,0.06)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col justify-between items-center text-center group h-full"
            >
              {/* Step indicator tag overlapping the top-left border perfectly */}
              <div 
                className="absolute top-0 left-8 -translate-y-1/2 font-sans text-[11px] font-semibold tracking-wider text-[#3F6873] py-2 px-5 bg-[#E1ECEF] rounded-md shadow-sm border border-white/80 select-none"
              >
                {step.step}
              </div>

              {/* Centered content block */}
              <div className="flex flex-col items-center w-full mb-8">
                {/* SVG Icon container */}
                <div className="mb-6 transform group-hover:scale-105 transition-transform duration-300">
                  {step.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-[22px] font-serif text-slate-800 mb-4 font-normal">
                  {step.title}
                </h3>

                {/* Card Description */}
                <p className="text-xs sm:text-[13px] text-[#64748B] font-sans font-light leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </div>

              {/* Action Button styled as premium flat button */}
              <button
                onClick={step.action}
                className="bg-[#4D6D75] hover:bg-[#3D575E] text-white font-sans text-xs font-semibold tracking-wider text-center py-3 px-8 rounded-none transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer shadow-sm w-fit"
              >
                {step.buttonText}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
