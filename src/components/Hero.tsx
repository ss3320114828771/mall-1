"use client";

import React from 'react';
import Link from 'next/link';

export default function Hero() {
  const floatingImages = [
    { src: '/n1.jpeg', pos: 'top-10 left-[10%]', delay: '0s', rotate: 'rotate-6' },
    { src: '/n2.jpeg', pos: 'bottom-20 left-[5%]', delay: '1.5s', rotate: '-rotate-12' },
    { src: '/n3.jpeg', pos: 'top-20 right-[10%]', delay: '0.8s', rotate: '-rotate-6' },
    { src: '/n4.jpeg', pos: 'bottom-10 right-[15%]', delay: '2.2s', rotate: 'rotate-12' },
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950 pt-20">
      
      {/* 1. Background "Poly-colored" Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[30%] w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[30%] w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[150px] animate-bounce duration-[8s]" />
      </div>

      {/* 2. Floating 3D Images (Hidden on small mobile, visible on tablets/desktop) */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block">
        {floatingImages.map((img, i) => (
          <div 
            key={i}
            className={`absolute ${img.pos} ${img.rotate} w-32 h-44 rounded-2xl border border-white/20 overflow-hidden shadow-2xl opacity-40 hover:opacity-100 transition-opacity duration-500`}
            style={{ 
              animation: `float 6s ease-in-out infinite`,
              animationDelay: img.delay 
            }}
          >
            <img src={img.src} alt="Featured" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* 3. Main Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-bold tracking-widest uppercase animate-fade-in">
          New Collection 2026
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8">
          HAFIZ SAJID SYED <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500 bg-[length:200%_auto] animate-gradient-flow">
            SHOPPING MALL
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Step into the future of retail. A multi-colored, poly-featured destination 
          crafted for the elite. Explore luxury brands with 3D immersive technology.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="/product" 
            className="group relative px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] hover:scale-105 transition-all duration-300"
          >
            Start Shopping
          </Link>
          
          <Link 
            href="/about" 
            className="px-10 py-4 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl text-white font-bold text-lg hover:bg-white/10 transition-all"
          >
            Discover More
          </Link>
        </div>
      </div>

      {/* 4. Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent z-20" />
    </div>
  );
}