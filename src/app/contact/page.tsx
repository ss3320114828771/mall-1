"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Message Sent Successfully!");
    setTimeout(() => setStatus(""), 5000);
  };

  const contactInfo = [
    { title: "Direct Call", detail: "+1 (234) 567-890", color: "from-cyan-500", icon: "📞" },
    { title: "Email Support", detail: "info@sajidmall.com", color: "from-fuchsia-500", icon: "📧" },
    { title: "Headquarters", detail: "Future Mall, Sector 7, Karachi", color: "from-orange-500", icon: "📍" },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16 px-6 bg-slate-950 text-white relative">
      
      {/* Background poly-colored glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Have questions about our premium collections? Our team is available 24/7 
            to assist you with your luxury shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 1. Contact Cards (Left) */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, i) => (
              <div 
                key={i} 
                className="group p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300 hover:-translate-x-2"
              >
                <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${info.color} to-black flex items-center justify-center text-xl shadow-lg`}>
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{info.title}</h3>
                <p className="text-gray-400 mt-1">{info.detail}</p>
              </div>
            ))}
          </div>

          {/* 2. Advanced Contact Form (Right) */}
          <div className="lg:col-span-2">
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-2xl shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-2">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-2">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/10 focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 outline-none transition-all"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-2">Message</label>
                  <textarea 
                    rows={5}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/10 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 text-white font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl hover:shadow-cyan-500/20"
                >
                  Send Message
                </button>

                {status && (
                  <div className="p-4 rounded-xl bg-green-500/20 border border-green-500/50 text-green-400 text-center animate-bounce">
                    {status}
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Social Integration (Small labels at bottom) */}
      <div className="mt-20 flex justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
         <span className="text-xs tracking-widest uppercase">YouTube</span>
         <span className="text-xs tracking-widest uppercase">WhatsApp</span>
         <span className="text-xs tracking-widest uppercase">Instagram</span>
      </div>
    </main>
  );
}