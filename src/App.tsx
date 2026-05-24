import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, Mail, MapPin, Calendar, Clock, Laptop, Star, Sparkles, Check, Heart, ShieldCheck, ChevronRight } from "lucide-react";

// Components imports
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Partners from "./components/Partners";
import Services from "./components/Services";
import ContactUs from "./components/ContactUs";
import BookingForm from "./components/BookingForm";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Gallery from "./components/Gallery";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import AdminCMS from "./components/AdminCMS";
import WhyChooseUs from "./components/WhyChooseUs";
import WhyChooseUsDetails from "./components/WhyChooseUsDetails";
import WhatWeOffer from "./components/WhatWeOffer";
import FreeConsultation from "./components/FreeConsultation";
import HowItWorks from "./components/HowItWorks";
import JoinMember from "./components/JoinMember";
import JoinMemberForm from "./components/JoinMemberForm";
import NeedMoreHelp from "./components/NeedMoreHelp";

// Data & types
import { CMSData, Appointment } from "./types";
import { getSavedCMSData, saveCMSData, INITIAL_CMS_DATA } from "./data/cmsData";

export default function App() {
  const [cmsData, setCmsData] = useState<CMSData>(INITIAL_CMS_DATA);
  const [activeTab, setActiveTab] = useState<string>("home");
  const [preSelectedService, setPreSelectedService] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Show simulated WhatsApp overlay
  const [showWhatsAppOverlay, setShowWhatsAppOverlay] = useState(false);

  // Sync scroll percentage indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hydrate local storage: load CMS and default appointments
  useEffect(() => {
    // 1. Get saved dynamic CMS data
    setCmsData(getSavedCMSData());

    // 2. Load CRM appointments
    const storedAppts = localStorage.getItem("neermala_appts");
    if (storedAppts) {
      try {
        setAppointments(JSON.parse(storedAppts));
      } catch (e) {
        setAppointments([]);
      }
    } else {
      // Pre-populate with realistic $15k med spa clients to instantly showcase fully working CRM!
      const initialClients: Appointment[] = [
        {
          id: "APT-194098",
          clientName: "Sophia Miller",
          clientEmail: "sophia.m@beverlyskin.com",
          clientPhone: "+1 (310) 902-8821",
          dateOfBirth: "1992-04-18",
          gender: "Female",
          city: "Beverly Hills",
          address: "9354 Wilshire Blvd, Beverly Hills, CA 90212",
          selectedService: "Botox & Fillers",
          selectedDate: "2026-06-02",
          selectedTime: "11:30 AM",
          status: "confirmed",
          createdAt: new Date().toISOString()
        },
        {
          id: "APT-772920",
          clientName: "Clara Vance",
          clientEmail: "clara.vance@vancestyle.com",
          clientPhone: "+1 (213) 555-0199",
          dateOfBirth: "1988-11-23",
          gender: "Female",
          city: "Los Angeles",
          address: "472 Sunset Boulevard, West Hollywood, CA 90069",
          selectedService: "HydraFacial Deluxe",
          selectedDate: "2026-05-28",
          selectedTime: "02:30 PM",
          status: "confirmed",
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem("neermala_appts", JSON.stringify(initialClients));
      setAppointments(initialClients);
    }
  }, []);

  // Update CMS data dynamically and repaint
  const handleUpdateCMS = (updated: CMSData) => {
    setCmsData(updated);
    saveCMSData(updated);
  };

  const handleResetCMS = () => {
    if (window.confirm("Restore factory database defaults? All custom text, color choices, and custom-added services will reset.")) {
      setCmsData(INITIAL_CMS_DATA);
      saveCMSData(INITIAL_CMS_DATA);
      location.reload();
    }
  };

  // Appointment Actions
  const handleNewBookingCreated = (appt: Appointment) => {
    setAppointments(prev => [appt, ...prev]);
  };

  const handleRemoveAppointment = (id: string) => {
    const updated = appointments.filter(a => a.id !== id);
    setAppointments(updated);
    localStorage.setItem("neermala_appts", JSON.stringify(updated));
  };

  // Select service to book flow (conversion optimizer)
  const handleSelectServiceToBook = (serviceName: string) => {
    setPreSelectedService(serviceName);
    // Switch view to Home where the primary checkout form is embedded, or direct to Booking tab
    setActiveTab("home");
    setTimeout(() => {
      const element = document.getElementById("join-member-form");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);
  };

  const handleScrollToBooking = () => {
    setActiveTab("home");
    setTimeout(() => {
      const element = document.getElementById("join-member-form");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);
  };

  return (
    <div 
      className="min-h-screen text-slate-800 transition-all font-sans relative"
      style={{ 
        backgroundColor: cmsData.colors.background,
        color: cmsData.colors.text 
      }}
    >
      {/* Sticky navigation */}
      <Navbar 
        cmsData={cmsData}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={handleScrollToBooking}
        scrollProgress={scrollProgress}
      />

      {/* Floating simulated WhatsApp bubble (bottom left) */}
      <div id="whatsapp-widget" className="fixed bottom-6 left-6 z-50">
        {!showWhatsAppOverlay ? (
          <button
            onClick={() => setShowWhatsAppOverlay(true)}
            className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] hover:scale-105 active:scale-95 text-white rounded-full flex items-center justify-center shadow-xl transition-all cursor-pointer relative"
          >
            <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20 pointer-events-none" />
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
              <path d="M12.012 2c-5.506 0-9.97 4.46-9.97 9.963 0 1.76.457 3.475 1.326 4.988l-1.41 5.15 5.27-1.38c1.456.794 3.09 1.213 4.78 1.213 5.507 0 9.97-4.46 9.97-10.016 0-2.69-1.045-5.216-2.92-7.098C17.21 3.045 14.697 2 12.012 2zm6.1 14.004c-.267.75-1.543 1.365-2.126 1.453-.5.076-1.15.145-3.354-.77-2.816-1.17-4.634-4.04-4.774-4.228-.14-.187-1.134-1.51-1.134-2.88 0-1.373.72-2.043.974-2.31.255-.268.555-.335.74-.335.183 0 .368.001.528.008.167.008.39-.063.61.464.226.54.772 1.884.84 2.02.067.14.11.3.02.484-.093.184-.138.3-.277.464-.14.164-.29.366-.414.492-.14.14-.286.294-.12.58.167.285.742 1.223 1.592 1.98.11.1.205.14.3.18.844.755 1.53.69 2.11.597.58-.093 1.8-.737 2.053-1.448.254-.712.254-1.323.178-1.448-.076-.126-.28-.19-.586-.342s-1.8-.888-2.08-.99c-.28-.103-.487-.156-.69.155-.2.312-.782 1.002-.96 1.208-.178.206-.356.23-.662.08-.306-.153-1.293-.477-2.46-1.52-1.1-1-1.5-1.48-1.748-1.89-.244-.41-.03-.63.174-.83.18-.18.4-.47.6-.7.2-.23.27-.393.4-.654.136-.262.07-.492-.03-.695-.1-.204-.84-2.02-1.15-2.775-.3-.726-.61-.627-.84-.638c-.215-.01-.46-.012-.7-.012-.24 0-.63.09-.96.446-.33.356-1.26 1.23-1.26 3.003 0 1.77 1.29 3.483 1.47 3.725.18.24 2.536 3.87 6.142 5.424 2.872 1.24 4.148 1.4 5.618 1.18.81-.12 2.502-1.026 2.853-1.97z" />
            </svg>
          </button>
        ) : (
          <div className="bg-white border rounded-[1.8rem] shadow-2xl p-5 w-72 text-left animate-slide-up overflow-hidden">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-3 bg-[#25D366] text-white p-4 -mx-5 -mt-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center relative">
                  <span className="font-bold text-xs">N</span>
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border border-[#25D366]" />
                </div>
                <div>
                  <h5 className="font-bold text-xs">Neermala Assistant</h5>
                  <p className="text-[9px] opacity-80">Typically replies instantly</p>
                </div>
              </div>
              <button onClick={() => setShowWhatsAppOverlay(false)} className="text-white hover:opacity-80 text-xs">
                ✕
              </button>
            </div>
            
            <p className="text-xs text-slate-500 font-light mb-4 leading-relaxed">
              Hello! Reach us on WhatsApp to clarify custom skincare concerns or bypass automated booking steps.
            </p>

            <a
              href="https://wa.me/18005559999?text=Hi%20Neermala!%20I%20would%20like%20to%20schedule%20a%20HydraFacial%20session%20with%20Elena."
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
                <path d="M12.012 2c-5.506 0-9.97 4.46-9.97 9.963 0 1.76.457 3.475 1.326 4.988l-1.41 5.15 5.27-1.38c1.456.794 3.09 1.213 4.78 1.213 5.507 0 9.97-4.46 9.97-10.016 0-2.69-1.045-5.216-2.92-7.098C17.21 3.045 14.697 2 12.012 2zm6.1 14.004c-.267.75-1.543 1.365-2.126 1.453-.5.076-1.15.145-3.354-.77-2.816-1.17-4.634-4.04-4.774-4.228-.14-.187-1.134-1.51-1.134-2.88 0-1.373.72-2.043.974-2.31.255-.268.555-.335.74-.335.183 0 .368.001.528.008.167.008.39-.063.61.464.226.54.772 1.884.84 2.02.067.14.11.3.02.484-.093.184-.138.3-.277.464-.14.164-.29.366-.414.492-.14.14-.286.294-.12.58.167.285.742 1.223 1.592 1.98.11.1.205.14.3.18.844.755 1.53.69 2.11.597.58-.093 1.8-.737 2.053-1.448.254-.712.254-1.323.178-1.448-.076-.126-.28-.19-.586-.342s-1.8-.888-2.08-.99c-.28-.103-.487-.156-.69.155-.2.312-.782 1.002-.96 1.208-.178.206-.356.23-.662.08-.306-.153-1.293-.477-2.46-1.52-1.1-1-1.5-1.48-1.748-1.89-.244-.41-.03-.63.174-.83.18-.18.4-.47.6-.7.2-.23.27-.393.4-.654.136-.262.07-.492-.03-.695-.1-.204-.84-2.02-1.15-2.775-.3-.726-.61-.627-.84-.638c-.215-.01-.46-.012-.7-.012-.24 0-.63.09-.96.446-.33.356-1.26 1.23-1.26 3.003 0 1.77 1.29 3.483 1.47 3.725.18.24 2.536 3.87 6.142 5.424 2.872 1.24 4.148 1.4 5.618 1.18.81-.12 2.502-1.026 2.853-1.97z" />
              </svg>
              Start Chat
            </a>
          </div>
        )}
      </div>

      {/* Main viewport Router */}
      <main className="transition-all duration-500">
        
        {activeTab === "home" && (
          <div className="animate-fade-in divide-y divide-transparent">
            {/* 1. Hero Block */}
            <Hero 
              cmsData={cmsData} 
              onOpenBooking={handleScrollToBooking} 
              onViewTreatments={() => {
                const element = document.getElementById("services");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* 2. Who We Are Story */}
            <About cmsData={cmsData} onOpenBooking={handleScrollToBooking} />
            <Partners />

            {/* 3. Why Choose Us benefits */}
            <WhyChooseUs cmsData={cmsData} onOpenBooking={handleScrollToBooking} />
            <WhyChooseUsDetails />
            <WhatWeOffer onSelectServiceToBook={handleSelectServiceToBook} />
            <FreeConsultation onOpenBooking={handleScrollToBooking} />

            {/* 5. How It Works - Step-by-Step interactive process */}
            <HowItWorks 
              cmsData={cmsData}
              onOpenConsultation={handleScrollToBooking}
              onOpenPricing={() => {
                const element = document.getElementById("pricing");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              onOpenServices={() => {
                const element = document.getElementById("services");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
            />

            {/* 6. Pricing signature membership plans */}
            <Pricing 
              cmsData={cmsData} 
              onSelectPlanToBook={handleSelectServiceToBook} 
              onConsultAI={() => {
                const launcher = document.getElementById("chat-launcher-bubble");
                if (launcher) launcher.click();
              }}
            />

            {/* Testimonials interactive reviews slider */}
            <Testimonials />

            {/* 9. Support channels (Need More Help) */}
            <NeedMoreHelp 
              cmsData={cmsData}
              onOpenChat={() => {
                const launcher = document.getElementById("chat-launcher-bubble");
                if (launcher) launcher.click();
              }}
              onOpenBooking={handleScrollToBooking}
            />

            {/* 7. Join Member organic double-images block */}
            <JoinMember cmsData={cmsData} onOpenBooking={handleScrollToBooking} />

            {/* Pixel-perfect registration / Membership checkout form section */}
            <JoinMemberForm cmsData={cmsData} />

          </div>
        )}

        {/* Separated Dedicated Sub-pages per customer requirement */}
        
        {activeTab === "about" && (
          <div className="pt-20 animate-fade-in">
            <About 
              cmsData={cmsData} 
              onOpenBooking={handleScrollToBooking} 
              isFullPage={true}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {activeTab === "services" && (
          <div className="pt-20 animate-fade-in">
            <Services 
              cmsData={cmsData} 
              onSelectServiceToBook={handleSelectServiceToBook} 
              isFullPage={true} 
            />
          </div>
        )}

        {activeTab === "pricing" && (
          <div className="pt-20 animate-fade-in">
            {/* Header Hero Banner (Matches Services page's beautiful height and style!) */}
            <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
              {/* Subtle nature backdrop slice overlay representation */}
              <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
                <img 
                  src={"https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1600"} 
                  alt="Soft natural background layout" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Gradient to smooth out image blending */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
              <div className="relative z-10 max-w-4xl mx-auto px-6">
                <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
                  Skin Memberships
                </h1>
                <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
                  Ensure predictable dermal hygiene, client-priority slot reservations, and exclusive partner product gifts.
                </p>
              </div>
            </section>
            <Pricing 
              cmsData={cmsData} 
              onSelectPlanToBook={handleSelectServiceToBook} 
              onConsultAI={() => {
                const launcher = document.getElementById("chat-launcher-bubble");
                if (launcher) launcher.click();
              }}
            />
          </div>
        )}

        {activeTab === "gallery" && (
          <div className="pt-20 animate-fade-in">
            {/* Header Hero Banner (Matches Services page's beautiful height and style!) */}
            <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
              {/* Subtle nature backdrop slice overlay representation */}
              <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
                <img 
                  src={"https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1600"} 
                  alt="Soft natural background layout" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Gradient to smooth out image blending */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
              <div className="relative z-10 max-w-4xl mx-auto px-6">
                <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
                  Proven Transformations
                </h1>
                <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
                  Witness true dermal transformations and pure biological repair and hydration histories.
                </p>
              </div>
            </section>
            <Gallery cmsData={cmsData} />
          </div>
        )}

        {activeTab === "blog" && (
          <div className="pt-20 animate-fade-in">
            {/* Header Hero Banner (Matches Services page's beautiful height and style!) */}
            <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
              {/* Subtle nature backdrop slice overlay representation */}
              <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
                <img 
                  src={"https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1600"} 
                  alt="Soft natural background layout" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Gradient to smooth out image blending */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
              <div className="relative z-10 max-w-4xl mx-auto px-6">
                <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
                  The Clinical Journal
                </h1>
                <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
                  Review dermatological reports, ingredient glossaries, and clean skincare tutorials by Dr. Evelyn Ross.
                </p>
              </div>
            </section>
            <Blog cmsData={cmsData} />
          </div>
        )}

        {activeTab === "contact" && (
          <div className="pt-20 animate-fade-in">
            <ContactUs cmsData={cmsData} />
          </div>
        )}

        {/* Live Admin Workspace board */}
        {activeTab === "admin" && (
          <div className="pt-20 animate-fade-in">
            <AdminCMS 
              cmsData={cmsData}
              onUpdateCMS={handleUpdateCMS}
              onResetCMS={handleResetCMS}
              appointments={appointments}
              onRemoveAppointment={handleRemoveAppointment}
            />
          </div>
        )}

      </main>

      {/* Floating AI Skincare chatbot virtual coordinator */}
      <AIChatbot cmsData={cmsData} />

      {/* Luxury Footer sitemap */}
      <Footer cmsData={cmsData} setActiveTab={setActiveTab} />
    </div>
  );
}
