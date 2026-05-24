import React, { useState, useEffect } from "react";
import { Save, RefreshCw, Trash, Calendar, Settings, Plus, Layout, Heart, Edit2, Sliders, CheckCircle, FileText, Check, Clock } from "lucide-react";
import { CMSData, Appointment, ServiceItem } from "../types";

interface AdminCMSProps {
  cmsData: CMSData;
  onUpdateCMS: (updatedData: CMSData) => void;
  onResetCMS: () => void;
  appointments: Appointment[];
  onRemoveAppointment: (id: string) => void;
}

export default function AdminCMS({ cmsData, onUpdateCMS, onResetCMS, appointments, onRemoveAppointment }: AdminCMSProps) {
  // CMS state values
  const [activeSubTab, setActiveSubTab] = useState<"cms" | "crm">("cms");
  
  // Forms states
  const [logoText, setLogoText] = useState(cmsData.logoText);
  const [primaryColor, setPrimaryColor] = useState(cmsData.colors.primary);
  const [secondaryColor, setSecondaryColor] = useState(cmsData.colors.secondary);
  const [accentColor, setAccentColor] = useState(cmsData.colors.accent);
  
  // Hero
  const [heroSubtitle, setHeroSubtitle] = useState(cmsData.hero.subtitle);
  const [heroTitle, setHeroTitle] = useState(cmsData.hero.title);
  const [heroDesc, setHeroDesc] = useState(cmsData.hero.description);
  const [heroImageUrl, setHeroImageUrl] = useState(cmsData.hero.imageUrl);

  // New service modal states
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [newService, setNewService] = useState<Partial<ServiceItem>>({
    title: "",
    description: "",
    category: "facial",
    price: "$99",
    duration: "45 mins",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop",
    features: ["Expert analysis inclusion", "Deep cleansing botanical mask"]
  });

  const [notification, setNotification] = useState("");

  const triggerToast = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification("");
    }, 4000);
  };

  const handleSaveCMS = () => {
    const updated: CMSData = {
      ...cmsData,
      logoText,
      colors: {
        ...cmsData.colors,
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor
      },
      hero: {
        ...cmsData.hero,
        title: heroTitle,
        subtitle: heroSubtitle,
        description: heroDesc,
        imageUrl: heroImageUrl
      }
    };
    onUpdateCMS(updated);
    triggerToast("CMS customized configurations saved successfully as reactive CSS variables!");
  };

  const handleAddService = () => {
    if (!newService.title || !newService.description) {
      alert("Please specify the title and write a description for the new skincare service.");
      return;
    }
    const created: ServiceItem = {
      id: "srv-" + Math.floor(Math.random() * 1000),
      title: newService.title,
      description: newService.description,
      category: (newService.category as any) || "facial",
      price: newService.price || "$120",
      duration: newService.duration || "45 mins",
      image: newService.image || "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop",
      features: newService.features || ["Clinical evaluation included"]
    };

    const updated: CMSData = {
      ...cmsData,
      services: [...cmsData.services, created]
    };
    onUpdateCMS(updated);
    setShowAddServiceModal(false);
    setNewService({
      title: "",
      description: "",
      category: "facial",
      price: "$99",
      duration: "45 mins",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop",
      features: ["Expert analysis inclusion", "Deep cleansing botanical mask"]
    });
    triggerToast(`Custom treatment '${created.title}' successfully mounted to clinic services grid!`);
  };

  const handleRemoveService = (id: string, srvTitle: string) => {
    const updated: CMSData = {
      ...cmsData,
      services: cmsData.services.filter(s => s.id !== id)
    };
    onUpdateCMS(updated);
    triggerToast(`Treatment '${srvTitle}' removed from index catalog.`);
  };

  const handleUpdatePrice = (srvId: string, newPrice: string) => {
    const updated: CMSData = {
      ...cmsData,
      services: cmsData.services.map(s => s.id === srvId ? { ...s, price: newPrice } : s)
    };
    onUpdateCMS(updated);
    triggerToast(`Price updated dynamically.`);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Banner with general admin identity */}
        <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-left shadow-xl">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-teal-500 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest font-mono">
                LIVE DEVELOPER PORTAL
              </span>
              <span className="text-xs text-slate-400 font-mono">CMS Connected</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-serif tracking-tight">Neermala Aesthetics Studio Control</h1>
            <p className="text-xs text-slate-400 font-light mt-1 max-w-xl">
              Tweak your med spa variables. Changes propagate instantly to all views (Hero headings, service grids, booking dropdowns, colors) using reactive LocalStorage storage.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setActiveSubTab("cms")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeSubTab === "cms" ? "bg-white text-slate-900 shadow" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <Layout className="w-4 h-4" />
              Customize CMS
            </button>
            <button
              onClick={() => setActiveSubTab("crm")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeSubTab === "crm" ? "bg-white text-slate-900 shadow" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <Calendar className="w-4 h-4" />
              CRM Bookings ({appointments.length})
            </button>
          </div>
        </div>

        {/* Global Notifications system */}
        {notification && (
          <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-slate-700 text-xs flex items-center gap-3 animate-slide-up">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="font-light">{notification}</p>
          </div>
        )}

        {activeSubTab === "cms" ? (
          /* CMS Live Customizer layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left items-start">
            
            {/* Left side variables editor - Slate block container */}
            <div className="lg:col-span-8 bg-slate-50 rounded-[2rem] border p-8 space-y-10">
              
              {/* Dynamic Branding colors Block */}
              <div>
                <h3 className="text-lg font-serif font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-teal-600" />
                  1. Clinical Theme Colors
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Primary Soft Teal */}
                  <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Color (Soft Teal)</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input 
                        type="color" 
                        value={primaryColor} 
                        onChange={(e) => setPrimaryColor(e.target.value)} 
                        className="w-8 h-8 rounded border-0 cursor-pointer" 
                      />
                      <input 
                        type="text" 
                        value={primaryColor} 
                        onChange={(e) => setPrimaryColor(e.target.value)} 
                        className="flex-1 bg-slate-50 border px-2.5 py-1.5 rounded text-xs text-slate-700 font-mono" 
                      />
                    </div>
                  </div>

                  {/* Secondary Aqua */}
                  <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secondary Color (Aqua)</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input 
                        type="color" 
                        value={secondaryColor} 
                        onChange={(e) => setSecondaryColor(e.target.value)} 
                        className="w-8 h-8 rounded border-0 cursor-pointer" 
                      />
                      <input 
                        type="text" 
                        value={secondaryColor} 
                        onChange={(e) => setSecondaryColor(e.target.value)} 
                        className="flex-1 bg-slate-50 border px-2.5 py-1.5 rounded text-xs text-slate-700 font-mono" 
                      />
                    </div>
                  </div>

                  {/* Accent Neon */}
                  <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Accent Hightlight (Lime)</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input 
                        type="color" 
                        value={accentColor} 
                        onChange={(e) => setAccentColor(e.target.value)} 
                        className="w-8 h-8 rounded border-0 cursor-pointer" 
                      />
                      <input 
                        type="text" 
                        value={accentColor} 
                        onChange={(e) => setAccentColor(e.target.value)} 
                        className="flex-1 bg-slate-50 border px-2.5 py-1.5 rounded text-xs text-slate-700 font-mono" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Brand Logo Identity parameters */}
              <div className="pt-8 border-t border-slate-200">
                <h3 className="text-lg font-serif font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-teal-600" />
                  2. Brand Aesthetics
                </h3>
                <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clinic Logo name Text *</label>
                  <input
                    type="text"
                    value={logoText}
                    onChange={(e) => setLogoText(e.target.value)}
                    className="w-full bg-slate-50 border px-3 py-2 rounded-lg text-sm text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Hero block copy editor */}
              <div className="pt-8 border-t border-slate-200">
                <h3 className="text-lg font-serif font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-teal-600" />
                  3. Customize Hero Content
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hero Subtitle</label>
                    <input
                      type="text"
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      className="bg-slate-50 border px-3 py-2 rounded-lg text-sm text-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hero Title</label>
                    <input
                      type="text"
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      className="bg-slate-50 border px-3 py-2 rounded-lg text-sm text-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hero Description</label>
                    <textarea
                      rows={3}
                      value={heroDesc}
                      onChange={(e) => setHeroDesc(e.target.value)}
                      className="bg-slate-50 border px-3 py-2 rounded-lg text-sm text-slate-800 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hero Image URL Placeholder</label>
                    <input
                      type="text"
                      value={heroImageUrl}
                      onChange={(e) => setHeroImageUrl(e.target.value)}
                      className="bg-slate-50 border px-3 py-2 rounded-lg text-xs text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Interactive treatments services mapping list */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-serif font-bold text-slate-800 flex items-center gap-2">
                    <Layout className="w-5 h-5 text-teal-600" />
                    4. Services Catalog Registry
                  </h3>
                  <button
                    onClick={() => setShowAddServiceModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 animate-pulse" />
                    Add Service
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {cmsData.services.map((srv) => (
                    <div 
                      key={srv.id} 
                      className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <img src={srv.image} alt={srv.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <h4 className="font-semibold text-slate-800 text-sm">{srv.title}</h4>
                          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                            {srv.category} • {srv.duration}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 bg-slate-50 border px-2.5 py-1.5 rounded-lg text-right">
                          <span className="text-xs text-slate-400">Price:</span>
                          <input 
                            type="text" 
                            value={srv.price}
                            onChange={(e) => handleUpdatePrice(srv.id, e.target.value)}
                            className="bg-transparent border-0 font-bold text-xs text-slate-800 outline-none w-16 text-right"
                          />
                        </div>

                        <button
                          onClick={() => handleRemoveService(srv.id, srv.title)}
                          disabled={cmsData.services.length <= 3} // Maintain critical system defaults
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trigger submit actions */}
              <div className="pt-8 border-t border-slate-200 flex gap-4">
                <button
                  onClick={handleSaveCMS}
                  className="flex-1 py-4 bg-teal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 hover:bg-teal-700 cursor-pointer shadow-lg"
                >
                  <Save className="w-4 h-4" />
                  Save CMS Configs & Repaint UI
                </button>

                <button
                  onClick={onResetCMS}
                  className="px-6 py-4 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Restore Factory Defaults
                </button>
              </div>

            </div>

            {/* Right side live rendering simulator preview card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-[2rem] border p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-widest flex items-center gap-2 border-b pb-3">
                  <Sliders className="w-4 h-4 text-teal-600" />
                  Repaint Palette Preview
                </h4>
                
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
                    <span className="text-xs font-medium text-slate-600">Sample Primary</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: primaryColor }} />
                      <span className="text-xs font-mono font-bold text-slate-700">{primaryColor}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
                    <span className="text-xs font-medium text-slate-600">Sample Secondary</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: secondaryColor }} />
                      <span className="text-xs font-mono font-bold text-slate-700">{secondaryColor}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
                    <span className="text-xs font-medium text-slate-600">Sample Accent</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: accentColor }} />
                      <span className="text-xs font-mono font-bold text-slate-700">{accentColor}</span>
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: `${secondaryColor}25` }} className="p-4 rounded-2xl border text-xs text-slate-700 font-light mt-6 text-left leading-relaxed">
                  <span className="font-bold text-teal-800 block mb-1">Color Palette Direction Guidance:</span>
                  The style directions from the brand guidelines denote primary <span className="font-bold">#1FA6A6</span> (soft teal), secondary <span className="font-bold">#9FE3E3</span> (aqua), and accent neon <span className="font-bold">#D7F24A</span>.
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* CRM Secured Appointments Tracker panel */
          <div className="bg-white rounded-[2rem] border text-left shadow-sm p-6 sm:p-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-8 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  VIP Client Booking Tracker Map
                </h3>
                <p className="text-xs text-slate-500 font-light mt-1">
                  Active HIPAA compliant CRM. Double click to audit or finalize scheduled dermal therapies.
                </p>
              </div>

              <div className="bg-teal-50 text-teal-800 text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border border-teal-100 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                Clinic Synchronized
              </div>
            </div>

            {/* Main scrollable list */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-4">Client ID</th>
                    <th className="py-4 px-4">Profile Info</th>
                    <th className="py-4 px-4">Treatment Required</th>
                    <th className="py-4 px-4">Scheduled Date/Time</th>
                    <th className="py-4 px-4">Demographics</th>
                    <th className="py-4 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-700 text-xs">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4 text-slate-900 font-mono font-bold">
                        {appt.id}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-800">{appt.clientName}</div>
                        <div className="text-slate-400 mt-0.5">{appt.clientEmail}</div>
                        <div className="text-slate-400">{appt.clientPhone}</div>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-800">
                        {appt.selectedService}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-800 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {appt.selectedDate}
                        </div>
                        <div className="text-slate-500 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {appt.selectedTime}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>{appt.city}</div>
                        <div className="text-slate-400 mt-0.5">{appt.gender} • {appt.dateOfBirth}</div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => {
                            onRemoveAppointment(appt.id);
                            triggerToast(`Appointment record ${appt.id} for ${appt.clientName} archived.`);
                          }}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Archive appointment"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 px-4 text-center text-slate-400 font-light">
                        No clients currently scheduled. Submit our front-end booking forms to populate.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Add New Service Modal Dialogue */}
      {showAddServiceModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in text-left">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-8 shadow-2xl relative">
            <h3 className="text-2xl font-serif text-slate-900 mb-6">Add Custom Treatment</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex flex-col gap-1">
                <label className="font-bold text-slate-400 uppercase tracking-widest">Service Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Lip Volumizing Inject"
                  value={newService.title}
                  onChange={(e) => setNewService(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 text-sm focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-slate-400 uppercase tracking-widest">Category</label>
                <select
                  value={newService.category}
                  onChange={(e) => setNewService(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 font-light text-slate-600 focus:outline-none"
                >
                  <option value="facial">Facial Care</option>
                  <option value="injectables">Injectables</option>
                  <option value="laser">Laser Therapy</option>
                  <option value="wellness">Wellness Sculpting</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-slate-400 uppercase tracking-widest">Estimated Price</label>
                  <input
                    type="text"
                    value={newService.price}
                    onChange={(e) => setNewService(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 text-sm focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-bold text-slate-400 uppercase tracking-widest">Duration</label>
                  <input
                    type="text"
                    value={newService.duration}
                    onChange={(e) => setNewService(prev => ({ ...prev, duration: e.target.value }))}
                    className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-slate-400 uppercase tracking-widest">Description *</label>
                <textarea
                  rows={2}
                  placeholder="Write a clear clinical description of the treatment process"
                  value={newService.description}
                  onChange={(e) => setNewService(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 resize-none focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-bold text-slate-400 uppercase tracking-widest">Cover Image URL</label>
                <input
                  type="text"
                  value={newService.image}
                  onChange={(e) => setNewService(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full bg-slate-50 border p-3 rounded-xl text-slate-800 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex gap-3 justify-end text-xs">
              <button
                onClick={() => setShowAddServiceModal(false)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddService}
                className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl transition-colors hover:bg-slate-800"
              >
                Mount Custom Treatment
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
