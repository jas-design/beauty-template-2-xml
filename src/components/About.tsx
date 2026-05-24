import React from "react";
import { Facebook, Twitter, Linkedin, Play, Shield, Activity, PhoneCall, Sparkles } from "lucide-react";
import { CMSData } from "../types";

interface AboutProps {
  cmsData: CMSData;
  onOpenBooking: () => void;
  isFullPage?: boolean;
  setActiveTab?: (tab: string) => void;
}

export default function About({ cmsData, onOpenBooking, isFullPage = false, setActiveTab }: AboutProps) {
  // Skincare treatment Unsplash photos matching the clinical & aesthetic design
  const introTreatmentUrl = "https://images.unsplash.com/photo-1512290902248-076e791e30d4?q=80&w=800";
  const spaLegUrl = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800";
  const wideBannerUrl = "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1600";

  // Symmetrical professional doctor/specialist portraits
  const teamMembers = [
    {
      name: "Alison Hoffman",
      role: "FOUNDER",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600"
    },
    {
      name: "Gabriel Hudson",
      role: "CO-FOUNDER",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600"
    },
    {
      name: "Jennifer James",
      role: "BEAUTY EXPERT",
      image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=600"
    },
    {
      name: "Natasha Hill",
      role: "SKIN EXPERT",
      image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=600"
    }
  ];

  // Helper inside About component if setActiveTab is provided
  const handleLogoClick = () => {
    if (setActiveTab) {
      setActiveTab("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleConsultClick = () => {
    onOpenBooking();
  };

  // Base Single-View Section if NOT inside full standalone tab
  if (!isFullPage) {
    return (
      <section id="about" className="py-24 sm:py-32 bg-white overflow-hidden relative">
        {/* Background Watermark Leaf Fronds */}
        <div className="absolute right-[-10%] bottom-[8%] w-[380px] md:w-[480px] opacity-[0.04] pointer-events-none select-none z-0 transform rotate-[-15deg] origin-bottom-right">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-[#4C737E]">
            <path d="M10,190 C60,150 110,100 170,30 C150,55 125,82 105,110 M20,165 C70,130 115,90 150,50 C128,70 105,92 90,118" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            {/* Left Column: Overlapping Layout */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[480px] aspect-[4/4] min-h-[400px]">
                {/* Main Image */}
                <div className="absolute top-0 right-0 w-[82%] h-[82%] overflow-hidden rounded-none shadow-md">
                  <img 
                    src={introTreatmentUrl} 
                    alt="Clinical skincare therapy at Neermala" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Bottom Overlapping Experience Badge */}
                <div className="absolute bottom-[2%] left-0 bg-white p-6 shadow-xl border border-slate-100 flex items-center gap-4 max-w-[220px]">
                  <span className="font-serif text-[44px] font-normal text-[#3F6873] leading-none">15+</span>
                  <p className="text-xs text-[#7A8B94] font-medium leading-tight uppercase tracking-wider">
                    Years of<br />Experience
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Copywriting */}
            <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
              <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-[42px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight mb-6">
                Let's introduce Skin with the shine.
              </h2>
              <p className="text-[#7A8B94] font-sans text-[15px] font-light leading-relaxed mb-6 max-w-[500px]">
                We believe that beautiful, healthy skin is the ultimate reflection of an attitude. Our goal is to make professional skincare therapies accessible, personalized, and deeply effective, using botanical solutions backstopped by strict dermatological science.
              </p>
              <button 
                onClick={handleConsultClick}
                className="px-8 py-3.5 bg-[#3F6873] text-white hover:bg-[#2C4A52] transition-colors font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer"
              >
                Discover more
              </button>
            </div>

          </div>
        </div>
      </section>
    );
  }

  // Full-Page Flow - Perfectly Matching Image
  return (
    <div id="about-full-root" className="bg-white text-slate-700 min-h-screen select-none overflow-hidden font-sans">
      
      {/* 1. Header Banner (Matches Services page's beautiful height and style!) */}
      <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
        {/* Subtle nature backdrop slice overlay representation */}
        <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
          <img 
            src={wideBannerUrl} 
            alt="Soft natural background layout" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Gradient to smooth out image blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
            About Us
          </h1>
          <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
            Because skin defines your personality.
          </p>
        </div>
      </section>

      {/* 2. WHO WE ARE Block (Main Intro) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            {/* Left Column: Symmetrical Overlapping Card & Frame Layout */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[480px] aspect-[4/4] min-h-[420px] sm:min-h-[480px]">
                
                {/* Main Image Frame - Lady treated */}
                <div className="absolute top-0 right-0 w-[84%] h-[84%] overflow-hidden rounded-none shadow-md">
                  <img 
                    src={introTreatmentUrl} 
                    alt="Neermala dermatologist clinical skin treatment session" 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Symmetrical Floating Overlap card "15+ Years Experience" in bottom-right */}
                <div className="absolute bottom-0 right-[4%] bg-white p-6 shadow-2xl border border-slate-100 flex items-center gap-4 max-w-[240px] z-20">
                  <span className="font-serif text-[48px] font-normal text-[#3F6873] leading-none">15+</span>
                  <p className="text-xs text-slate-800 font-bold leading-tight uppercase tracking-wider">
                    Years<br />Experience
                  </p>
                </div>

                {/* Left Offset shadow element */}
                <div className="absolute bottom-4 left-0 w-24 h-24 bg-[#E5EFF0]/40 -z-10 rounded-none pointer-events-none" />
              </div>
            </div>

            {/* Right Column: Copywriting Texts */}
            <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
              
              {/* Star-like brand symbol wired mockup */}
              <div className="mb-4 text-[#3F6873]">
                <svg viewBox="0 0 100 100" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M50 10 C30 30 30 70 50 90 C70 70 70 30 50 10" />
                  <path d="M10 50 C30 30 70 30 90 50 C70 70 30 70 10 50" />
                </svg>
              </div>

              <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                WHO WE ARE
              </span>
              
              <h2 className="text-3xl sm:text-[44px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight mb-6">
                Let's introduce Skin with the shine.
              </h2>
              
              <p className="text-[#7A8B94] font-sans text-[15px] font-light leading-relaxed mb-6 text-left">
                We believe that beautiful, healthy skin is the ultimate reflection of an attitude. Our goal is to make professional skincare therapies accessible, personalized, and deeply effective, using botanical solutions backstopped by strict dermatological science.
              </p>

              <button 
                onClick={handleConsultClick}
                className="px-8 py-3.5 bg-[#3F6873] text-white hover:bg-[#2C4A52] transition-colors font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer"
              >
                Discover more
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Partners / Logos Row */}
      <section className="pb-20 bg-white border-b border-slate-100/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          {/* Logo grid list resembling the layout image */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-items-center opacity-[0.80]">
            
            {/* Logo 1 */}
            <div className="flex items-center gap-1.5 text-slate-400 font-sans font-bold text-sm tracking-widest">
              <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-80" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="3" />
              </svg>
              <span>LOGOIPSUM</span>
            </div>

            {/* Logo 2 */}
            <div className="flex items-center gap-1.5 text-slate-400 font-sans font-bold text-sm tracking-widest">
              <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-80" fill="currentColor">
                <circle cx="12" cy="12" r="10" />
              </svg>
              <span>logoipsum</span>
            </div>

            {/* Logo 3 */}
            <div className="flex items-center gap-1.5 text-[#3F6873] font-sans font-bold text-sm tracking-widest">
              <div className="flex items-center gap-0.5">
                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
              </div>
              <span className="text-slate-400">logoipsum*</span>
            </div>

            {/* Logo 4 */}
            <div className="flex items-center gap-1 text-slate-400 font-sans font-normal text-sm tracking-wider">
              <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="1.5">
                <path d="M4 15l8-8 8 8" />
              </svg>
              <span className="font-semibold text-xs tracking-widest">LOGOPSUM</span>
            </div>

            {/* Logo 5 */}
            <div className="flex items-center gap-1 text-slate-400 font-sans font-bold text-base tracking-widest uppercase">
              <span className="font-serif">LOGO</span>
            </div>

            {/* Logo 6 */}
            <div className="flex items-center gap-1.5 text-slate-400 font-sans font-bold text-sm tracking-widest">
              <span className="w-3.5 h-3.5 bg-slate-400 rotate-45 transform shrink-0"></span>
              <span>logoipsum</span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OUR VALUE + Vision & Mission Card Column Block */}
      <section className="py-24 bg-[#F9FDFD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Value Title */}
            <div className="lg:col-span-4 text-left">
              <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-3 block">
                OUR VALUE
              </span>
              <h2 className="text-3xl sm:text-[40px] font-serif font-light text-slate-800 leading-[1.15] mb-6">
                Keep your skin<br />natural & healthy.
              </h2>
              <p className="text-[#7A8B94] font-sans text-sm sm:text-[15px] font-light leading-relaxed max-w-[340px]">
                Our clinic specializes in designing specific, reaction-free skincare regimens to support healthy skin cellular function and continuous biological healing.
              </p>
            </div>

            {/* Right Cards: Vision & Mission (Symmetrical columns) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Vision Card */}
              <div className="bg-white p-10 shadow-[0_10px_35px_rgba(63,104,115,0.04)] hover:shadow-[0_10px_35px_rgba(63,104,115,0.08)] hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#E5EFF0] flex items-center justify-center text-[#3F6873] mb-6">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] font-light text-slate-800 mb-4">Vision</h3>
                <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                  To lead the global path in natural cosmetic medicine, restoring timeless confidence and establishing clean dermal health standards for all clients.
                </p>
              </div>

              {/* Mission Card */}
              <div className="bg-white p-10 shadow-[0_10px_35px_rgba(63,104,115,0.04)] hover:shadow-[0_10px_35px_rgba(63,104,115,0.08)] hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#E5EFF0] flex items-center justify-center text-[#3F6873] mb-6">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] font-light text-slate-800 mb-4">Mission</h3>
                <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                  To deliver premium clinical results through FDA-approved procedures, customized diagnostics, and continuous post-therapy support strategies.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 5. Beauty feature full width banner with green tinted background image */}
      <section className="relative w-full aspect-[21/10] min-h-[400px] flex flex-col items-center justify-center text-center px-6 py-28 select-none">
        
        {/* Full backdrop cover with green overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={wideBannerUrl} 
            alt="Pristine skincare beauty treatment" 
            className="w-full h-full object-cover brightness-50 contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#1e343a]/75 mix-blend-multiply" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-3xl flex flex-col items-center justify-center text-center">
          
          {/* Symmetrical white circle Play button */}
          <button 
            onClick={onOpenBooking}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer mb-8 text-[#3F6873]"
            aria-label="Play introduction treatment video"
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </button>

          <h2 className="font-serif text-[30px] sm:text-[44px] md:text-[50px] font-light tracking-wide text-white leading-tight mb-4 max-w-xl">
            Beauty is like being comfortable in your skin.
          </h2>

          <p className="text-sm sm:text-[15px] font-light text-slate-100/90 leading-relaxed max-w-xl">
            Discover authentic dermal therapy formulated around your personal beauty aspirations, helping you feel perfectly comfortable and luminous inside your skin.
          </p>

        </div>
      </section>

      {/* 6. Team Grid Block (Teamwork makes the dream work) */}
      <section className="py-24 bg-[#FAFDFD]/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-[42px] font-light text-slate-800 tracking-tight">
              Teamwork makes the dream work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx} 
                className="group bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.02)] border border-slate-100/50 flex flex-col relative"
              >
                
                {/* Float Left-Top Social Icons */}
                <div className="absolute left-4 top-4 z-20 flex flex-col gap-1.5 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#fb" className="w-[28px] h-[28px] bg-[#3F6873] text-white flex items-center justify-center hover:bg-[#2C4A52] transition-colors rounded-none">
                    <Facebook size={12} />
                  </a>
                  <a href="#tw" className="w-[28px] h-[28px] bg-[#3F6873] text-white flex items-center justify-center hover:bg-[#2C4A52] transition-colors rounded-none">
                    <Twitter size={12} />
                  </a>
                  <a href="#li" className="w-[28px] h-[28px] bg-[#3F6873] text-white flex items-center justify-center hover:bg-[#2C4A52] transition-colors rounded-none">
                    <Linkedin size={12} />
                  </a>
                </div>

                {/* Portrait Picture Wrapper */}
                <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top select-none group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Symmetrical Banner nameplate banner exactly like the attachment */}
                <div className="bg-[#E5EFF0] py-4 px-6 text-center select-none flex flex-col items-center justify-center">
                  <h4 className="font-serif text-[17px] font-normal text-slate-800 leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-[11px] font-sans font-semibold tracking-widest text-[#7A8B94] mt-1.5">
                    {member.role}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE US with Leg applying lotion photo */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
            
            {/* Left Image Column: spa bath lotion massage with Years experience sticker */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[480px] aspect-[4/4] min-h-[420px] sm:min-h-[480px]">
                
                {/* Main image */}
                <div className="absolute top-0 left-0 w-[90%] h-[90%] overflow-hidden">
                  <img 
                    src={spaLegUrl} 
                    alt="Spa bathroom beauty treatment" 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* 15+ years experience badge bottom-left */}
                <div className="absolute bottom-0 left-0 bg-white p-5 shadow-2xl border border-slate-100 flex items-center gap-4 max-w-[220px] z-20">
                  <span className="font-serif text-[42px] font-normal text-[#3F6873] leading-none">15+</span>
                  <p className="text-[11px] text-[#7A8B94] font-bold leading-tight uppercase tracking-wider">
                    Years<br />Experience
                  </p>
                </div>

                {/* Symmetrical background offset accent */}
                <div className="absolute top-[8%] right-0 w-[14%] h-[74%] bg-[#FAFDFD]/40 -z-10" />
              </div>
            </div>

            {/* Right Features Column Checklist */}
            <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
              
              <span className="text-[#3F6873] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                WHY CHOOSE US
              </span>
              
              <h2 className="text-3xl sm:text-[42px] font-serif font-light text-slate-800 leading-[1.12] mb-6">
                Because it feels great in a glowing skin.
              </h2>

              <p className="text-[#7A8B94] font-sans text-sm sm:text-[15px] font-light leading-relaxed mb-8 max-w-[500px]">
                Enjoy tailored therapies guided by the highest dermatological safety parameters, sophisticated equipment, and client-priority communications.
              </p>

              {/* Checklist details with Circular Icons */}
              <div className="flex flex-col gap-6 w-full max-w-[520px]">
                
                {/* Item 1 */}
                <div className="flex gap-4 items-start select-none">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <Activity size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-slate-800 text-[18px] mb-1">
                      Safe Treatments
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                      Accredited, reaction-free botanical elements coupled with strict clinical safety standards.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4 items-start select-none">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <Shield size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-slate-800 text-[18px] mb-1">
                      Advanced Equipment & Facilities
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                      Equipped with state-of-the-art diagnostic lasers, micro-infusion kits, and luxury sterile suites.
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4 items-start select-none">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-slate-800 text-[18px] mb-1">
                      24/7 Premium Support
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                      Direct 24/7 communications line for immediate expert advice regarding your treatment care.
                    </p>
                  </div>
                </div>

              </div>
              
            </div>

          </div>
        </div>
      </section>

      {/* 8. Call To Action section (Get Free Consultation With Our Experts) */}
      <section className="relative w-full flex flex-col items-center justify-center text-center px-6 py-24 select-none bg-slate-900 text-white border-t border-slate-100/5">
        <div className="absolute inset-0 z-0">
          <img 
            src={wideBannerUrl} 
            alt="Consultation clinical ambiance" 
            className="w-full h-full object-cover brightness-[0.25]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#20393F]/90 to-[#122428]/95 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-3xl flex flex-col items-center">
          
          <h2 className="font-serif text-[32px] sm:text-[44px] tracking-wide font-light text-white mb-4 leading-tight">
            Get Free Consultation With Our Experts
          </h2>

          <p className="text-sm text-slate-200/90 font-light leading-relaxed max-w-xl mb-8">
            Not sure which treatment model is best? Connect with our clinic specialists today to build a tailored plan for your personal aesthetic requirements.
          </p>

          <button 
            onClick={onOpenBooking}
            className="px-10 py-4 bg-[#3F6873] hover:bg-[#2C4A52] text-white transition-all font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer shadow-lg rounded-none"
          >
            Consult Now!
          </button>

        </div>
      </section>

    </div>
  );
}
