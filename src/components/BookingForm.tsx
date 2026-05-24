import React, { useState, useEffect } from "react";
import { CheckCircle2, Mail, Phone, MapPin, Calendar, Clock, Sparkles, Star, ShieldCheck, Heart } from "lucide-react";
import { CMSData, Appointment } from "../types";

interface BookingFormProps {
  cmsData: CMSData;
  preSelectedService: string;
  onNewBookingCreated: (booking: Appointment) => void;
}

export default function BookingForm({ cmsData, preSelectedService, onNewBookingCreated }: BookingFormProps) {
  // Setup reactive form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    dob: "",
    gender: "Female",
    city: "Beverly Hills",
    address: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [successInfo, setSuccessInfo] = useState<Appointment | null>(null);
  const [simulatedEmailSent, setSimulatedEmailSent] = useState(false);

  // Set selected treatment if selected from services page deep link
  useEffect(() => {
    if (preSelectedService) {
      setFormData(prev => ({ ...prev, service: preSelectedService }));
      // Scroll to the booking form automatically if pre-selected
      const element = document.getElementById("booking-target");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [preSelectedService]);

  const timeSlots = [
    "09:00 AM", "10:30 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"
  ];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTimeSelect = (t: string) => {
    setFormData(prev => ({ ...prev, time: t }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      alert("Please provide your name, email, phone, appointment date, and pre-selected time slot.");
      return;
    }

    const newAppointment: Appointment = {
      id: "APT-" + Math.floor(100000 + Math.random() * 900000),
      clientName: formData.name,
      clientPhone: formData.phone,
      clientEmail: formData.email,
      dateOfBirth: formData.dob || "1994-06-15",
      gender: formData.gender,
      city: formData.city,
      address: formData.address || "Standard Beverly Hills Address",
      selectedService: formData.service || "HydraFacial Deluxe",
      selectedDate: formData.date,
      selectedTime: formData.time,
      notes: formData.notes,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    // Store in LocalStorage CRM simulation
    const existing = localStorage.getItem("neermala_appts");
    const list = existing ? JSON.parse(existing) : [];
    list.unshift(newAppointment);
    localStorage.setItem("neermala_appts", JSON.stringify(list));

    // Callback to App so Admin CRM lists it instantly
    onNewBookingCreated(newAppointment);

    setSuccessInfo(newAppointment);
    setBookingSuccess(true);

    // Trigger Simulated Email Confirmation sequence
    setTimeout(() => {
      setSimulatedEmailSent(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      dob: "",
      gender: "Female",
      city: "Beverly Hills",
      address: "",
      service: "",
      date: "",
      time: "",
      notes: ""
    });
    setBookingSuccess(false);
    setSuccessInfo(null);
    setSimulatedEmailSent(false);
  };

  return (
    <section id="booking-target" className="py-24 bg-gradient-to-t from-white to-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Animated layout swap for Success screen */}
        {bookingSuccess && successInfo ? (
          <div className="max-w-2xl mx-auto bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-8 text-center animate-fade-in relative overflow-hidden">
            <div 
              className="absolute top-0 inset-x-0 h-2" 
              style={{ backgroundColor: cmsData.colors.primary }}
            />
            
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-serif text-slate-900 mb-2">Your Glowing Skin is Scheduled!</h3>
            <p className="text-slate-500 font-light text-sm mb-6">
              Thank you, {successInfo.clientName}. Your appointment has been secured in our Beverly Hills CRM.
            </p>

            {/* Ticket representation */}
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-left mb-8 font-sans">
              <div className="flex justify-between items-center border-b pb-4 mb-4 border-slate-100">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-bold">Confirmation Code</span>
                  <span className="text-sm font-semibold text-slate-800 block">{successInfo.id}</span>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  Confirmed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                <div>
                  <p className="text-slate-400 font-light">Treatment</p>
                  <p className="font-semibold text-slate-800">{successInfo.selectedService}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-light">Lead Specialist</p>
                  <p className="font-semibold text-slate-800">
                    {successInfo.selectedService.toLowerCase().includes("injector") || successInfo.selectedService.toLowerCase().includes("botox") 
                      ? "Dr. Evelyn Ross" 
                      : "Elena Rostova"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 font-light">Date</p>
                  <p className="font-semibold text-slate-800">{successInfo.selectedDate}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-light">Arrival Time</p>
                  <p className="font-semibold text-slate-800">{successInfo.selectedTime}</p>
                </div>
              </div>

              <div className="text-xs pt-4 border-t border-slate-100">
                <p className="text-slate-400 font-light mb-1">Clinic Address</p>
                <div className="flex gap-1 items-center text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{cmsData.contact.address}</span>
                </div>
              </div>
            </div>

            {/* Simulated interactive email state */}
            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 text-xs text-teal-800 flex items-center justify-center gap-3">
              <div className="relative">
                <Mail className={`w-5 h-5 text-teal-700 ${!simulatedEmailSent ? "animate-bounce" : ""}`} />
                {simulatedEmailSent && (
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
                )}
              </div>
              <p className="font-light text-left">
                {!simulatedEmailSent 
                  ? `Simulating secure SMTP connection to ${successInfo.clientEmail}...` 
                  : `Email confirmation receipt and calendar digest successfully delivered to ${successInfo.clientEmail}!`}
              </p>
            </div>

            <div className="mt-8 flex gap-3 justify-center">
              <button
                onClick={resetForm}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Schedule Another Therapy
              </button>
              <button
                onClick={() => { resetForm(); window.print(); }}
                className="border hover:bg-slate-50 text-slate-700 text-xs font-semibold px-6 py-3 rounded-full transition-colors flex items-center gap-1.5"
              >
                Print Ticket Receipt
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Form aligned visually with reference bottom part */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] border border-slate-100 shadow-xl p-8">
              <div className="text-left mb-8">
                <h3 className="text-2xl font-serif text-slate-900 mb-2">Book Your Session</h3>
                <p className="text-xs text-slate-500 font-light">
                  Complete the form below to register your therapeutic session instantly with Neermala Beverly Hills.
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. +1 (310) 555-1212"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. client@glowing.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
                  />
                </div>

                {/* DOB */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none"
                  />
                </div>

                {/* Gender */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Gender Profile</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none bg-white font-light text-slate-600"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-binary">Non-binary</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                {/* City */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Your City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City name"
                    value={formData.city}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none"
                  />
                </div>

                {/* Address */}
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Full Address</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Street, suite number, and postal code"
                    value={formData.address}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none"
                  />
                </div>

                {/* Treatment Selection */}
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Select Skincare Treatment *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none bg-white font-light text-slate-600"
                  >
                    <option value="">-- Choose one of our premium treatments --</option>
                    <option value="Initial Consultation">Free Skin Assessment & Consultation</option>
                    {cmsData.services.map(s => (
                      <option key={s.id} value={s.title}>{s.title} ({s.price})</option>
                    ))}
                  </select>
                </div>

                {/* Date Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Desired Date *</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none"
                  />
                </div>

                {/* Time Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Desired Time Slot *</label>
                  <div className="relative">
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none bg-white font-light text-slate-600"
                    >
                      <option value="">-- Select arrival hour --</option>
                      {timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Interactive fast time-capsule buttons */}
                <div className="md:col-span-2 text-left mb-2">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Or Quick-select available slot:</p>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map(slot => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => handleTimeSelect(slot)}
                        style={formData.time === slot ? {
                          backgroundColor: cmsData.colors.primary,
                          color: "#FFFFFF"
                        } : {
                          backgroundColor: "#F1F5F9",
                          color: "#334155"
                        }}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer hover:opacity-90"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Note */}
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-bold">Dermal Concerns or Notes</label>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Describe any skin sensitivities, allergies, or therapeutic objectives"
                    value={formData.notes}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:border-teal-500 outline-none font-light resize-none"
                  />
                </div>

                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    id="submit-booking-form"
                    style={{
                      backgroundColor: cmsData.colors.primary,
                      boxShadow: `0 10px 15px -3px ${cmsData.colors.primary}30`
                    }}
                    className="w-full py-4 text-white hover:brightness-105 font-bold rounded-xl transition-all tracking-wider text-center flex items-center justify-center gap-2 transform active:translate-y-0.5"
                  >
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    Join Member & Book Session
                  </button>
                  <p className="text-[10px] text-slate-400 text-center font-light mt-3">
                    ✔ Free cancellations up to 24 hours prior. Safe 256-bit HIPAA compliance.
                  </p>
                </div>

              </form>
            </div>

            {/* Right Column: Dynamic accomplishments matching the image bottom part */}
            <div className="lg:col-span-5 text-left flex flex-col items-start lg:pl-6">
              <span 
                className="text-xs font-bold uppercase tracking-[0.25em] mb-3 block"
                style={{ color: cmsData.colors.primary }}
              >
                Start Glowing
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-slate-900 leading-tight mb-6">
                Start your day with more confidence.
              </h2>
              <p className="text-slate-500 font-light leading-relaxed mb-10 text-sm">
                Register as a member when booking to access customized clinical profiles. Manage treatment track records, consult on SPF index predictions, and acquire pre-released botanical skin health therapies.
              </p>

              {/* Perks list exact items corresponding to the wireframe layout */}
              <div className="flex flex-col gap-8 w-full">
                
                <div className="flex gap-4 items-start">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                    style={{ backgroundColor: `${cmsData.colors.accent}30` }}
                  >
                    <Star className="w-5 h-5 text-emerald-800" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-base mb-1">Discount up to 25% for member</h4>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Acquire massive savings of up to 25% off all recurring body laser, dermal rejuvenation, and dermal peeling treatments.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                    style={{ backgroundColor: `${cmsData.colors.secondary}40` }}
                  >
                    <Heart className="w-5 h-5 text-teal-800" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-base mb-1">Free Consultations</h4>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      All memberships include full direct skin diagnoses and cellular hydration indexing entirely free of charge.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                    style={{ backgroundColor: `${cmsData.colors.primary}15` }}
                  >
                    <ShieldCheck className="w-5 h-5" style={{ color: cmsData.colors.primary }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-base mb-1">Easy access your test results</h4>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      Browse your continuous dermal progress, dermatologist reviews, and active prescription updates instantly via your VIP profile.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
