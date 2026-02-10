"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "YouTube", color: "from-red-600 to-red-800", shadow: "shadow-red-500/20", icon: "YT", url: "#" },
    { label: "WhatsApp", color: "from-green-500 to-emerald-700", shadow: "shadow-green-500/20", icon: "WA", url: "#" },
    { label: "Facebook", color: "from-blue-600 to-indigo-800", shadow: "shadow-blue-500/20", icon: "FB", url: "#" },
    { label: "GitHub", color: "from-gray-700 to-slate-900", shadow: "shadow-gray-500/20", icon: "GH", url: "#" },
    { label: "Twitter", color: "from-sky-400 to-blue-500", shadow: "shadow-sky-400/20", icon: "TW", url: "#" },
  ];

  return (
    <footer className="relative mt-20 bg-slate-950 border-t border-white/10 pt-16 pb-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-600/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Introduction */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-6">
              HAFIZ <span className="text-cyan-400">SAJID</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              The premier destination for luxury shopping and digital innovation. 
              Join us in redefining the mall experience.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Navigation</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-cyan-400 transition">Home Showcase</Link></li>
              <li><Link href="/product" className="hover:text-cyan-400 transition">Product Mall</Link></li>
              <li><Link href="/about" className="hover:text-cyan-400 transition">Our Introduction</Link></li>
              <li><Link href="/contact" className="hover:text-cyan-400 transition">Get In Touch</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-2">📍 123 Future Avenue, Mall City</li>
              <li className="flex items-center gap-2">📧 support@sajidmall.com</li>
              <li className="flex items-center gap-2">📞 +1 234 567 890</li>
            </ul>
          </div>

          {/* Column 4: Multicolored Social Media Buttons */}
          <div className="md:col-span-1">
            <h3 className="text-white font-bold mb-6">Social Networks</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, i) => (
                <a 
                  key={i}
                  href={social.url}
                  className={`group relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} ${social.shadow} text-white font-bold shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:rotate-6 active:scale-90`}
                  title={social.label}
                >
                  <span className="text-xs">{social.icon}</span>
                  {/* Tooltip on hover */}
                  <span className="absolute -top-10 scale-0 group-hover:scale-100 bg-white text-black text-[10px] px-2 py-1 rounded transition-all">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Hafiz Sajid Syed Mall. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-600">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Admin Dashboard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}