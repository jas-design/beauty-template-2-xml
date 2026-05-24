import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "Purus erat sapien adipiscing tincidunt quisque risus pede. Sodales eu faucibus purus in interdum maximus. Hendrerit natoque hac facilisis convallis sem ad.",
    author: "Scarlett Wyatt",
    role: "Beauty Vlogger",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&fit=crop"
  },
  {
    quote: "Quisque risus pede, sodales eu faucibus purus interdum maximus hendrerit. Convallis sem ad est, quisque elementum ac lectus cras class habitasse pellentesque.",
    author: "Chloe Henderson",
    role: "Lifestyle Blogger",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&fit=crop"
  },
  {
    quote: "Parturient nascetur sodales pede eleifend quisque ridiculus facilisis iaculis class. Odio habitant litora elementum mi cubilia dictumst nisl magna sit amet.",
    author: "Mia Sterling",
    role: "Esthetics Professional",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&h=200&fit=crop"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [fade, setFade] = useState(true);

  // Auto slide option every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const triggerSlide = (nextIndex: number, dir: "left" | "right") => {
    setDirection(dir);
    setFade(false);
    setTimeout(() => {
      setActiveIndex(nextIndex);
      setFade(true);
    }, 200); // Quick state transitions
  };

  const handlePrev = () => {
    const nextIdx = activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1;
    triggerSlide(nextIdx, "left");
  };

  const handleNext = () => {
    const nextIdx = activeIndex === testimonials.length - 1 ? 0 : activeIndex + 1;
    triggerSlide(nextIdx, "right");
  };

  const handleDotClick = (idx: number) => {
    if (idx === activeIndex) return;
    const dir = idx > activeIndex ? "right" : "left";
    triggerSlide(idx, dir);
  };

  // High-key facial skincare aesthetic image
  const bgImage = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1600";

  return (
    <section 
      id="testimonials" 
      className="relative py-24 sm:py-32 bg-white overflow-hidden flex flex-col justify-center items-center"
    >
      {/* High-key soft translucent skincare image layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.05] grayscale-[20%] pointer-events-none"
        style={{ 
          backgroundImage: `url(${bgImage})`,
          filter: "blur(2px)"
        }}
      />
      {/* Absolute high-key overlay masks to perfectly match surrounding background borders */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-white via-transparent to-white pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />

      {/* Main container wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full flex flex-col items-center">
        
        {/* Centered Spaced Headings */}
        <div className="text-center flex flex-col items-center mb-10 select-none">
          <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 text-center block">
            TESTIMONIAL
          </span>
          <h2 className="text-3xl sm:text-[44px] md:text-[48px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight text-center">
            What they say about us
          </h2>
        </div>

        {/* Testimonials Slider Row with Chevron navigation */}
        <div className="relative w-full max-w-4xl mx-auto px-10 sm:px-16 flex items-center justify-center min-h-[260px]">
          
          {/* Left Navigation Chevron Button */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 text-[#3F6873]/50 hover:text-[#3F6873] active:scale-95 p-2 transition-all duration-300 cursor-pointer select-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={32} strokeWidth={1.2} />
          </button>

          {/* Centered Quote Block */}
          <div 
            className={`flex flex-col items-center text-center transition-all duration-300 ${
              fade ? "opacity-100 translate-x-0 scale-100" : "opacity-0 scale-95 " + (direction === "right" ? "-translate-x-6" : "translate-x-6")
            }`}
          >
            {/* Elegant Serif/Sans Italic Quote Paragraph */}
            <p className="font-sans italic text-[#5E737B] font-light text-base sm:text-[17px] md:text-lg leading-[1.65] max-w-2xl text-center mb-8 px-2 sm:px-4">
              &ldquo;&nbsp;{testimonials[activeIndex].quote}&nbsp;&rdquo;
            </p>

            {/* Rounded Clinical Avatar matching portrait perfectly */}
            <div className="w-[52px] h-[52px] rounded-full overflow-hidden border border-slate-100 shadow-sm mb-3 select-none flex items-center justify-center bg-slate-50">
              <img 
                src={testimonials[activeIndex].avatar} 
                alt={testimonials[activeIndex].author}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Author details */}
            <h4 className="text-[#3F6873] font-sans font-medium text-sm sm:text-[15px] tracking-wide mb-1">
              {testimonials[activeIndex].author}
            </h4>
            
            <p className="text-[#64748B] font-sans text-xs sm:text-[13px] font-light tracking-wide">
              {testimonials[activeIndex].role}
            </p>
          </div>

          {/* Right Navigation Chevron Button */}
          <button 
            onClick={handleNext}
            className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 text-[#3F6873]/50 hover:text-[#3F6873] active:scale-95 p-2 transition-all duration-300 cursor-pointer select-none"
            aria-label="Next testimonial"
          >
            <ChevronRight size={32} strokeWidth={1.2} />
          </button>

        </div>

        {/* Carousel indicator navigation dots */}
        <div className="flex items-center justify-center gap-2.5 mt-10">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                idx === activeIndex 
                  ? "bg-[#3F6873] w-5" 
                  : "bg-[#E1ECEF] w-2 hover:bg-[#3F6873]/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
