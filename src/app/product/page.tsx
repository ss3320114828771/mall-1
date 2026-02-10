"use client";

import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: "Elite Chrono", price: 299, category: "Watches", img: "/n1.jpeg", color: "from-blue-500" },
  { id: 2, name: "Midnight Essence", price: 150, category: "Fragrance", img: "/n2.jpeg", color: "from-purple-500" },
  { id: 3, name: "Arctic Tech", price: 899, category: "Gadgets", img: "/n3.jpeg", color: "from-cyan-500" },
  { id: 4, name: "Titanium Case", price: 45, category: "Accessories", img: "/n4.jpeg", color: "from-emerald-500" },
  { id: 5, name: "Urban Kicks", price: 120, category: "Footwear", img: "/n5.jpeg", color: "from-orange-500" },
];

export default function ProductPage() {
  const [filter, setFilter] = useState('All');

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* 1. Mobile-Friendly Filter Bar */}
        <aside className="lg:w-64 space-y-8">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl sticky top-28">
            <h2 className="text-xl font-bold mb-6 text-cyan-400">Categories</h2>
            <div className="flex flex-wrap lg:flex-col gap-3">
              {['All', 'Watches', 'Fragrance', 'Gadgets', 'Footwear'].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    filter === cat 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* 2. Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Featured <span className="text-gray-500 text-xl font-normal">({PRODUCTS.length})</span></h1>
            <select className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-cyan-500">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {PRODUCTS.map((item) => (
              <div 
                key={item.id} 
                className="group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
              >
                {/* Image Container with 3D Zoom */}
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-cyan-400 border border-white/10">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 italic">Exclusive Hafiz Sajid Syed Collection</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-black text-white">${item.price}</span>
                    <button className={`p-3 rounded-2xl bg-gradient-to-br ${item.color} to-black/40 hover:scale-110 transition-transform active:scale-95 shadow-lg`}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}