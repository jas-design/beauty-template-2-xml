import React from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { CMSData } from "../types";

interface FooterProps {
  cmsData: CMSData;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ cmsData, setActiveTab }: FooterProps) {
  
  const handleNavigationAndScroll = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer 
      id="neermala-footer" 
      className="bg-[#F5FBFB] text-slate-500 pt-24 pb-12 font-sans select-none border-t border-slate-100/40"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Four grid columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
          
          {/* Column 1: Logo, slogan and social icons */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <div className="flex items-center gap-4 mb-6 select-none cursor-pointer" onClick={() => handleNavigationAndScroll("home")}>
              {/* Pixel-perfect symmetrical nesting 4-petal floral geometric SVG */}
              <svg 
                viewBox="0 0 100 100" 
                className="w-12 h-12 text-[#3F6873]" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {/* Outer larger elegant loops */}
                <path d="M50 50 C20 20, 20 80, 50 50" />
                <path d="M50 50 C80 20, 80 80, 50 50" />
                <path d="M50 50 C20 20, 80 20, 50 50" />
                <path d="M50 50 C20 80, 80 80, 50 50" />
                
                {/* Inner smaller intersecting floral lines */}
                <path d="M50 50 C30 15, 70 15, 50 50" strokeWidth="0.8" />
                <path d="M50 50 C30 85, 70 85, 50 50" strokeWidth="0.8" />
                <path d="M50 50 C15 30, 15 70, 50 50" strokeWidth="0.8" />
                <path d="M50 50 C85 30, 85 70, 50 50" strokeWidth="0.8" />
                
                {/* Minimal center ring */}
                <circle cx="50" cy="50" r="10" strokeWidth="0.8" strokeDasharray="1 1" />
                <circle cx="50" cy="50" r="4" strokeWidth="1" />
              </svg>

              <span className="font-serif text-[34px] sm:text-[36px] font-normal text-slate-950 tracking-wide leading-none">
                neermala
              </span>
            </div>

            <p className="text-[#7A8B94] font-sans font-light text-sm sm:text-[15px] leading-relaxed mb-8 text-left max-w-sm">
              Experience standard-setting results and ultimate relaxation in our premium clinics. We combine advanced biological science with peaceful botanical elements to restore your glowing skin.
            </p>

            {/* Social media icons on a flat square cyan/teal background */}
            <div className="flex items-center gap-3">
              <a 
                href="#facebook" 
                aria-label="Facebook"
                className="w-[38px] h-[38px] bg-[#E5EFF0] text-[#3F6873] hover:bg-[#3F6873] hover:text-white transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
              >
                <Facebook size={16} strokeWidth={2} />
              </a>
              <a 
                href="#instagram" 
                aria-label="Instagram"
                className="w-[38px] h-[38px] bg-[#E5EFF0] text-[#3F6873] hover:bg-[#3F6873] hover:text-white transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
              >
                <Instagram size={16} strokeWidth={2} />
              </a>
              <a 
                href="#twitter" 
                aria-label="Twitter"
                className="w-[38px] h-[38px] bg-[#E5EFF0] text-[#3F6873] hover:bg-[#3F6873] hover:text-white transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
              >
                <Twitter size={16} strokeWidth={2} />
              </a>
              <a 
                href="#youtube" 
                aria-label="Youtube"
                className="w-[38px] h-[38px] bg-[#E5EFF0] text-[#3F6873] hover:bg-[#3F6873] hover:text-white transition-all duration-300 flex items-center justify-center rounded-none cursor-pointer"
              >
                <Youtube size={16} strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Column 2: Services list */}
          <div className="lg:col-span-2 lg:col-start-6 flex flex-col items-start text-left">
            <h3 className="font-serif text-[28px] sm:text-[30px] font-light text-slate-800 mb-6 tracking-normal">
              Services
            </h3>
            <ul className="space-y-4 flex flex-col items-start">
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Face Treatment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Manicure
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Lips Treatment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Padicure
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Filler & Botox
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("services")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Body Care
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h3 className="font-serif text-[28px] sm:text-[30px] font-light text-slate-800 mb-6 tracking-normal">
              Support
            </h3>
            <ul className="space-y-4 flex flex-col items-start">
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("contact")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("contact")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Send Ticket
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    handleNavigationAndScroll("home");
                    setTimeout(() => {
                      const faqEl = document.getElementById("faq");
                      if (faqEl) faqEl.scrollIntoView({ behavior: "smooth" });
                    }, 400);
                  }} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("contact")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Contact us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("blog")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Forum
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Company link list */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h3 className="font-serif text-[28px] sm:text-[30px] font-light text-slate-800 mb-6 tracking-normal">
              Company
            </h3>
            <ul className="space-y-4 flex flex-col items-start">
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("about")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  About us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("about")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Leadership
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("about")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Careers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("blog")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  News & Article
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigationAndScroll("about")} 
                  className="font-sans font-light text-sm sm:text-[15px] text-[#7A8B94] hover:text-[#3F6873] transition-colors duration-300 cursor-pointer text-left"
                >
                  Legal Notice
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Separating Border line */}
        <div className="border-t border-[#E5EFF0] mt-16 pb-8"></div>

        {/* Bottom copyright row exact matching image */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs sm:text-[13px] text-[#7A8B94] font-sans font-light gap-4 text-left">
          
          <p className="leading-relaxed">
            Copyright © 2026 Neermala, All rights reserved. Powered by MoxCreative.
          </p>

          <div className="flex items-center gap-6">
            <a href="#terms" className="hover:text-[#3F6873] transition-colors duration-300">
              Term of use
            </a>
            <a href="#privacy" className="hover:text-[#3F6873] transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#cookie" className="hover:text-[#3F6873] transition-colors duration-300">
              Cookie Policy
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
