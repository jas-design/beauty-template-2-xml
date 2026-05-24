import React, { useState } from "react";
import { MapPin, Mail, Phone, Send, Check } from "lucide-react";
import { CMSData } from "../types";

interface ContactUsProps {
  cmsData: CMSData;
}

export default function ContactUs({ cmsData }: ContactUsProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aesthetic client validation
    if (!formData.name || !formData.email || !formData.message) {
      triggerToast("Please fill in all mandatory fields so we can reach you.");
      return;
    }

    // Dynamic success state
    setIsSubmitted(true);
    triggerToast(`Thank you, ${formData.name}. Your inquiry has been secured. Our team will contact you shortly.`);
    
    // Clear form
    setTimeout(() => {
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
      setIsSubmitted(false);
    }, 5000);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Static images matching palm foliage backdrops in the luxury attached layout
  const leftFoliageUrl = "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?q=80&w=800";
  const rightFoliageUrl = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800";

  return (
    <div id="contact-us-page-root" className="bg-white text-slate-700 min-h-screen font-sans select-none overflow-hidden relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1e343a] text-white py-4 px-6 rounded-none shadow-2xl border border-white/10 animate-fade-in flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <p className="text-xs font-sans tracking-wide">{toastMessage}</p>
        </div>
      )}

      {/* 1. Header Hero Banner (Matches Services page's beautiful height and style!) */}
      <section className="bg-white py-28 relative overflow-hidden text-center border-b border-slate-100/40">
        {/* Subtle nature backdrop slice overlay representation */}
        <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none">
          <img 
            src={"https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1600"} 
            alt="Soft natural background layout" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Gradient to smooth out image blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/70 pointer-events-none z-0" />
        
        {/* Centered Typography layout */}
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h1 className="font-serif text-[46px] sm:text-[58px] font-light text-slate-800 tracking-tight leading-none mb-4">
            Contact Us
          </h1>
          <p className="font-serif text-lg sm:text-[22px] font-light text-[#7A8B94] tracking-normal italic">
            Get in touch and let us know how we can help.
          </p>
        </div>
      </section>

      {/* 2. Main Double-Column Layout (Get in Touch & Send Message) */}
      <section className="py-20 sm:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            
            {/* Left Column: Get in touch */}
            <div className="lg:col-span-5 text-left flex flex-col items-start justify-start">
              <h2 className="text-[34px] sm:text-[40px] font-serif font-light text-slate-800 leading-tight mb-4 select-none">
                Get in touch
              </h2>
              
              {/* Beautiful professional skin-care text replacing lorem */}
              <p className="text-[#7A8B94] font-sans text-sm sm:text-[15px] font-light leading-relaxed mb-6 max-w-[460px]">
                Whether you have questions about our bespoke clinical procedures, want to map a tailored epidermal rejuvenation routine, or desire priority booking support, our board-certified concierge desk is at your service.
              </p>

              {/* Minimalist Divider Line */}
              <div className="w-full border-t border-slate-100 my-6"></div>

              {/* Contact Information List with Delicate Round Circle Outlines */}
              <div className="space-y-8 w-full mt-2">
                
                {/* Location Item */}
                <div id="contact-detail-location" className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-[#3F6873] text-[20px] mb-1 leading-normal">
                      Location
                    </h4>
                    <p className="text-sm text-[#7A8B94] font-light leading-relaxed">
                      Jalan Cempaka Wangi No 22<br />
                      Jakarta - Indonesia
                    </p>
                  </div>
                </div>

                {/* Email Item */}
                <div id="contact-detail-email" className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <Mail size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-[#3F6873] text-[20px] mb-1 leading-normal">
                      Email us
                    </h4>
                    <p className="text-sm text-[#7A8B94] font-light leading-relaxed">
                      support@yourdomain.tld<br />
                      hello@yourdomain.tld
                    </p>
                  </div>
                </div>

                {/* Phone/Call Item */}
                <div id="contact-detail-call" className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full border border-[#E5EFF0] flex items-center justify-center shrink-0 text-[#3F6873] bg-[#FAFDFD]">
                    <Phone size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-[#3F6873] text-[20px] mb-1 leading-normal">
                      Call us
                    </h4>
                    <p className="text-sm text-[#7A8B94] font-light leading-relaxed">
                      Phone : +6221.2002.2012<br />
                      Fax : +6221.2002.2013
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Send a message (Inside beautiful Light Pastel Blue-Teal Card) */}
            <div className="lg:col-span-7">
              <div className="bg-[#F3F9FA] p-8 sm:p-12 lg:p-14 rounded-none border border-slate-100/10 flex flex-col justify-start">
                
                <h2 className="text-[34px] sm:text-[40px] font-serif font-light text-slate-800 leading-tight mb-4 text-left select-none">
                  Send a message
                </h2>

                {/* Elegant non-lorem text replacing copy */}
                <p className="text-[#7A8B94] font-sans text-sm font-light leading-relaxed mb-8 text-left max-w-xl">
                  Connect with our clinical cosmetic coordinators. Kindly fill in your details below and we will reach out immediately to arrange your consultation.
                </p>

                {/* Crisp validation state */}
                {isSubmitted ? (
                  <div className="bg-white border border-emerald-100 p-8 text-center text-slate-700 font-sans tracking-wide animate-fade-in flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Check size={20} />
                    </div>
                    <h4 className="font-serif text-lg text-slate-800">Message Delivered Successfully</h4>
                    <p className="text-xs text-[#7A8B94] font-light leading-relaxed max-w-sm">
                      Our board-certified staff is processing your dermal inquiry. We look forward to welcome you.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                    
                    {/* Grid columns: Name and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs text-[#4D7580] font-sans font-semibold uppercase tracking-wider">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Name"
                          className="w-full bg-white px-4 py-3 border border-slate-200/50 text-slate-800 placeholder-slate-400 font-sans text-sm focus:outline-none focus:border-[#4d7580] transition-colors rounded-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs text-[#4D7580] font-sans font-semibold uppercase tracking-wider">
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone"
                          className="w-full bg-white px-4 py-3 border border-slate-200/50 text-slate-800 placeholder-slate-400 font-sans text-sm focus:outline-none focus:border-[#4d7580] transition-colors rounded-none"
                        />
                      </div>
                    </div>

                    {/* Full row: Email address */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs text-[#4D7580] font-sans font-semibold uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                        className="w-full bg-white px-4 py-3 border border-slate-200/50 text-slate-800 placeholder-slate-400 font-sans text-sm focus:outline-none focus:border-[#4d7580] transition-colors rounded-none"
                      />
                    </div>

                    {/* Full row: Message text */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs text-[#4D7580] font-sans font-semibold uppercase tracking-wider">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Message"
                        className="w-full bg-white p-4 border border-slate-200/50 text-slate-800 placeholder-slate-400 font-sans text-sm focus:outline-none focus:border-[#4d7580] transition-colors rounded-none resize-none"
                      />
                    </div>

                    {/* Symmetrical Mail-icon Send Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-8 py-3.5 bg-[#4c737e] hover:bg-[#34535c] text-white font-sans text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer flex items-center gap-3 rounded-none shadow-md group"
                      >
                        <Send size={13} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Send Message
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Complete London Eye Google Maps Embed Section with custom floating card styling */}
      <section className="relative w-full h-[480px] sm:h-[540px] border-t border-b border-[#E5EFF0] overflow-hidden select-none">
        
        {/* Interactive Google Map centered exactly on London Eye as requested */}
        <iframe
          title="The London Eye Clinic Map Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.5404230504445!2d-0.1219584!3d51.503324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sThe%20London%20Eye!5e0!3m2!1sen!2suk!4v1716382000000!5m2!1sen!2suk"
          className="w-full h-full border-0 grayscale-[0.10] contrast-[1.01]"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Floating Google Maps Location Overlay Card strictly replicating the image aesthetic */}
        <div className="absolute top-6 left-6 z-20 bg-white shadow-[0_12px_35px_rgba(0,0,0,0.12)] border border-slate-100 p-5 max-w-[340px] text-left rounded-none font-sans">
          
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-[17px] font-sans font-bold text-slate-800 leading-tight">
                London Eye
              </h3>
              <p className="text-[11px] text-[#7A8B94] mt-0.5 select-all">
                Riverside Building, County Hall, London<br />
                SE1 7PB, Reino Unido
              </p>
            </div>
            
            {/* Action buttons links matching Google UI */}
            <a 
              href="https://maps.google.com/?q=The+London+Eye" 
              target="_blank" 
              rel="noreferrer" 
              className="text-[#4D7580] hover:text-[#34535c] text-xs font-semibold flex items-center gap-1 bg-[#F4FAF9] px-2.5 py-1.5 shrink-0 hover:bg-[#E5EFF0] transition-colors"
            >
              <span className="text-[10px] uppercase tracking-wide">View</span>
            </a>
          </div>

          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 text-xs">
            <span className="font-semibold text-amber-500">4.5</span>
            <div className="flex text-amber-400">
              <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-slate-200">★</span>
            </div>
            <span className="text-[#99AAB4] text-[11px] font-light">(200,633 reviews)</span>
          </div>

        </div>

      </section>

    </div>
  );
}
