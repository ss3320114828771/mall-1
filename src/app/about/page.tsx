"use client";

import React from 'react';

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6 bg-slate-950 text-white relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-fuchsia-600/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[150px] animate-pulse"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600">Legacy</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Hafiz Sajid Syed Shopping Mall is not just a destination; it's an experience. 
            Since our inception, we have redefined luxury, technology, and customer service.
          </p>
        </section>

        {/* Feature Grid (3D Animated Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { 
              title: "Global Brands", 
              desc: "Bringing the world's most elite fashion and tech brands under one roof.",
              icon: "🌍",
              gradient: "from-blue-600 to-cyan-400"
            },
            { 
              title: "Smart Shopping", 
              desc: "Integrated AI-driven shopping assistance for a seamless experience.",
              icon: "🤖",
              gradient: "from-purple-600 to-fuchsia-500"
            },
            { 
              title: "24/7 Support", 
              desc: "Our dedicated concierge team is always here to assist your needs.",
              icon: "💎",
              gradient: "from-orange-500 to-yellow-400"
            }
          ].map((item, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-white/30 transition-all duration-500 hover:-translate-y-4"
            >
              <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-3xl shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Introduction / Mission Section */}
        <section className="rounded-3xl p-8 md:p-12 bg-gradient-to-br from-slate-900 to-black border border-white/5 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-cyan-400">Our Introduction</h2>
              <p className="text-gray-300">
                Founded by Hafiz Sajid Syed, our mall serves as a beacon of modern architecture 
                and commercial excellence. We believe in creating a space where every visit 
                tells a story of quality and innovation.
              </p>
              <ul className="space-y-4">
                {['Premium Quality Control', 'Sustainable Eco-friendly Design', 'Advanced Security Systems'].map((list, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-fuchsia-500"></span>
                    <span className="text-gray-400 font-medium">{list}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
              <img 
                src="/n5.jpeg" 
                alt="Mall Architecture" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}