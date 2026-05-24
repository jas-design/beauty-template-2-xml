import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { CMSData } from "../types";

interface WhyChooseUsProps {
  cmsData: CMSData;
  onOpenBooking: () => void;
}

export default function WhyChooseUs({ cmsData, onOpenBooking }: WhyChooseUsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Background image representing relaxing skincare and scalp facial therapy
  const bgImageUrl = "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1800";

  // Prevent scroll when modal is open to ensure pristine usability
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <section 
      id="why-choose-us" 
      className="relative w-full h-[540px] md:h-[620px] flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImageUrl})`
      }}
    >
      {/* Premium Multi-Layer Muted Slate-Teal Overlay (pixel-perfect color match) */}
      <div className="absolute inset-0 bg-slate-950/20 z-0" />
      <div 
        className="absolute inset-0 z-10 opacity-75 md:opacity-80" 
        style={{
          backgroundColor: "#3A555E", // Muted clinical slate-teal
          mixBlendMode: "multiply"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2D454E]/20 to-[#2D454E]/40 z-10" />

      {/* Center Layout for text and button */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        
        {/* Large Elegant Serif Title */}
        <h2 className="text-white font-serif font-light text-3xl sm:text-[44px] md:text-[50px] leading-[1.12] tracking-normal mb-6 max-w-2xl">
          Beauty is like being comfortable<br />
          in your skin.
        </h2>

        {/* Small Elegant Subtitle */}
        <p className="text-white/85 font-sans text-xs md:text-sm font-light leading-relaxed max-w-[620px] mb-12 tracking-wide">
          Every treatment is customized, combining organic raw compounds with advanced dermatological diagnostics so you can experience continuous, radiant skin confidence.
        </p>

        {/* Play Button matching exact visual parameters */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="relative w-[84px] h-[84px] rounded-full bg-white flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          aria-label="Play video presentation"
        >
          {/* Subtle slow pulse waves to draw premium focal interest */}
          <div className="absolute inset-[-4px] rounded-full border border-white/20 animate-ping opacity-60" />
          <div className="absolute inset-[-12px] rounded-full border border-white/10 animate-pulse opacity-40" />

          {/* Centered teal solid play triangle */}
          <svg 
            className="w-7 h-7 text-[#3A555E] fill-current translate-x-[2px] transition-transform duration-300 group-hover:scale-110" 
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

      </div>

      {/* Video Overlay Modal (Aesthetic implementation) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10 transition-all duration-300 animate-in fade-in">
          
          {/* Click outside to close */}
          <div className="absolute inset-0 cursor-default" onClick={() => setIsModalOpen(false)} />

          {/* Modal Container */}
          <div className="relative w-full max-w-5xl aspect-[16/9] bg-black rounded-2xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 animate-in fade-in zoom-in-95 duration-300 z-10">
            
            {/* Close Button on the upper-right corner above the video content */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 bg-slate-900/80 hover:bg-black text-white hover:text-slate-300 transition-all p-2 rounded-full cursor-pointer z-20 border border-white/10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Dummy Video: Relaxing high quality aesthetic facial massage & spa treatment footage */}
            <video 
              src="https://assets.mixkit.co/videos/preview/mixkit-woman-enjoying-a-facial-massage-at-the-spa-41864-large.mp4" 
              controls 
              autoPlay 
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      )}
    </section>
  );
}
