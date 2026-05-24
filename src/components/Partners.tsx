import React from "react";

export default function Partners() {
  return (
    <section id="partners" className="pb-24 pt-4 sm:pb-32 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto border-t border-slate-100/60 pt-12">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-12 gap-y-8 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            
            {/* Logo 1: logoipsum with block and dual circles */}
            <div className="flex items-center gap-2 select-none h-6">
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 bg-slate-500 rounded-sm" />
                <div className="w-3.5 h-3.5 bg-slate-500 rounded-full" />
                <div className="w-3.5 h-3.5 bg-slate-500 rounded-full" />
              </div>
              <span className="font-sans font-bold text-slate-600 text-sm tracking-tight lowercase">logoipsum</span>
              <div className="w-1 h-1 bg-slate-400 rounded-full mb-1 ml-[-2px]" />
            </div>

            {/* Logo 2: LOGOIPSUM with minimalist leaf branch */}
            <div className="flex items-center gap-2 select-none h-6">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-slate-500">
                <path d="M12 2v20M12 2C8 6 4 10 4 15a8 8 0 0 0 8 7" strokeLinecap="round" />
                <path d="M12 5c2-1 4-2 6-2M12 10c3-1 5-1 6 1M12 15c2 0 4 1 5 3" strokeLinecap="round" />
              </svg>
              <span className="font-sans font-semibold text-slate-600 text-xs tracking-widest uppercase">logoipsum</span>
            </div>

            {/* Logo 3: LOGO monogram */}
            <div className="flex items-center gap-1.5 select-none h-6">
              <div className="flex items-center border-[2.5px] border-slate-500 px-1 py-0.5 rounded-sm text-[8px] font-extrabold text-slate-600 font-sans tracking-tight mr-0.5 leading-none">
                L⊞O
              </div>
              <span className="font-sans font-black text-slate-600 text-[20px] tracking-tighter uppercase leading-none">logo</span>
            </div>

            {/* Logo 4: logoipsum with key hook visual */}
            <div className="flex items-center gap-1 select-none h-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-slate-500">
                <circle cx="8" cy="12" r="5" />
                <path d="M13 12h6M16 12l3-3M16 12l3 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-sans font-medium text-slate-600 text-sm tracking-tight">logoipsum</span>
            </div>

            {/* Logo 5: LOGOIPSUM equalizer column bar */}
            <div className="flex items-center gap-2 select-none h-6">
              <div className="flex items-end gap-[2px] h-3.5 mb-0.5">
                <div className="w-[2px] h-[6px] bg-slate-500 rounded-full" />
                <div className="w-[3px] h-[10px] bg-slate-500 rounded-full" />
                <div className="w-[3px] h-[14px] bg-slate-500 rounded-full" />
                <div className="w-[3px] h-[11px] bg-slate-500 rounded-full" />
                <div className="w-[2px] h-[5px] bg-slate-500 rounded-full" />
              </div>
              <span className="font-sans font-bold text-slate-600 text-xs tracking-widest uppercase">logoipsum</span>
            </div>

            {/* Logo 6: logoipsum circle wave */}
            <div className="flex items-center gap-2 select-none h-6">
              <div className="w-5 h-5 rounded-full bg-slate-500 flex items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12a10 10 0 0 1 20 0" />
                  <path d="M6 16a6 6 0 0 1 12 0" />
                </svg>
              </div>
              <span className="font-sans font-bold text-slate-600 text-sm tracking-tight lowercase">logoipsum</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
