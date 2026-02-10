"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Change background opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mall', path: '/product' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Cart', path: '/cart' },
    { name: 'Admin', path: '/admin' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
      scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-fuchsia-600 rounded-lg flex items-center justify-center font-black text-white shadow-lg group-hover:rotate-12 transition-transform">
            H
          </div>
          <span className="text-xl font-bold text-white tracking-tighter hidden sm:block">
            HAFIZ <span className="text-cyan-400">SAJID</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                pathname === link.path 
                ? 'bg-white/10 text-cyan-400' 
                : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CART & MOBILE TOGGLE */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 text-white hover:text-cyan-400 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute top-0 right-0 w-4 h-4 bg-fuchsia-600 text-[10px] flex items-center justify-center rounded-full border border-black">3</span>
          </Link>

          {/* Hamburger Icon */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
          </button>
        </div>
      </div>

      {/* MOBILE OVERLAY MENU */}
      <div className={`fixed inset-0 bg-black/95 backdrop-blur-2xl z-[-1] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
        isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            href={link.path}
            onClick={() => setIsOpen(false)}
            className={`text-3xl font-bold tracking-widest ${
              pathname === link.path ? 'text-cyan-400' : 'text-white'
            }`}
          >
            {link.name.toUpperCase()}
          </Link>
        ))}
        
        {/* Social Icons inside Mobile Menu */}
        <div className="flex gap-6 mt-10">
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">WA</div>
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">YT</div>
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">FB</div>
        </div>
      </div>
    </nav>
  );
}