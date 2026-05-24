import React from "react";
import { CMSData } from "../types";

interface PricingProps {
  cmsData: CMSData;
  onSelectPlanToBook: (planName: string) => void;
  onConsultAI: () => void;
}

export default function Pricing({ cmsData, onSelectPlanToBook, onConsultAI }: PricingProps) {
  const plans = [
    {
      name: "Starter",
      price: "79",
      isPopular: false,
    },
    {
      name: "Premium",
      price: "149",
      isPopular: true,
    },
    {
      name: "Luxury",
      price: "229",
      isPopular: false,
    },
  ];

  const features = [
    "Dermal Health Diagnostics",
    "Tailored Cellular Moisture Therapy",
    "Organic Plant Molecule Serums",
    "Post-Treatment Hydration Kits",
    "Priority Slot Reservation Privileges",
  ];

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-[#FAFDFD] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Centered Spaced Section Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 text-center block">
            CHOOSE PACKAGE
          </span>
          <h2 className="text-3xl sm:text-[44px] md:text-[48px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight max-w-3xl text-center">
            Because beauty is the reflection of an attitude
          </h2>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 max-w-5xl mx-auto items-stretch justify-center">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-[24px] p-8 pt-14 pb-12 shadow-[0_15px_45px_rgba(63,104,115,0.02)] hover:shadow-[0_25px_55px_rgba(63,104,115,0.06)] hover:-translate-y-1 transition-all duration-500 border border-slate-100/80 flex flex-col justify-between items-center text-center h-full relative ${
                plan.isPopular ? "border-[#4D6D75]/10" : ""
              }`}
            >
              {/* Card top/main part */}
              <div className="w-full flex flex-col items-center">
                {/* Plan Name */}
                <h3 className="text-[25px] font-serif text-slate-800 font-normal mb-4">
                  {plan.name}
                </h3>

                {/* Price block - dollar sign up to the left of the digits */}
                <div className="flex items-start justify-center text-[#3F6873] mb-8">
                  <span className="text-[24px] font-serif font-light mt-1.5 mr-1 select-none">$</span>
                  <span className="text-[72px] font-serif font-light leading-none tracking-tighter">
                    {plan.price}
                  </span>
                </div>

                {/* Centered feature list separated by ultra thin line borders */}
                <div className="w-full mb-10">
                  {features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="w-full py-3.5 text-center text-slate-500 font-sans text-xs sm:text-[13px] font-light tracking-wide border-b border-solid border-slate-100 last:border-b-0"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Action Button */}
              <button
                onClick={() => onSelectPlanToBook(`${plan.name} Package`)}
                className={`w-[135px] font-sans text-xs font-semibold tracking-wider text-center py-3 px-4 rounded-none transition-all duration-300 cursor-pointer select-none ${
                  plan.isPopular
                    ? "bg-[#4D6D75] hover:bg-[#3D575E] text-white shadow-sm hover:scale-[1.03] active:scale-[0.97]"
                    : "bg-white border border-[#3F6873] text-[#3F6873] hover:bg-[#3F6873] hover:text-white hover:scale-[1.03] active:scale-[0.97]"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Pixel-Perfect "Need Assistant for your need?" Footer Section */}
        <div className="text-center flex flex-col items-center mt-24 max-w-2xl mx-auto">
          
          <h3 className="text-slate-800 font-serif font-light text-[32px] sm:text-[36px] md:text-[38px] leading-tight mb-4 text-center">
            Need Assistant for your need?
          </h3>
          
          <p className="text-[#64748B] font-sans text-xs sm:text-[13px] font-light leading-relaxed max-w-xl mx-auto mb-8 text-center tracking-wide">
            Unsure which package matches your dermal biology? Consult with our live AI Skincare Advisor or chat with our board-certified specialists to outline your ideal thermodynamic plan.
          </p>

          <button
            onClick={onConsultAI}
            className="bg-white border border-[#3F6873] text-[#3F6873] hover:bg-[#3F6873] hover:text-white font-sans text-xs font-semibold py-3.5 px-10 rounded-none transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer select-none uppercase tracking-wider"
          >
            Consultations
          </button>

        </div>

      </div>
    </section>
  );
}
