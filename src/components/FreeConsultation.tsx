import React from "react";

interface FreeConsultationProps {
  onOpenBooking: () => void;
}

export default function FreeConsultation({ onOpenBooking }: FreeConsultationProps) {
  // Beautiful aesthetic image representing facial skincare care / consultation
  const bgImageUrl = "https://images.unsplash.com/photo-1522337360788-8b13edd793be?q=80&w=1800";

  return (
    <section 
      id="free-consultation"
      className="relative w-full h-[480px] sm:h-[520px] flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImageUrl})`
      }}
    >
      {/* Premium Multi-Layer Slate-Blue Clinical Muted Overlay matching exact color schema */}
      <div className="absolute inset-0 bg-slate-950/20 z-0" />
      <div 
        className="absolute inset-0 z-10 opacity-70 sm:opacity-75" 
        style={{
          backgroundColor: "#3A555E", // Same luxurious slate clinical blue-teal
          mixBlendMode: "multiply"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#203137]/40 via-transparent to-[#203137]/30 z-10" />

      {/* Spaced aesthetic centered text & action button */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        
        {/* Large Elegant Serif Title */}
        <h2 className="text-white font-serif font-light text-3xl sm:text-[44px] md:text-[50px] leading-[1.12] tracking-normal mb-6 max-w-2xl">
          Get Free Consultation With Our<br />
          Experts
        </h2>

        {/* Small Elegant Subtitle */}
        <p className="text-white/85 font-sans text-xs md:text-sm font-light leading-relaxed max-w-[620px] mb-8 tracking-wide">
          Not sure which treatment model is best? Connect with our clinic specialists today to build a tailored plan for your personal aesthetic requirements.
        </p>

        {/* Solid elegant CTA button in slate/teal */}
        <button
          onClick={onOpenBooking}
          className="bg-[#4C6D75] hover:bg-[#3d5960] text-white font-sans text-sm tracking-wider font-semibold py-4 px-10 rounded-none shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none"
        >
          Consult Now!
        </button>

      </div>
    </section>
  );
}
