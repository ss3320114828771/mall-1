"use client";

import React from 'react';
import Link from 'next/link';

interface GlassButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  color?: "cyan" | "fuchsia" | "orange" | "emerald";
  className?: string;
}

export default function GlassButton({ 
  label, 
  href, 
  onClick, 
  color = "cyan", 
  className = "" 
}: GlassButtonProps) {
  
  // Dynamic color mapping based on the "color" prop
  const colorSchemes = {
    cyan: "hover:shadow-cyan-500/40 border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/20",
    fuchsia: "hover:shadow-fuchsia-500/40 border-fuchsia-500/30 text-fuchsia-400 group-hover:bg-fuchsia-500/20",
    orange: "hover:shadow-orange-500/40 border-orange-500/30 text-orange-400 group-hover:bg-orange-500/20",
    emerald: "hover:shadow-emerald-500/40 border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20",
  };

  const content = (
    <div className={`group relative overflow-hidden px-8 py-3 rounded-2xl border backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 active:scale-95 shadow-lg ${colorSchemes[color]} ${className}`}>
      
      {/* 1. The Moving Gradient Background (Hidden until hover) */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

      {/* 2. Button Label */}
      <span className="relative z-10 font-bold tracking-wide uppercase text-sm md:text-base">
        {label}
      </span>

      {/* 3. Subtle Inner Glow */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all" />
    </div>
  );

  // If href is provided, wrap in Next.js Link
  if (href) {
    return (
      <Link href={href}>
        {content}
      </Link>
    );
  }

  // Otherwise, return as a standard button
  return (
    <button onClick={onClick} type="button">
      {content}
    </button>
  );
}