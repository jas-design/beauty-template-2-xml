import React from "react";

interface ServiceCard {
  title: string;
  frontText: string;
  backText: string;
  duration?: string;
  price?: string;
  icon: React.ReactNode;
}

interface WhatWeOfferProps {
  onSelectServiceToBook?: (serviceTitle: string) => void;
}

export default function WhatWeOffer({ onSelectServiceToBook }: WhatWeOfferProps) {
  const services: ServiceCard[] = [
    {
      title: "Face Treatment",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "Deep epidermal cellular renewal. Restores hydration, reverses fatigue, and targets fine lines with custom active botanicals.",
      duration: "60 Mins",
      price: "$120",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Head Shape */}
          <path d="M50,25 C34,25 32,40 32,54 C32,68 40,80 50,82 C60,80 68,68 68,54 C68,40 66,25 50,25 Z" />
          {/* Facial features - extremely minimalist */}
          <path d="M43,51 C45,51.5 45,52.5 43,53" /> {/* Left Eye */}
          <path d="M57,51 C55,51.5 55,52.5 57,53" /> {/* Right Eye */}
          <path d="M50,54 L50,60 L48,61" /> {/* Nose */}
          <path d="M44,68 C47,70 53,70 56,68" /> {/* Mouth */}
          <path d="M32,54 C28,54 28,58 32,58" /> {/* Left Ear */}
          <path d="M68,54 C72,54 72,58 68,58" /> {/* Right Ear */}
          {/* Neck */}
          <path d="M44,81 L44,88 M56,81 L56,88" />
          {/* Dotted cosmetic surgery guides */}
          <path d="M38,32 A 1 1 0 0 1 38,36" strokeDasharray="2 2" />
          <path d="M62,32 A 1 1 0 0 1 62,36" strokeDasharray="2 2" />
          <path d="M38,42 L42,42" strokeDasharray="2 2" />
          <path d="M58,42 L62,42" strokeDasharray="2 2" />
          <path d="M50,30 L50,40" strokeDasharray="1.5 1.5" />
          <circle cx="36" cy="62" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="64" cy="62" r="1.5" fill="currentColor" stroke="none" />
          <path d="M42,61 L45,59" strokeDasharray="2 2" />
          <path d="M58,61 L55,59" strokeDasharray="2 2" />
        </svg>
      )
    },
    {
      title: "Filler & Botox",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "Youthful contouring and wrinkle smoothing. Fine needle micro-sculpting for natural symmetry and immediate volume enhancement.",
      duration: "45 Mins",
      price: "$280",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Head Shape */}
          <path d="M50,25 C34,25 32,40 32,54 C32,68 40,80 50,82 C60,80 68,68 68,54 C68,40 66,25 50,25 Z" />
          {/* Face details */}
          <path d="M43,51 C45,51.5 45,52.5 43,53" />
          <path d="M57,51 C55,51.5 55,52.5 57,53" />
          <path d="M50,54 L50,60" />
          <path d="M45,68 C48,69 52,69 55,68" />
          {/* Syringe targeting */}
          <path d="M18,65 L36,54" strokeWidth="1.5" />
          <path d="M14,68 L18,65" strokeWidth="2.5" />
          <path d="M36,54 L42,50" /> {/* Needle tip */}
          {/* Botox target points */}
          <path d="M45,35 A 1 1 0 0 1 45,39" strokeDasharray="1.5 1.5" />
          <path d="M55,35 A 1 1 0 0 1 55,39" strokeDasharray="1.5 1.5" />
          <path d="M50,44 A 1 1 0 0 1 50,47" strokeDasharray="1.5 1.5" />
          <circle cx="43" cy="50" r="1.5" fill="#3F6873" stroke="none" />
          <circle cx="57" cy="50" r="1.5" fill="#3F6873" stroke="none" />
          <circle cx="50" cy="38" r="1.5" fill="#3F6873" stroke="none" />
        </svg>
      )
    },
    {
      title: "Plastic Surgery",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "In-depth structural aesthetic harmony. Fully certified advanced procedures to design customized contouring and definition.",
      duration: "Consultation",
      price: "Free",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Head with surgical headband/marks */}
          <path d="M50,25 C34,25 32,40 32,54 C32,68 40,80 50,82 C60,80 68,68 68,54 C68,40 66,25 50,25 Z" />
          <path d="M33,35 C40,32 60,32 67,35 H33" strokeDasharray="2 2" />
          <path d="M43,51 C45,51.5 45,52.5 43,53" />
          <path d="M57,51 C55,51.5 55,52.5 57,53" />
          <path d="M50,54 L50,60" />
          <path d="M45,68 C48,69 52,69 55,68" />
          {/* Scalpel tool line */}
          <path d="M72,24 L82,14" strokeWidth="1.5" />
          <path d="M72,24 L66,30" /> {/* Scalpel blade */}
          {/* Surgical contour arrows */}
          <path d="M38,44 L38,48 L35,46" />
          <path d="M62,44 L62,48 L65,46" />
          <path d="M50,68 L50,74" strokeDasharray="1.5 1.5" />
          <path d="M45,76 L55,76" strokeDasharray="1.5 1.5" />
        </svg>
      )
    },
    {
      title: "Body Treatment",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "Non-invasive thermal body contouring. Tightens skin matrix, drains lymphatic systems, and remodels localized stubborn tissues.",
      duration: "90 Mins",
      price: "$195",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Torso outline */}
          <path d="M35,20 C38,30 36,45 32,55 C29,62 26,70 30,78 C32,82 35,84 38,84 M65,20 C62,30 64,45 68,55 C71,62 74,70 70,78 C68,82 65,84 62,84" />
          {/* Waist measurements / laser paths */}
          <path d="M32,55 C42,50 58,50 68,55" strokeWidth="1.2" />
          <path d="M33,62 C43,58 57,58 67,62" />
          <path d="M32,55 L35,59 L38,55" strokeWidth="1" />
          <path d="M68,55 L65,59 L62,55" strokeWidth="1" />
          {/* Dotted surgery lines */}
          <path d="M44,35 C48,45 52,45 56,35" strokeDasharray="2 2" />
          <path d="M40,70 C46,74 54,74 60,70" strokeDasharray="2 2" />
          {/* Center Navel */}
          <circle cx="50" cy="65" r="1.5" fill="#3F6873" stroke="none" />
        </svg>
      )
    },
    {
      title: "Breast Implant",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "Premium anatomical augmentation. Safe internal placement designed to match physical symmetry, desired volume, and natural bounce.",
      duration: "Consultation",
      price: "Free",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Neckline/décolleté & breasts outline */}
          <path d="M50,22 L50,38 M25,30 C30,35 40,42 45,45 M75,30 C70,35 60,42 55,45" />
          <path d="M22,78 C25,58 45,56 50,75 C55,56 75,58 78,78" />
          {/* Symmetry lines */}
          <path d="M36,60 C38,56 42,56 44,60" strokeDasharray="2 2" />
          <path d="M64,60 C62,56 58,56 56,60" strokeDasharray="2 2" />
          <circle cx="36" cy="68" r="1.5" fill="#3F6873" stroke="none" />
          <circle cx="64" cy="68" r="1.5" fill="#3F6873" stroke="none" />
          <path d="M50,45 L50,68" strokeDasharray="2 2" />
        </svg>
      )
    },
    {
      title: "Lip Augmentation",
      frontText: "Suspendisse mollis faucibus dictum nam consequat leo primis vulputate ipsum egestas dolor",
      backText: "Dermal filler treatment to restore border definition, eliminate fine lines, and enhance plumpness with rich hydration.",
      duration: "40 Mins",
      price: "$220",
      icon: (
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Lips Outline */}
          <path d="M24,56 C32,51 44,42 50,46 C56,42 68,51 76,56 C68,64 56,65 50,65 C44,65 32,64 24,56 Z" />
          <path d="M24,56 C35,57 45,58 50,58 C55,58 65,57 76,56" />
          {/* Injection syringe */}
          <path d="M78,28 L68,44" strokeWidth="1.5" />
          <path d="M68,44 L60,50" /> {/* Needle tip to upper lip */}
          {/* Target guidelines */}
          <path d="M42,50 L42,53" strokeDasharray="1.5 1.5" />
          <path d="M58,50 L58,53" strokeDasharray="1.5 1.5" />
          <circle cx="50" cy="52" r="1" fill="#3F6873" stroke="none" />
        </svg>
      )
    }
  ];

  return (
    <section id="what-we-offer" className="py-24 sm:py-32 bg-[#FAFDFD] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-16 sm:mb-20">
          <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 text-center">
            WHAT WE OFFER
          </span>
          <h2 className="text-3xl sm:text-[44px] md:text-[48px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight max-w-3xl text-center">
            Smile with the reflection of the<br className="hidden sm:inline" /> glow.
          </h2>
        </div>

        {/* 3x2 Grid of 3D Flip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="perspective-1000 group w-full h-[360px] cursor-pointer"
            >
              {/* Inner card with relative positioning. Transitions to rotate on hover */}
              <div 
                className="relative w-full h-full transform-style-3d transition-transform duration-700 ease-out group-hover:rotate-y-180"
              >
                
                {/* 1. FRONT CARD FACE (Minty/Light Greenish BG as in Mockup) */}
                <div 
                  className="absolute inset-0 bg-[#F5FAFA] border border-slate-100 rounded-3xl flex flex-col items-center justify-center p-8 text-center backface-hidden shadow-[0_4px_12px_rgba(63,104,115,0.01)] hover:shadow-[0_12px_24px_rgba(63,104,115,0.03)] transition-all duration-300"
                >
                  {/* Big schematic line-art icon */}
                  <div className="mb-6 shrink-0 transition-transform duration-500 group-hover:scale-105">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-serif font-normal text-slate-800 text-[22px] mb-4">
                    {service.title}
                  </h3>

                  {/* Body Text */}
                  <p className="text-[#64748B] font-sans text-xs sm:text-[13px] font-light leading-relaxed max-w-[240px]">
                    {service.frontText}
                  </p>
                </div>

                {/* 2. BACK CARD FACE (Solid Luxury Slate-Teal as seen in video-section) */}
                <div 
                  className="absolute inset-0 bg-[#3F6873] text-white rounded-3xl flex flex-col items-center justify-center p-8 text-center rotate-y-180 backface-hidden shadow-[0_20px_50px_-10px_rgba(63,104,115,0.25)]"
                >
                  <span className="text-[10px] tracking-widest text-[#E1ECEF] font-sans font-semibold uppercase mb-2">
                    TREATMENT DETAILS
                  </span>

                  <h3 className="font-serif font-light text-[24px] text-white mb-4">
                    {service.title}
                  </h3>

                  <p className="text-white/85 font-sans text-[13px] font-light leading-relaxed mb-6 max-w-[240px]">
                    {service.backText}
                  </p>

                  {/* Nice small price tag & booking signifier */}
                  {service.duration && (
                    <div className="flex items-center gap-3 border-t border-white/10 pt-4 w-full justify-center">
                      <span className="text-xs font-mono text-[#E1ECEF]">{service.duration}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span className="text-xs font-mono font-medium text-white">{service.price}</span>
                    </div>
                  )}

                  {onSelectServiceToBook ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectServiceToBook(service.title);
                      }}
                      className="text-[10px] tracking-wider text-teal-800 bg-white hover:bg-[#E1ECEF] px-4 py-2 font-sans font-semibold uppercase mt-4 transition-all duration-300 rounded-none cursor-pointer border-0 active:scale-95"
                    >
                      Book Treatment
                    </button>
                  ) : (
                    <span className="text-[10px] tracking-wider text-white/50 font-sans font-semibold uppercase mt-4 block">
                      Book Treatment
                    </span>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
