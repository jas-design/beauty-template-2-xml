import React from "react";
import { CMSData } from "../types";

interface JoinMemberProps {
  cmsData: CMSData;
  onOpenBooking: () => void;
}

export default function JoinMember({ cmsData, onOpenBooking }: JoinMemberProps) {
  // Ultra high-match Unsplash premium images:
  // Treatment lady face with hands/device:
  const imageTreatment = "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop";
  // Rolled towel, monstera leaves, white bowl of skincare cream on rustic wood:
  const imageTowelLeaf = "https://images.unsplash.com/photo-1590439471364-192aa70c0c53?q=80&w=800&auto=format&fit=crop";

  return (
    <section 
      id="join-member" 
      className="py-24 sm:py-32 bg-white overflow-hidden font-sans select-none"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 items-center">
          
          {/* Left Block: Narrative, beautiful elegant typography, & button */}
          <div className="lg:col-span-5 text-left flex flex-col items-start">
            
            {/* Small uppercase tag header */}
            <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#3F6873] uppercase mb-4 leading-none text-left">
              JOIN MEMBER
            </span>

            {/* Title with elegant Prata serif typography */}
            <h2 className="text-3xl sm:text-[42px] md:text-[46px] font-serif font-light text-slate-800 leading-[1.12] mb-6 text-left tracking-normal max-w-md">
              Treat your skin with the best treatment.
            </h2>

            {/* Description in Inter body typography */}
            <p className="text-[#7A8B94] font-sans font-light leading-relaxed mb-8 text-sm sm:text-[15px] text-left max-w-lg">
              Metus ullamcorper quam montes ornare placerat morbi aptent mauris tristique integer tellus. Lacus habitant montes penatibus dis ac purus sapien sociosqu. Non ligula quisque nunc arcu tristique cursus.
            </p>

            {/* Clean rectangular solid flat-styled button */}
            <button
              onClick={onOpenBooking}
              className="bg-[#4D6D75] hover:bg-[#3D575E] text-white font-sans text-xs font-semibold uppercase tracking-wider py-4 px-10 rounded-none shadow-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer inline-block w-fit"
            >
              Discover more
            </button>
          </div>

          {/* Right Block: Pure rectangular offset images collage & white experience badge */}
          <div className="lg:col-span-7 relative w-full flex justify-center lg:justify-end mt-12 lg:mt-0">
            <div className="relative w-full max-w-[580px] grid grid-cols-2 gap-6 sm:gap-8 items-start">
              
              {/* Image 1: Facial skincare treatment in clinical setting */}
              <div className="w-full aspect-[3/4] sm:aspect-[4/5] overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.04)] bg-slate-50 relative z-0">
                <img 
                  src={imageTreatment} 
                  alt="Elite skincare facial treatment at Beverly Hills clinic" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[10%] hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              {/* Image 2 (shifted lower) with the floating Experience badge placed over it */}
              <div className="w-full aspect-[3/4] sm:aspect-[4/5] mt-12 sm:mt-16 overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.04)] bg-slate-50 relative z-0">
                <img 
                  src={imageTowelLeaf} 
                  alt="Organic towel and face cream skincare flatter layout" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[10%] hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              {/* Experience badge card absolute container overlapping Image 2 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-[15%] -translate-y-[100%] sm:-translate-y-[110%] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.08)] z-10 w-[140px] sm:w-[175px] min-h-[110px] sm:min-h-[135px] border border-slate-50 flex flex-col justify-center items-start text-left">
                <span className="text-[34px] sm:text-[44px] leading-none font-serif text-[#3F6873] font-light block mb-2 sm:mb-2.5">
                  15+
                </span>
                <span className="text-[11px] sm:text-[12px] font-sans font-bold text-slate-800 uppercase tracking-wider leading-relaxed block max-w-[100px]">
                  Years Experience
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
