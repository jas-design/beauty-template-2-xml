import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, RefreshCw, Bot, User } from "lucide-react";
import { CMSData } from "../types";

interface AIChatbotProps {
  cmsData: CMSData;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function AIChatbot({ cmsData }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am Aura, your virtual skincare consultant at Neermala Aesthetics. 🌟 I can help evaluate your concerns regarding HydraFacials, custom chemical peels, Botox treatments, or select the best membership level for your skin goals. What questions can I answer for you today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to lowest log message on change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const presetSuggestions = [
    "What occurs during a HydraFacial Deluxe?",
    "Suggest a treatment for active acne.",
    "Which membership is most suitable for me?",
    "How quickly do Botox fillers show results?"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMessage: ChatMessage = { role: "user", content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with our server AI router.");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.text }]);
    } catch (err) {
      console.error("AI chatbot client side post failed:", err);
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, our secure dermal AI router is temporarily updating. For immediate assistance, feel free to submit an consultation booking form on screen, or contact our Beverly Hills line directly at +1 (800) 555-LUXE!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div id="ai-specialist-chatbot" className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Sparkly Launcher button */}
      {!isOpen && (
        <button
          id="chat-launcher-bubble"
          onClick={() => setIsOpen(true)}
          style={{
            backgroundColor: cmsData.colors.primary,
            boxShadow: `0 12px 24px -4px ${cmsData.colors.primary}40`
          }}
          className="w-16 h-16 rounded-full text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer group relative"
        >
          {/* Animated pulsing outer halo */}
          <div className="absolute inset-0 rounded-full bg-teal-400 opacity-20 group-hover:scale-120 animate-ping pointer-events-none" />
          <Bot className="w-7 h-7" />
          <span 
            className="absolute right-18 bg-slate-900 border text-[10px] text-white font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl block border-slate-700 shadow shadow-slate-900/40 pointer-events-none whitespace-nowrap animate-pulse group-hover:block"
          >
            Skin Advisor Aura
          </span>
        </button>
      )}

      {/* Floating Glassmorphic chat console */}
      {isOpen && (
        <div 
          id="chat-window-console"
          style={{ width: "380px" }}
          className="bg-white/95 backdrop-blur-xl border border-slate-100 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col items-stretch max-h-[550px] animate-slide-up"
        >
          {/* Header block with clinic coordinates */}
          <div 
            style={{ backgroundColor: cmsData.colors.text }}
            className="p-5 text-white flex justify-between items-center"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center relative">
                <Sparkles className="w-5 h-5 text-teal-300 animate-pulse" />
                <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-900" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm tracking-wide">Virtuoso Advisor Aura</h4>
                <p className="text-[9px] uppercase tracking-wider text-teal-300 opacity-80">
                  Interactive Dermal Specialist
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive instruction alert */}
          <div className="bg-slate-50 px-4 py-2 text-[10px] text-slate-500 font-light flex items-center gap-1.5 border-b text-left">
            <AlertCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Aura parses ingredients & maps customized treatments instantly.</span>
          </div>

          {/* Messages list container */}
          <div className="p-4 overflow-y-auto flex-1 flex flex-col gap-4 text-left min-h-[220px]">
            {messages.map((m, idx) => {
              const isAssistant = m.role === "assistant";
              return (
                <div 
                  key={idx}
                  className={`flex gap-2.5 max-w-[85%] ${isAssistant ? "self-start text-left" : "self-end flex-row-reverse text-right"}`}
                >
                  <div 
                    className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center border font-semibold ${
                      isAssistant 
                        ? "bg-teal-50 text-teal-700 border-teal-100" 
                        : "bg-teal-600 text-white border-transparent"
                    }`}
                  >
                    {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  <div className="flex flex-col gap-1">
                    <div 
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap font-light shadow-sm tracking-wide ${
                        isAssistant 
                          ? "bg-slate-50 text-slate-700 rounded-tl-sm border border-slate-100" 
                          : "bg-slate-900 text-white rounded-tr-sm"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Simulated writing state */}
            {loading && (
              <div className="flex gap-2.5 max-w-[85%] self-start text-left items-center">
                <div className="w-7 h-7 rounded-full shrink-0 bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-400 font-light flex gap-1 items-center border">
                  <RefreshCw className="w-3 h-3 animate-spin text-teal-600" />
                  <span>Aura is analyzing skin profiles...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick preset suggestions */}
          <div className="p-3 border-t bg-slate-50/50">
            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider mb-2 text-left px-1">Suggested Skincare Queries:</p>
            <div className="flex flex-wrap gap-1.5 justify-start">
              {presetSuggestions.map((text, i) => (
                <button
                  key={i}
                  disabled={loading}
                  onClick={() => handleSendMessage(text)}
                  className="text-[10px] text-slate-600 font-medium px-2.5 py-1 bg-white hover:bg-emerald-50 rounded-lg border border-slate-200 transition-colors cursor-pointer text-left focus:border-teal-500 max-w-full truncate"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>

          {/* Send Input frame */}
          <div className="px-4 py-3 bg-white border-t flex gap-2 items-center">
            <input
              type="text"
              disabled={loading}
              placeholder="Ask Aura about treatments or options..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-xs text-slate-800 border border-transparent outline-none focus:bg-white focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 font-light"
            />
            <button
              disabled={loading || !inputValue.trim()}
              onClick={() => handleSendMessage(inputValue)}
              style={inputValue.trim() ? { backgroundColor: cmsData.colors.primary } : { backgroundColor: "#CBD5E1" }}
              className="p-2 w-8 h-8 rounded-full text-white flex items-center justify-center shadow-md cursor-pointer hover:opacity-90 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
