"use client";

import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  const images = [
    { src: '/n1.jpeg', title: 'Luxury Watches' },
    { src: '/n2.jpeg', title: 'Elite Fragrance' },
    { src: '/n3.jpeg', title: 'Next-Gen Tech' },
    { src: '/n4.jpeg', title: 'Premium Decor' },
    { src: '/n5.jpeg', title: 'Urban Fashion' },
  ];

  return (
    <main className="min-h-screen bg-slate-950 overflow-hidden">
      
      {/* --- 1. HERO SECTION (Advanced 3D Animation) --- */}
      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center">
        {/* Animated Background Poly-features */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-40 right-10 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-[150px] animate-bounce duration-[10s]"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-6">
            <span className="block italic text-2xl md:text-3xl font-light text-cyan-400 mb-2 tracking-widest uppercase">Welcome to</span>
            HAFIZ SAJID SYED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 animate-gradient-x">
              SHOPPING MALL
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
            Discover a world where luxury meets technology. Experience the most advanced 
            shopping destination designed for the future.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/product" className="group relative px-8 py-4 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </Link>
            <Link href="/about" className="px-8 py-4 border border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* --- 2. 3D IMAGE SHOWCASE (Stunning Responsive Grid) --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {images.map((img, i) => (
            <div 
              key={i} 
              className="group relative h-[400px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-700 hover:rotate-2 hover:scale-105"
              style={{ animation: `float ${3 + i}s ease-in-out infinite` }}
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
              <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="text-white font-bold text-xl tracking-wide uppercase">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 3. MULTI-COLORED BOXED BUTTONS (Social Links) --- */}
      <section className="py-20 bg-white/5 backdrop-blur-3xl border-y border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-12">Connect With Our Community</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <SocialBox label="YouTube" color="bg-red-600 shadow-red-500/20" link="#" />
            <SocialBox label="WhatsApp" color="bg-green-600 shadow-green-500/20" link="#" />
            <SocialBox label="Facebook" color="bg-blue-600 shadow-blue-500/20" link="#" />
            <SocialBox label="GitHub" color="bg-gray-800 shadow-gray-500/20" link="#" />
            <SocialBox label="Twitter" color="bg-sky-500 shadow-sky-400/20" link="#" />
          </div>
        </div>
      </section>
    </main>
  );
}

function SocialBox({ label, color, link }: { label: string, color: string, link: string }) {
  return (
    <a 
      href={link}
      className={`${color} p-4 rounded-2xl text-white font-bold text-sm flex items-center justify-center shadow-xl hover:-translate-y-2 hover:brightness-110 transition-all duration-300`}
    >
      {label}
    </a>
  );
}