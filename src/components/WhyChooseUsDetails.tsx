import React from "react";

export default function WhyChooseUsDetails() {
  // Ultra premium aesthetic self care bathroom skincare photo
  const bathLotionUrl = "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?q=80&w=1000";

  return (
    <section id="why-choose-us-details" className="py-24 sm:py-32 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image with Overlapping Experience Card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[500px] aspect-[4/4] overflow-hidden rounded-none shadow-sm">
              <img 
                src={bathLotionUrl} 
                alt="Woman in white bathrobe applying lotion by the bathtub" 
                className="w-full h-full object-cover rounded-none"
              />
              
              {/* Overlay Card on the bottom left corner: "15+ Years Experience" */}
              <div 
                id="experience-badge"
                className="absolute bottom-5 left-5 bg-white py-5 px-8 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-50/50 flex flex-col items-center justify-center text-center z-10"
              >
                <span className="text-4xl md:text-5xl font-serif text-[#3F6873] font-light leading-none mb-1 select-none">
                  15+
                </span>
                <span className="text-[10px] sm:text-xs tracking-wider text-slate-800 font-sans font-semibold uppercase whitespace-nowrap select-none">
                  Years Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copywriting with Circular Pastel List Items */}
          <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
            
            {/* Soft spaced blue caps header */}
            <span 
              className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4"
            >
              WHY CHOOSE US
            </span>
            
            {/* Main title from mockup */}
            <h2 className="text-3xl sm:text-[44px] font-serif font-light text-slate-800 leading-[1.14] tracking-normal mb-5 max-w-lg">
              Because it feels great in a glowing skin.
            </h2>
            
            {/* Paragraph body matching the text flow and line heights */}
            <p className="text-[#64748B] font-sans text-sm md:text-[15px] font-light leading-relaxed mb-10 max-w-[500px]">
              Experience diagnostic aesthetic treatments defined by high safety standards, state-of-the-art diagnostic technology, and continuous client-priority post-therapy support protocols.
            </p>

            {/* List of 3 items with circular pastel icons */}
            <div className="flex flex-col gap-8 w-full max-w-[520px]">
              
              {/* Item 1: Safe Treatments */}
              <div className="flex gap-5 items-start">
                {/* Round pastel-blue background container */}
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-[#3F6873]"
                  style={{ backgroundColor: "#E1ECEF" }}
                >
                  {/* Heart + Pulse diagnostic wave icon */}
                  <svg className="w-6 h-6 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    <path d="M3.22 12H9.5l1.5-3 2 6 1-3h3.78" strokeWidth="1.7"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-normal text-slate-800 text-[19px] md:text-[20px] mb-1">Safe Treatments</h4>
                  <p className="text-sm text-[#64748B] font-light leading-relaxed">
                    FDA-vetted treatment procedures and sanitized clinical conditions to protect your safety and wellness.
                  </p>
                </div>
              </div>

              {/* Item 2: Advanced Equipment & Facilities */}
              <div className="flex gap-5 items-start">
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-[#3F6873]"
                  style={{ backgroundColor: "#E1ECEF" }}
                >
                  {/* Clean Diagnostic Stethoscope Icon */}
                  <svg className="w-6 h-6 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.25-2.5 3-2.5 4.5" />
                    <path d="M12 2v8a4 4 0 0 0 8 0V2" />
                    <path d="M12 5h8" />
                    <path d="M12 11c0 3.3-2.7 6-6 6a6 6 0 0 1-4-1.5v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2" />
                    <circle cx="20" cy="18" r="2" />
                    <path d="M20 20v2" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-normal text-slate-800 text-[19px] md:text-[20px] mb-1">Advanced Equipment & Facilities</h4>
                  <p className="text-sm text-[#64748B] font-light leading-relaxed">
                    Equipped with state-of-the-art diagnostic lasers and micro-infusion systems inside sterile, luxurious spa surroundings.
                  </p>
                </div>
              </div>

              {/* Item 3: 24/7 Premium Support */}
              <div className="flex gap-5 items-start">
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-[#3F6873]"
                  style={{ backgroundColor: "#E1ECEF" }}
                >
                  {/* Conversation Bubble with Question Mark */}
                  <svg className="w-6 h-6 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif font-normal text-slate-800 text-[19px] md:text-[20px] mb-1">24/7 Premium Support</h4>
                  <p className="text-sm text-[#64748B] font-light leading-relaxed">
                    Enjoy round-the-clock direct communication lines for immediate support with any post-therapy skincare inquiries.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
