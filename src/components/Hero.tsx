import React from "react";
import { motion } from "motion/react";
import { CMSData } from "../types";

interface HeroProps {
  cmsData: CMSData;
  onOpenBooking: () => void;
  onViewTreatments: () => void;
}

export default function Hero({ cmsData, onOpenBooking, onViewTreatments }: HeroProps) {
  // Model image URL - woman with hair in a bun sitting on the floor looking down
  const seatedModelUrl = "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=1200";

  // Daisy and cascading foliage image URLs on white backgrounds for seamless multiply blending
  const topEucalyptusCascading = "https://images.unsplash.com/photo-1588600878108-57c611a3ce77?q=80&w=600";
  const sideEucalyptusCascading = "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600";
  const whiteDaisyUrl = "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=400";

  return (
    <section 
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-32 pb-12 lg:pb-0 overflow-hidden"
      style={{
        backgroundColor: "#D4EFEF" // Soothing unified light-pastel mint brand background from the image
      }}
    >
      {/* 3D Visual Layers: Background Flowers & Foliage (z-0, below model) */}
      <div className="absolute inset-0 select-none pointer-events-none z-0">
        {/* Soft, peeking side eucalyptus branches */}
        <img 
          src={sideEucalyptusCascading} 
          alt="" 
          className="absolute top-[35%] right-[-6%] w-[280px] md:w-[380px] rotate-[-15deg] opacity-75 mix-blend-multiply"
        />

        {/* Floating white daisies behind the model */}
        <img 
          src={whiteDaisyUrl} 
          alt="" 
          className="absolute top-[20%] left-[45%] w-12 h-12 opacity-60 rotate-[35deg] mix-blend-multiply"
        />
        
        {/* Soft lilac daisy (using hue-rotate filter on a daisy) */}
        <img 
          src={whiteDaisyUrl} 
          alt="" 
          className="absolute top-[14%] right-[34%] w-[50px] h-[50px] opacity-70 rotate-[85deg] mix-blend-multiply"
          style={{ filter: "hue-rotate(130deg) saturate(1.1) brightness(0.95)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Premium Editorial Copy Block */}
          <div className="lg:col-span-6 flex flex-col items-start text-left pr-0 lg:pr-8">
            
            {/* Elegant spaced subtitle */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[#3F6873] font-sans text-xs font-bold tracking-[0.25em] uppercase mb-4"
            >
              DERMATOLOGY & SKIN CARE
            </motion.div>

            {/* Pristine serif header with specific line-breaks matching the reference layout */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif font-light text-slate-800 leading-[1.06] tracking-tight"
              style={{ fontSize: "clamp(3.2rem, 5.5vw, 4.8rem)" }}
            >
              Treat your skin<br />
              with the best<br />
              <span className="font-normal text-slate-900">treatment.</span>
            </motion.h1>

            {/* Graceful descriptions block */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-600 font-sans text-sm md:text-base font-light leading-relaxed max-w-[430px] mt-8 mb-9"
            >
              Consequat fermentum torquent vehicula per morbi. Nunc sit magnis eros eleifend quam primis ad nam felis.
            </motion.p>

            {/* Square Editorial-style Dusty Slate-Teal CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full sm:w-auto"
            >
              <button
                id="hero-discover-cta"
                onClick={onOpenBooking}
                className="w-full sm:w-auto text-white font-sans text-sm font-medium px-10 py-4 rounded-[6px] tracking-wide transition-all shadow-md hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                style={{
                  backgroundColor: "#4C737E",
                  boxShadow: "0 10px 20px -5px rgba(76, 115, 126, 0.3)"
                }}
              >
                Discover more
              </button>
            </motion.div>
          </div>

          {/* Right Column: Seated Skincare Model in Layered botanical layout */}
          <div className="lg:col-span-6 relative flex items-end justify-center h-[50vh] sm:h-[65vh] lg:h-[80vh] mt-8 lg:mt-0 z-10">
            
            {/* The Model Image (z-10, layered between background and foreground flowers) */}
            <motion.img
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              src={seatedModelUrl}
              alt="Beautiful skincare model sitting cross-legged"
              className="w-full h-full max-h-[480px] sm:max-h-[580px] lg:max-h-[660px] object-contain object-bottom select-none mix-blend-multiply z-10"
              style={{
                filter: "contrast(1.01) saturate(1.02) brightness(1.01)" // Make the skin glow perfectly
              }}
            />
          </div>

        </div>
      </div>

      {/* Foreground Foliage & Daisies (z-20, cascading elegantly in front of the model) */}
      <div className="absolute inset-0 select-none pointer-events-none z-20">
        
        {/* Cascade of Eucalyptus branch drooping from top right over the model */}
        <img 
          src={topEucalyptusCascading} 
          alt="" 
          className="absolute top-[-5%] right-[-3%] w-[340px] md:w-[480px] lg:w-[560px] rotate-[32deg] origin-top opacity-95 mix-blend-multiply"
        />

        {/* Floating Daisy in near-foreground right side */}
        <img 
          src={whiteDaisyUrl} 
          alt="" 
          className="absolute top-[35%] right-[20%] w-14 h-14 opacity-80 rotate-[-25deg] mix-blend-multiply"
        />

        {/* Floating Daisy bottom-right foreground card */}
        <img 
          src={whiteDaisyUrl} 
          alt="" 
          className="absolute bottom-[12%] right-[8%] w-20 h-20 opacity-80 rotate-[18deg] mix-blend-multiply"
        />

        {/* Soft Lilac floral petal bottom center-right */}
        <img 
          src={whiteDaisyUrl} 
          alt="" 
          className="absolute bottom-[18%] right-[24%] w-12 h-12 opacity-75 rotate-[-55deg] mix-blend-multiply"
          style={{ filter: "hue-rotate(130deg) saturate(1.1) brightness(0.95)" }}
        />
      </div>

    </section>
  );
}
