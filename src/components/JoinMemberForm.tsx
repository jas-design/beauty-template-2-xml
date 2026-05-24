import React, { useState } from "react";
import { Check, Calendar } from "lucide-react";
import { CMSData } from "../types";

interface JoinMemberFormProps {
  cmsData: CMSData;
}

export default function JoinMemberForm({ cmsData }: JoinMemberFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    dob: "",
    sex: "Female",
    city: "",
    address: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please enter at least your Name, Phone and Email to register.");
      return;
    }

    // Save newly registered member into local records database
    const existing = localStorage.getItem("neermala_registered_members");
    const members = existing ? JSON.parse(existing) : [];
    members.unshift({
      ...formData,
      id: "MBR-" + Math.floor(100000 + Math.random() * 900000),
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("neermala_registered_members", JSON.stringify(members));

    setIsSubmitted(true);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      dob: "",
      sex: "Female",
      city: "",
      address: ""
    });
    setIsSubmitted(false);
  };

  const perks = [
    {
      title: "Discount up to 25% for member",
      description: "Enjoy 25% priority discounts on skin therapy packages, premium skincare supplements, and VIP clinic visits.",
      icon: (
        <svg viewBox="0 0 64 64" className="w-8 h-8 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Direct match tag/coupon code icon path */}
          <path d="M12 32L32 12H52V32L32 52L12 32Z" />
          <path d="M42 22H42.01" strokeWidth="2" />
          <path d="M26 26L38 38" />
          <path d="M38 26L26 38" strokeDasharray="1.5 1.5" />
        </svg>
      )
    },
    {
      title: "Free Consultations",
      description: "Connect immediately with our certified medical dermatologists for advice and custom health mapping.",
      icon: (
        <svg viewBox="0 0 64 64" className="w-8 h-8 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Question bubble circle arrow combo */}
          <circle cx="32" cy="32" r="20" />
          <path d="M32 24C34.5 24 36 25.5 36 27.5C36 29.5 34.5 30.5 33.5 32.5V35" />
          <circle cx="32" cy="39" r="1" fill="currentColor" stroke="none" />
          {/* Soft outer dynamic arc matching mockup */}
          <path d="M47 17C51 21.5 53 26.5 53 32C53 43.5 43.5 53 32 53" opacity="0.4" />
        </svg>
      )
    },
    {
      title: "Easy access your test results",
      description: "Directly retrieve your diagnostic laboratory sheets, cell reports, and therapy photos from our secure VIP portal.",
      icon: (
        <svg viewBox="0 0 64 64" className="w-8 h-8 text-[#3F6873]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Document card/folder with a search lens and dynamic plus sign */}
          <rect x="14" y="14" width="36" height="36" rx="4" />
          <line x1="20" y1="22" x2="44" y2="22" />
          <line x1="20" y1="30" x2="36" y2="30" />
          <line x1="20" y1="38" x2="30" y2="38" />
          <circle cx="42" cy="42" r="6" />
          <line x1="47" y1="47" x2="52" y2="52" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="join-member-form" 
      className="py-24 bg-[#E5EFF0] w-full relative overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* White Card container on the left */}
          <div className="lg:col-span-6 w-full relative">
            <div className="bg-white rounded-[24px] p-8 sm:p-10 md:p-12 shadow-[0_15px_50px_rgba(63,104,115,0.06)] border border-slate-100/60 relative overflow-hidden text-left">
              
              {isSubmitted ? (
                /* Interactive elegant registration success screen */
                <div className="py-12 text-center animate-fade-in flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#E5EFF0] text-[#3F6873] flex items-center justify-center mb-6">
                    <Check className="w-8 h-8 animate-bounce" strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl font-serif text-slate-800 mb-3">Welcome to Neermala VIP</h3>
                  <p className="text-[#7A8B94] font-sans font-light text-sm max-w-sm mb-8 leading-relaxed">
                    Check your email inbox shortly. Your lifetime medical profile and member ID have been activated in Neermala's local CRM.
                  </p>
                  <button 
                    onClick={handleReset}
                    className="border border-[#4D6D75] text-[#4D6D75] hover:bg-[#4D6D75] hover:text-white font-sans text-xs font-semibold uppercase tracking-wider py-3.5 px-8 transition-all duration-300 rounded-none cursor-pointer"
                  >
                    Register another member
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col text-left">
                      <label htmlFor="mbr-name" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        Name
                      </label>
                      <input 
                        type="text" 
                        id="mbr-name"
                        name="name"
                        required
                        placeholder="Name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-[#F3F7F8] placeholder-slate-400 font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <label htmlFor="mbr-phone" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        Phone
                      </label>
                      <input 
                        type="tel" 
                        id="mbr-phone"
                        name="phone"
                        required
                        placeholder="Phone" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-[#F3F7F8] placeholder-slate-400 font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & DOB */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col text-left">
                      <label htmlFor="mbr-email" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        Email
                      </label>
                      <input 
                        type="email" 
                        id="mbr-email"
                        name="email"
                        required
                        placeholder="Email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-[#F3F7F8] placeholder-slate-400 font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800"
                      />
                    </div>
                    <div className="flex flex-col text-left relative">
                      <label htmlFor="mbr-dob" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        Date of Birth
                      </label>
                      <div className="relative w-full">
                        <input 
                          type="date" 
                          id="mbr-dob"
                          name="dob"
                          value={formData.dob}
                          onChange={handleInputChange}
                          className="w-full bg-[#F3F7F8] font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800 pr-10"
                        />
                        <Calendar size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Sex & City */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col text-left">
                      <label htmlFor="mbr-sex" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        Sex
                      </label>
                      <select 
                        id="mbr-sex"
                        name="sex"
                        value={formData.sex}
                        onChange={handleInputChange}
                        className="w-full bg-[#F3F7F8] font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800 appearance-none cursor-pointer"
                        style={{
                          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='%2364748B' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>\")",
                          backgroundPosition: "right 12px center",
                          backgroundRepeat: "no-repeat",
                          backgroundSize: "20px"
                        }}
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="flex flex-col text-left">
                      <label htmlFor="mbr-city" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                        City
                      </label>
                      <input 
                        type="text" 
                        id="mbr-city"
                        name="city"
                        placeholder="City" 
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full bg-[#F3F7F8] placeholder-slate-400 font-sans text-sm px-4 py-3.5 rounded-none outline-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Row 4: Address */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="mbr-address" className="text-slate-900 font-sans text-xs font-semibold mb-2.5">
                      Address
                    </label>
                    <textarea 
                      id="mbr-address"
                      name="address"
                      rows={3}
                      placeholder="Address" 
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-[#F3F7F8] placeholder-slate-400 font-sans text-sm px-4 py-3.5 rounded-none outline-none resize-none focus:bg-white focus:ring-1 focus:ring-[#4D6D75] transition-all text-slate-800"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full bg-[#4D6D75] hover:bg-[#3D575E] text-white font-sans text-xs font-semibold uppercase tracking-[0.15em] py-4 rounded-none transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer block text-center"
                    >
                      Join Member
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

          {/* Texts block & list on the right */}
          <div className="lg:col-span-6 text-left lg:pl-10 flex flex-col justify-center h-full">
            
            {/* Prata Serif title */}
            <h2 className="text-3xl sm:text-[40px] md:text-[44px] font-serif font-light text-slate-900 leading-[1.12] mb-6 text-left tracking-normal">
              Start your day with more confidence.
            </h2>

            {/* Custom gray-teal description */}
            <p className="text-[#5E737B] font-sans font-light text-sm leading-relaxed mb-10 max-w-xl text-left">
              Access clinical priority bookings, member-priority consultations, and tailored dermal diagnostics by establishing your VIP profile with us today.
            </p>

            {/* List items with elegant circular icons */}
            <div className="space-y-8">
              {perks.map((perk, index) => (
                <div key={index} className="flex gap-5 items-start">
                  {/* Circular thin logo wrapper container */}
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border border-slate-100 shadow-sm shrink-0 select-none">
                    {perk.icon}
                  </div>

                  {/* Descriptive text block with Prata serif headings */}
                  <div className="text-left">
                    <h3 className="font-serif text-[#1C2C30] text-lg sm:text-[19px] font-normal mb-1.5 tracking-wide">
                      {perk.title}
                    </h3>
                    <p className="text-[#7A8B94] font-sans font-light text-xs sm:text-[13px] leading-relaxed max-w-md">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Floating Status Toast overlay */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B3238] text-white rounded-none p-5 shadow-2xl flex items-center gap-3 border border-white/10 animate-fade-in text-left max-w-md">
          <div className="w-7 h-7 rounded-none bg-[#3F6873]/20 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-[#A8D3DA]" />
          </div>
          <p className="text-xs font-sans font-light leading-relaxed text-[#ECF7F9]">
            VIP Membership Profile successfully established. Check your digital dashboard!
          </p>
        </div>
      )}

    </section>
  );
}
