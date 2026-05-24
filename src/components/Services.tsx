import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Activity, Shield, PhoneCall, Check, Play, HelpCircle, Mail, MessageSquare } from "lucide-react";
import { CMSData } from "../types";

interface ServicesProps {
  cmsData: CMSData;
  onSelectServiceToBook: (serviceTitle: string) => void;
  isFullPage?: boolean;
}

export default function Services({ cmsData, onSelectServiceToBook, isFullPage = false }: ServicesProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleConsultClick = () => {
    onSelectServiceToBook("Premium Custom Diagnostics");
  };

  // Static high-quality Unsplash image URLs
  const headerBgUrl = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1600";
  const doctorConsultUrl = "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?q=80&w=800";
  const facialTherapyUrl = "https://images.unsplash.com/photo-1512290902248-076e791e30d4?q=80&w=800";
  
  const helpSectionBgUrl = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600";
  const spaLegUrl = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800";
  const testimonialBgUrl = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1600";
  const consultHeroUrl = "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1600";

  // Testimonials Array
  const testimonials = [
    {
      quote: "The non-invasive face lifting and filler services surpassed all my expectations. My skin feels incredibly firm, youthfully luminous, and naturally balanced!",
      author: "Georgia Brown",
      role: "Vlogger",
      avatar: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=400"
    },
    {
      quote: "A transformative clinic experience. Their team is board-certified and operates with extreme care. The custom Botox treatment smoothed everything organically.",
      author: "Sophia Laurent",
      role: "Beauty Editor",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400"
    },
    {
      quote: "I highly recommend the body contouring systems. Flawless consultation process, completely painless, and amazing visible outcomes within a fortnight.",
      author: "Mia Henderson",
      role: "Wellness Consultant",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400"
    }
  ];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };


  // 6 CORE OFFERINGS WITH CUSTOM DELICATE VECTOR SVGs
  const offerCards = [
    {
      title: "Face Treatment",
      description: "Revitalize your skin’s outer surface with bespoke, deeply nourishing hydration treatments specifically formulated to enhance cellular rejuvenation.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <path d="M32 10C21.5 10 18 18 18 28C18 38 23 48 32 54C41 48 46 38 46 28C46 18 42.5 10 32 10Z" />
          <path d="M26 24C28 24 29 25 30 26M38 24C36 24 35 25 34 26" />
          <path d="M28 36C29.5 37 34.5 37 36 36" />
          <path d="M32 28V32C32 32.5 31.5 33 31 33" />
        </svg>
      )
    },
    {
      title: "Filler & Botox",
      description: "Soften persistent expression lines and restore volume with signature, precisely mapped anti-wrinkle solutions for balanced facial geometry.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <path d="M18 46L46 18" />
          <path d="M43 15L49 21" />
          <rect x="23.5" y="23.5" width="6" height="18" transform="rotate(-45 26.5 32.5)" stroke="currentColor" />
          <path d="M14 50L10 54" />
          <path d="M41 23L44 26" />
          <path d="M20 44L17 41" />
          <path d="M46 18C46 12 51 12 51 12" />
        </svg>
      )
    },
    {
      title: "Plastic Surgery",
      description: "Custom structural alignment and aesthetic corrective enhancements, expertly provided by world-class cosmetic surgeons in sterilized sanctuaries.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <circle cx="32" cy="32" r="22" strokeDasharray="3 3" />
          <path d="M12 32H52" />
          <path d="M32 12V52" />
          <path d="M24 20L40 40M40 20L24 40" />
        </svg>
      )
    },
    {
      title: "Body Treatment",
      description: "Subtly sculpt, deeply exfoliate, and firm your physical alignment through natural botanical elements combined with advanced medical diagnostics.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <path d="M18 12C18 17 28 20 28 32C28 44 18 47 18 52" />
          <path d="M46 12C46 17 36 20 36 32C36 44 46 47 46 52" />
          <path d="M24 32H40" strokeDasharray="1 1" />
        </svg>
      )
    },
    {
      title: "Breast Implant",
      description: "Symmetrical proportion balancing and structural augmentation designed to align beautifully with your body's personal proportions.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <path d="M14 38C14 38 19 42 24 42C29 42 32 38 32 38C32 38 35 42 40 42C45 42 50 38 50 38" />
          <path d="M18 18C18 18 21 28 24 28C27 28 30 22 32 20C32 20 34 28 40 28C43 28 46 18 46 18" />
          <path d="M14 38V44H50V38" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: "Lip Augmentation",
      description: "Plump, lock-in lasting mucosal moisture, and outline your lip borders with subtle, natural-looking filler volumes and mapping methodologies.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1" className="w-[68px] h-[68px] text-[#4d7580] mx-auto opacity-95">
          <path d="M14 32C14 32 19 25 24 25C29 25 32 29 32 29C32 29 35 25 40 25C45 25 50 32 50 32C50 32 42 40 32 40C22 40 14 32 14 32Z" />
          <path d="M14 32H50" />
          <path d="M32 29V14" />
          <path d="M32 14L28 18M32 14L36 18" />
        </svg>
      )
    }
  ];

  // ==================== Standalone Full-Page Mode ====================
  if (isFullPage) {
    return (
      <div id="services-page-root" className="bg-white text-slate-700 min-h-screen font-sans select-none overflow-hidden relative">
        
        {/* Toast Notification Container */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#1e343a] text-white py-4 px-6 rounded-none shadow-2xl border border-white/10 animate-fade-in flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <p className="text-xs font-sans tracking-wide">{toastMessage}</p>
          </div>
        )}

        {/* 1. Header Hero Banner (Matches Lemon Backdrop perfectly!) */}
        <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
          {/* Subtle nature backdrop slice overlay representation */}
          <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
            <img 
              src={"https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600"} 
              alt="Soft natural background layout" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Gradient to smooth out image blending */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
           <div className="relative z-10 max-w-4xl mx-auto px-6">
            <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
              Services
            </h1>
            <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
              Because your skin deserves the best care.
            </p>
          </div>
        </section>


        {/* 2. Top Intro Body Block: "Because beauty is the reflection of an attitude." */}
        <section className="py-24 sm:py-32 bg-white relative">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              
              {/* Left text column copyblock */}
              <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
                <span className="text-[#4D7580] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                  OUR SERVICE
                </span>
                
                <h2 className="text-3xl sm:text-[44px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight mb-6">
                  Because beauty is the<br />reflection of an attitude.
                </h2>
                
                <p className="text-[#7A8B94] font-sans text-[15px] font-light leading-relaxed mb-10 max-w-[500px]">
                  Experience our premium clinical skincare regimens designed specifically to restore fresh epidermal biology. We merge natural plant molecules with state-of-the-art diagnostic science.
                </p>

                {/* Grid checklist highlights style from attachment */}
                <div className="space-y-6 w-full mb-10">
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center shrink-0 text-[#4D7580] bg-[#FAFDFD]">
                      <Activity size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-normal text-slate-800 text-[18px] mb-1">
                        Professional Service
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                        Our board-certified dermatologists map custom diagnostic therapies aligned with your precise cell profile.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center shrink-0 text-[#4D7580] bg-[#FAFDFD]">
                      <Shield size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-normal text-slate-800 text-[18px] mb-1">
                        Certified Expert
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                        Every single aesthetic therapist is fully accredited, ensuring reaction-free, risk-managed services.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-[#7A8B94] font-sans text-[14px] font-light leading-relaxed mb-2 italic">
                  Uncover continuous radiance shaped entirely around your clinical skincare objectives.
                </p>
              </div>

              {/* Right beautifully layered clinical collage */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[500px] aspect-[4/4] min-h-[440px]">
                  
                  {/* Doctor Team discussing frame (Top-Right) */}
                  <div className="absolute top-0 right-0 w-[78%] h-[68%] overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.04)] ring-1 ring-slate-100">
                    <img 
                      src={doctorConsultUrl} 
                      alt="Dermatology consultants discussing diagnostic treatment plan" 
                      className="w-full h-full object-cover select-none"
                    />
                  </div>

                  {/* Overlapping patient procedure frame (Bottom-Left) */}
                  <div className="absolute bottom-0 left-0 w-[64%] h-[64%] overflow-hidden shadow-[0_20px_50px_rgba(63,104,115,0.12)] border-[6px] border-white z-20">
                    <img 
                      src={facialTherapyUrl} 
                      alt="Prata facial therapy process at Neermala" 
                      className="w-full h-full object-cover select-none"
                    />
                  </div>

                  {/* Beautiful light blue subtle backdrop accents */}
                  <div className="absolute left-[30%] top-[40%] w-[100px] h-[100px] bg-[#E5EFF0]/35 -z-10" />
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* 3. CORE 6 SERVICES GRID: "Smile with the reflection of the glow." */}
        <section className="py-24 bg-[#FAFDFD]/40 border-t border-b border-dashed border-[#E5EFF0]">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 text-center">
            
            <span className="text-[#4D7580] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 block">
              WHAT WE OFFER
            </span>
            <h2 className="text-3xl sm:text-[44px] font-serif font-light text-slate-800 tracking-tight leading-normal mb-16 max-w-2xl mx-auto">
              Smile with the reflection of the<br />glow.
            </h2>

            {/* Pristine Minimalist Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offerCards.map((card, idx) => (
                <div 
                  key={idx}
                  className="bg-[#F3F9FA] hover:bg-white p-10 py-12 text-center flex flex-col items-center justify-start border border-slate-100/10 hover:border-slate-100 hover:shadow-[0_15px_45px_rgba(63,104,115,0.05)] transition-all duration-500 rounded-none group"
                >
                  {/* Subtle clean vector icon container */}
                  <div className="mb-6 transform group-hover:scale-105 transition-transform duration-300">
                    {card.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-[22px] font-normal text-slate-800 mb-4 tracking-wide group-hover:text-[#4d7580] transition-colors">
                    {card.title}
                  </h3>

                  {/* Anti-lorem copy description */}
                  <p className="text-[13px] text-[#7A8B94] font-light leading-relaxed font-sans max-w-[280px]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* 4. Help Block with backdrop and 3 layered overlapping cards */}
        <section className="relative bg-white w-full z-10 overflow-hidden">
          
          <div 
            className="relative w-full pt-28 pb-48 px-6 text-center bg-cover bg-center"
            style={{
              backgroundImage: `url(${helpSectionBgUrl})`
            }}
          >
            {/* Dark multiply blend layers for precise image tone match */}
            <div className="absolute inset-0 bg-slate-900/10 z-0" />
            <div className="absolute inset-0 bg-[#253940]/80 mix-blend-multiply z-10" />

            <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center">
              <h2 className="text-white font-serif font-light text-3xl sm:text-[44px] leading-[1.12] tracking-normal mb-4">
                Need More Help?
              </h2>
              
              <p className="text-white/85 font-sans text-xs sm:text-[14px] font-light leading-relaxed max-w-2xl text-center tracking-wide">
                Need to clarify treatment variables, arrange private VIP consultations, or resolve booking requests? Pick your preferred gateway.
              </p>
            </div>
          </div>

          {/* Cards shifting half-and-half over the dark background block */}
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 -mt-24 pb-24 relative z-30">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
              
              {/* Card 1: Customer Support */}
              <div className="bg-white p-8 pt-10 pb-8 shadow-[0_15px_45px_rgba(63,104,115,0.05)] text-center flex flex-col justify-between items-center border border-slate-100/50">
                <div className="flex flex-col items-center">
                  <div className="w-[56px] h-[56px] text-[#4d7580] mb-5 flex items-center justify-center bg-[#FAFDFD] rounded-full">
                    <MessageSquare size={28} strokeWidth={1.2} />
                  </div>
                  <h3 className="font-serif text-[20px] font-normal text-slate-800 mb-3">Customer Support</h3>
                  <p className="text-[12px] text-[#7A8B94] font-light font-sans max-w-[220px] mb-8 leading-relaxed">
                    Instantly sync with our representative regarding slot availability and customized clinical paths.
                  </p>
                </div>
                <button 
                  onClick={() => triggerToast("Virtual live representative assistant activated. Reply waiting on lower dashboard.")}
                  className="px-8 py-3 bg-[#4c737e] hover:bg-[#34535c] text-white font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Chat us
                </button>
              </div>

              {/* Card 2: Ticket Support */}
              <div className="bg-white p-8 pt-10 pb-8 shadow-[0_15px_45px_rgba(63,104,115,0.05)] text-center flex flex-col justify-between items-center border border-slate-100/50">
                <div className="flex flex-col items-center">
                  <div className="w-[56px] h-[56px] text-[#4d7580] mb-5 flex items-center justify-center bg-[#FAFDFD] rounded-full">
                    <Mail size={28} strokeWidth={1.2} />
                  </div>
                  <h3 className="font-serif text-[20px] font-normal text-slate-800 mb-3">Ticket Support</h3>
                  <p className="text-[12px] text-[#7A8B94] font-light font-sans max-w-[220px] mb-8 leading-relaxed">
                    Submit photographic dermal details or clinical reports privately to our board-certified dermatologists.
                  </p>
                </div>
                <button 
                  onClick={() => triggerToast("Secure inquiry ticket submitted. Our medical team is mapping your custom plan.")}
                  className="px-8 py-3 bg-[#4c737e] hover:bg-[#34535c] text-white font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Send Ticket
                </button>
              </div>

              {/* Card 3: Contact us */}
              <div className="bg-white p-8 pt-10 pb-8 shadow-[0_15px_45px_rgba(63,104,115,0.05)] text-center flex flex-col justify-between items-center border border-slate-100/50">
                <div className="flex flex-col items-center">
                  <div className="w-[56px] h-[56px] text-[#4d7580] mb-5 flex items-center justify-center bg-[#FAFDFD] rounded-full">
                    <HelpCircle size={28} strokeWidth={1.2} />
                  </div>
                  <h3 className="font-serif text-[20px] font-normal text-slate-800 mb-3">Contact us</h3>
                  <p className="text-[12px] text-[#7A8B94] font-light font-sans max-w-[220px] mb-8 leading-relaxed">
                    Call our elegant Beverly Hills front-desk directly to handle VIP appointments or custom treatment questions.
                  </p>
                </div>
                <button 
                  onClick={() => triggerToast(`Connecting direct receptionist secure hotline line: ${cmsData.contact.phone}`)}
                  className="px-8 py-3 bg-[#4c737e] hover:bg-[#34535c] text-white font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Call us
                </button>
              </div>

            </div>
          </div>
        </section>


        {/* 5. WHY CHOOSE US with Symmetrical Leg Applying Lotion Picture */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              
              {/* Left Image: Leg Care with sticker experience stamp */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
                <div className="relative w-full max-w-[480px] aspect-[4/4] min-h-[425px]">
                  
                  {/* Leg care image */}
                  <div className="absolute top-0 left-0 w-[90%] h-[90%] overflow-hidden bg-[#FAFDFD]">
                    <img 
                      src={spaLegUrl} 
                      alt="Leg massage hydration beauty treatment room" 
                      className="w-full h-full object-cover select-none"
                    />
                  </div>

                  {/* Stamp experience badge bottom-left */}
                  <div className="absolute bottom-0 left-[2%] bg-white p-5 pr-7 shadow-2xl border border-slate-100 flex items-center gap-4 max-w-[230px] z-20 rounded-none">
                    <span className="font-serif text-[44px] font-normal text-[#4d7580] leading-none">15+</span>
                    <p className="text-[10px] text-slate-700 font-bold leading-tight uppercase tracking-wider">
                      Years<br />Experience
                    </p>
                  </div>

                  {/* Background element */}
                  <div className="absolute right-0 top-[8%] w-[12%] h-[74%] bg-[#FAFDFD] -z-10" />
                </div>
              </div>

              {/* Right features column */}
              <div className="lg:col-span-6 text-left flex flex-col items-start justify-center">
                
                <span className="text-[#4D7580] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-3">
                  WHY CHOOSE US
                </span>
                
                <h2 className="text-3xl sm:text-[42px] font-serif font-light text-slate-800 leading-[1.12] mb-6">
                  Because it feels great in a glowing skin.
                </h2>

                <p className="text-[#7A8B94] font-sans text-sm sm:text-[15px] font-light leading-relaxed mb-10 max-w-[500px]">
                  Experience cosmetic treatments defined by absolute safety, tailored patient diagnostics, and continuous post-therapy support protocols.
                </p>

                {/* 3 checklists */}
                <div className="flex flex-col gap-6 w-full max-w-[520px]">
                  
                  {/* Safeties */}
                  <div className="flex gap-4 items-start select-none">
                    <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center shrink-0 text-[#4D7580] bg-[#FAFDFD]">
                      <Activity size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-slate-800 text-[18px] mb-1">
                        Safe Treatments
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                        Accredited natural components, FDA-vetted procedures, and sterilized conditions to ensure side-effect free solutions.
                      </p>
                    </div>
                  </div>

                  {/* Equipment */}
                  <div className="flex gap-4 items-start select-none">
                    <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center shrink-0 text-[#4D7580] bg-[#FAFDFD]">
                      <Shield size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-slate-800 text-[18px] mb-1">
                        Advanced Equipment & Facilities
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                        State-of-the-art diagnostic lasers, micro-infusion equipment, and clinical luxury suite environments.
                      </p>
                    </div>
                  </div>

                  {/* Help */}
                  <div className="flex gap-4 items-start select-none">
                    <div className="w-12 h-12 rounded-full border border-slate-100 flex items-center justify-center shrink-0 text-[#4D7580] bg-[#FAFDFD]">
                      <PhoneCall size={18} />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-slate-800 text-[18px] mb-1">
                        24/7 Premium Support
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#7A8B94] font-light leading-relaxed">
                        Round-the-clock priority guest communication line for immediate post-therapy queries.
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>


        {/* 6. Testimonial Section Carousels */}
        <section className="relative py-24 sm:py-32 bg-[#FAFDFD]/30 overflow-hidden flex flex-col justify-center items-center border-t border-b border-slate-100/40">
          
          {/* Subtle background overlay masks */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.04] pointer-events-none"
            style={{ 
              backgroundImage: `url(${testimonialBgUrl})`
            }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full flex flex-col items-center">
            
            {/* Spaced Header Title */}
            <div className="text-center flex flex-col items-center mb-10 select-none">
              <span className="text-[#4D7580] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 text-center block">
                TESTIMONIAL
              </span>
              <h2 className="text-3xl sm:text-[42px] font-serif font-light text-slate-800 leading-[1.12] tracking-tight text-center">
                What they say about us
              </h2>
            </div>

            {/* Quote Block with Navigation */}
            <div className="relative w-full max-w-3xl mx-auto px-10 sm:px-16 flex items-center justify-center min-h-[220px]">
              
              {/* Left Navigation chevron */}
              <button 
                onClick={handlePrevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-[#4d7580]/60 hover:text-[#4d7580] active:scale-90 p-2 transition-all transition-transform cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={36} strokeWidth={1} />
              </button>

              {/* Quote frame */}
              <div className="flex flex-col items-center text-center transition-all duration-300">
                
                <p className="font-sans italic text-[#5E737B] font-light text-[15px] sm:text-[17px] leading-[1.75] max-w-2xl text-center mb-8 px-2 sm:px-4">
                  &ldquo;&nbsp;{testimonials[activeTestimonial].quote}&nbsp;&rdquo;
                </p>

                {/* Rounded profile avatar frame */}
                <div className="w-[54px] h-[54px] rounded-full overflow-hidden border border-slate-100 shadow-sm mb-3">
                  <img 
                    src={testimonials[activeTestimonial].avatar} 
                    alt={testimonials[activeTestimonial].author}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <h4 className="text-[#4d7580] font-sans font-medium text-xs sm:text-[14px] tracking-wide mb-1">
                  {testimonials[activeTestimonial].author}
                </h4>
                
                <p className="text-slate-400 font-sans text-[11px] font-light tracking-widest uppercase">
                  {testimonials[activeTestimonial].role}
                </p>
                
              </div>

              {/* Right Navigation chevron */}
              <button 
                onClick={handleNextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#4d7580]/60 hover:text-[#4d7580] active:scale-90 p-2 transition-all transition-transform cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight size={36} strokeWidth={1} />
              </button>

            </div>

            {/* Slide Indicator circles */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeTestimonial 
                      ? "bg-[#4D7580] w-6" 
                      : "bg-[#E1ECEF] w-2"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </section>


        {/* 7. Bottom Call-To-Action Banner: "Get Free Consultation With Our Experts" */}
        <section className="relative w-full flex flex-col items-center justify-center text-center px-6 py-28 select-none bg-slate-900 text-white">
          
          {/* Cover image backdrop of smiling model */}
          <div className="absolute inset-0 z-0">
            <img 
              src={consultHeroUrl} 
              alt="Consultation skin glow profile" 
              className="w-full h-full object-cover brightness-[0.40] contrast-[1.02]"
              referrerPolicy="no-referrer"
            />
            {/* Multiply tint overlays matching exact clinical visual values */}
            <div className="absolute inset-0 bg-slate-900/35 z-10" />
            <div className="absolute inset-0 bg-[#16272C]/80 mix-blend-multiply z-10" />
          </div>

          <div className="relative z-20 max-w-3xl flex flex-col items-center">
            
            <h2 className="font-serif text-[32px] sm:text-[46px] tracking-wide font-light text-white mb-4 leading-tight">
              Get Free Consultation With Our Experts
            </h2>

            <p className="text-sm text-slate-200/95 font-light leading-relaxed max-w-xl mb-10 text-center">
              Not sure which treatment model is best? Connect with our skin specialists today to build a tailored plan for your aesthetic requirements.
            </p>

            <button 
              onClick={handleConsultClick}
              className="px-10 py-4 bg-[#4c737e] hover:bg-[#34535c] text-white transition-all font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer shadow-lg rounded-none"
            >
              Consult Now!
            </button>

          </div>
        </section>

      </div>
    );
  }

  // ==================== Inline Context Treatment Grid Mode ====================
  return (
    <section id="services" className="py-24 bg-[#FAFDFD]/50 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 text-center">
        
        <span className="text-[#4D7580] font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4 block">
          WHAT WE OFFER
        </span>
        <h2 className="text-3xl sm:text-[44px] font-serif font-light text-slate-800 tracking-tight leading-normal mb-16 max-w-2xl mx-auto">
          Smile with the reflection of the<br />glow.
        </h2>

        {/* Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerCards.map((card, idx) => (
            <div 
              key={idx}
              className="bg-white hover:bg-[#F3F9FA] p-8 py-10 text-center flex flex-col items-center justify-start border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_45px_rgba(63,104,115,0.05)] transition-all duration-300 rounded-none group"
            >
              {/* Subtle vector template */}
              <div className="mb-6 transform group-hover:scale-105 transition-transform duration-300">
                {card.icon}
              </div>

              {/* Title links */}
              <h3 className="font-serif text-[20px] font-normal text-slate-800 mb-3 tracking-wide">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-[#7A8B94] font-light leading-relaxed font-sans max-w-[270px] mb-8">
                {card.description}
              </p>

              <button
                onClick={() => onSelectServiceToBook(card.title)}
                className="mt-auto px-6 py-2 border border-slate-200 hover:border-[#4d7580] text-slate-700 hover:text-white hover:bg-[#4d7580] font-sans text-[11px] font-semibold tracking-widest uppercase transition-all"
              >
                Book Treatment
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
