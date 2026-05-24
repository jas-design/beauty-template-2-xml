import React, { useState } from "react";
import { ZoomIn, ArrowRight, Eye, RefreshCw } from "lucide-react";
import { CMSData } from "../types";

interface GalleryProps {
  cmsData: CMSData;
}

export default function Gallery({ cmsData }: GalleryProps) {
  // Before and After slide position state (from 0 to 100 percent)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeTab, setActiveTab] = useState<"transformations" | "clinic">("transformations");

  const beforeAfterCases = [
    {
      title: "Acne Dermal Rebalance Therapy",
      period: "6-Week Treatment Course",
      before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop", // Simulated skin texture representation
      after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
      desc: "Reduction in hyperpigmentation and inflammation utilizing salicylic peels and probiotic LED sessions."
    },
    {
      title: "Botanical Skin Rejuvenation",
      period: "2 Sessions Hydro-infusion",
      before: "https://images.unsplash.com/photo-1512290902248-076e791e30d4?q=80&w=400&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop",
      desc: "Instant biological radiance, pore reduction, and moisture restoration through dermal vortex infusion."
    }
  ];

  const clinicalSpaces = [
    {
      title: "VIP Rejuvenation Lounge",
      image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=600&auto=format&fit=crop",
      tag: "Sanctuary"
    },
    {
      title: "Advanced Laser Treatment Suite",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
      tag: "Precision"
    },
    {
      title: "Botanical Apothecary Corner",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop",
      tag: "Nature"
    }
  ];

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const position = ((clientX - container.left) / container.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <span 
          className="text-xs font-bold uppercase tracking-[0.2em] mb-3 block"
          style={{ color: cmsData.colors.primary }}
        >
          Visual Portfolio
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-light text-slate-900 mb-6 tracking-tight">
          Before & After Gallery
        </h2>
        <p className="text-slate-500 font-light max-w-xl mx-auto mb-16 text-sm sm:text-base">
          Observe the tangible results of our clinical micro-treatments. Verified, unretouched skin histories showcasing honest radiance.
        </p>

        {/* Gallery Tab Navigator */}
        <div className="flex justify-center items-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab("transformations")}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
              activeTab === "transformations" 
                ? "bg-slate-900 text-white border-transparent shadow" 
                : "bg-white text-slate-600 border-slate-100 hover:border-slate-300"
            }`}
          >
            Skin Transformations
          </button>
          <button
            onClick={() => setActiveTab("clinic")}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
              activeTab === "clinic" 
                ? "bg-slate-900 text-white border-transparent shadow" 
                : "bg-white text-slate-600 border-slate-100 hover:border-slate-300"
            }`}
          >
            The Clinic & Sanctuary
          </button>
        </div>

        {activeTab === "transformations" ? (
          /* Interactive comparison slider grid */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-left items-stretch">
            {beforeAfterCases.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 rounded-[2.5rem] p-6 border border-slate-100 flex flex-col items-start"
              >
                {/* Compare slider frame */}
                <div 
                  className="relative w-full h-80 rounded-[1.8rem] overflow-hidden cursor-ew-resize select-none border-4 border-white shadow-md mb-6"
                  onMouseMove={handleSliderMove}
                  onTouchMove={handleSliderMove}
                >
                  {/* Before state background */}
                  <img src={item.before} alt="Before Treatment" className="absolute inset-0 w-full h-full object-cover" />
                  
                  {/* Floating labels */}
                  <div className="absolute bottom-4 left-4 bg-slate-950/70 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-md z-20">
                    BEFORE
                  </div>
                  <div className="absolute bottom-4 right-4 bg-teal-600/90 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-md z-20">
                    AFTER
                  </div>

                  {/* After state split view overlay */}
                  <div 
                    className="absolute inset-y-0 right-0 overflow-hidden"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <img 
                      src={item.after} 
                      alt="After Treatment" 
                      className="absolute inset-y-0 w-full h-full object-cover max-w-none"
                      style={{ 
                        width: "100%",
                        height: "100%",
                        left: `-${sliderPosition}%` 
                      }} 
                    />
                  </div>

                  {/* Split dividing line indicator */}
                  <div 
                    className="absolute inset-y-0 w-1 bg-white/90 shadow-2xl flex items-center justify-center cursor-ew-resize z-20"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white shadow-lg border border-slate-200 flex items-center justify-center">
                      <RefreshCw className="w-3.5 h-3.5 text-teal-600 animate-spin-slow" />
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1.5 block">
                  {item.period}
                </span>
                <h4 className="text-xl font-serif font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-xs text-slate-500 font-light leading-relaxed mb-4">{item.desc}</p>
                <p className="text-[10px] text-slate-400 font-light italic">
                  * Live drag/hover left & right on the photo frame above to compare textures.
                </p>
              </div>
            ))}
          </div>
        ) : (
          /* Sanctuary photographic display */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinicalSpaces.map((item, idx) => (
              <div 
                key={idx} 
                className="group relative h-96 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent z-10" />
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700" 
                />
                
                {/* Overlay details */}
                <div className="absolute bottom-6 left-6 right-6 text-left z-20">
                  <span className="text-[9px] font-bold tracking-widest text-teal-300 uppercase block mb-1">
                    {item.tag} • Wellness Space
                  </span>
                  <h4 className="text-lg font-serif font-bold text-white leading-tight">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Instagram Feed mock layout visually representing social grid */}
        <div className="mt-24 border-t border-slate-100 pt-20">
          <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-bold mb-4">
            Follow our Social Diary
          </p>
          <h3 className="text-xl font-serif text-slate-800 font-light mb-12">
            Instagram Feed • <span style={{ color: cmsData.colors.primary }} className="font-semibold">@neermalaesthetics</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1522337094846-8a811135226c?q=80&w=200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=200&auto=format&fit=crop",
            ].map((url, i) => (
              <a 
                key={i} 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="group relative aspect-square rounded-2xl overflow-hidden block shadow-sm border border-slate-100"
              >
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-white text-xs font-bold tracking-wider">VIEW POST</span>
                </div>
                <img src={url} alt="Instagram grid" className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
