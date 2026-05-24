import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { CMSData } from "../types";

interface FAQProps {
  cmsData: CMSData;
}

export default function FAQ({ cmsData }: FAQProps) {
  // Testimonial interactive index slider state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  // FAQ active outline states
  const [openFAQId, setOpenFAQId] = useState<string | null>("faq-1");
  const [selectedFAQCategory, setSelectedFAQCategory] = useState<string>("all");

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % cmsData.testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + cmsData.testimonials.length) % cmsData.testimonials.length);
  };

  const toggleFAQ = (id: string) => {
    setOpenFAQId(openFAQId === id ? null : id);
  };

  const currentTestimonial = cmsData.testimonials[activeTestimonial];

  // Helper categories for FAQs
  const faqCategories = [
    { label: "All Questions", value: "all" },
    { label: "Treatments", value: "treatments" },
    { label: "Recovery & Aftercare", value: "recovery" },
    { label: "Pricing & Memberships", value: "pricing" },
  ];

  const filteredFAQs = selectedFAQCategory === "all"
    ? cmsData.faqs
    : cmsData.faqs.filter(f => f.category === selectedFAQCategory);

  return (
    <section id="testimonials-faq" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Testimonial slider: What they say about us */}
        <div className="mb-24 text-center max-w-4xl mx-auto">
          <span 
            className="text-xs font-bold uppercase tracking-[0.25em] mb-3 block"
            style={{ color: cmsData.colors.primary }}
          >
            Testimonial
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light text-slate-900 mb-12 tracking-tight">
            What they say about us.
          </h2>

          {/* Testimonial card slider */}
          <div className="relative bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 sm:p-12 shadow-sm max-w-3xl mx-auto">
            {/* Soft decorative quotes shape */}
            <div className="absolute top-10 left-10 text-[100px] font-serif text-teal-200/40 leading-none pointer-events-none select-none">
              “
            </div>

            <div className="relative z-10 flex flex-col items-center">
              {/* Rating stars */}
              <div className="flex gap-1 justify-center mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-lg text-slate-700 italic font-light tracking-wide leading-relaxed text-center mb-8 max-w-xl">
                "{currentTestimonial.review}"
              </p>

              {/* Client avatar and info block */}
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <img 
                  src={currentTestimonial.image} 
                  alt={currentTestimonial.name} 
                  className="w-16 h-16 rounded-full border-4 border-white shadow object-cover"
                />
                <div>
                  <h4 className="font-serif font-bold text-slate-800 text-base">{currentTestimonial.name}</h4>
                  <p className="text-xs text-teal-600 font-medium tracking-wide uppercase mt-0.5">{currentTestimonial.role}</p>
                </div>
              </div>
            </div>

            {/* Slider navigators custom placed */}
            <div className="flex gap-3 justify-center sm:justify-end items-center mt-10">
              <button 
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-slate-400 flex items-center justify-center transition-all bg-white text-slate-600 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs text-slate-400 font-medium font-mono">
                {activeTestimonial + 1} / {cmsData.testimonials.length}
              </span>
              <button 
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-slate-400 flex items-center justify-center transition-all bg-white text-slate-600 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Accordion list for med spa questions */}
        <div className="max-w-4xl mx-auto border-t border-slate-100 pt-24 text-left">
          <div className="text-center md:text-left mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span 
                className="text-xs font-bold uppercase tracking-[0.2em] mb-2 block"
                style={{ color: cmsData.colors.primary }}
              >
                Common FAQs
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-light text-slate-900 tracking-tight">
                Frequently Asked Clinic Directions
              </h3>
            </div>

            {/* Minor categories pills for FAQ filter */}
            <div className="flex flex-wrap gap-2">
              {faqCategories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedFAQCategory(cat.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedFAQCategory === cat.value 
                      ? "bg-slate-900 text-white shadow-sm" 
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {filteredFAQs.map((faq) => {
              const isOpen = openFAQId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen 
                      ? "bg-slate-50/50 border-teal-500/20 shadow-sm" 
                      : "bg-white border-slate-100 hover:shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 text-sm sm:text-base leading-relaxed">
                      {faq.question}
                    </span>
                    <span 
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all"
                      style={{ 
                        backgroundColor: isOpen ? `${cmsData.colors.primary}15` : "#F8FAFC", 
                        color: isOpen ? cmsData.colors.primary : "#94A3B8" 
                      }}
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-slate-500 font-light leading-relaxed animate-fade-in">
                      <div className="pt-2 border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFAQs.length === 0 && (
              <p className="text-center text-slate-400 font-light text-sm py-8 bg-slate-50 rounded-2xl border border-dashed">
                No matching skin FAQs found for this filter.
              </p>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
