"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle Login Simulation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  // 1. ADMIN DASHBOARD VIEW (Rendered if logged in)
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 p-4 md:p-10 pt-28 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-black text-cyan-400">COMMAND CENTER</h1>
              <p className="text-gray-400">Hafiz Sajid Syed Shopping Mall Management</p>
            </div>
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="px-6 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all text-sm font-bold"
            >
              Logout
            </button>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Total Sales", val: "$45,290", color: "from-blue-600" },
              { label: "Pending Orders", val: "12", color: "from-orange-500" },
              { label: "New Users", val: "+140", color: "from-emerald-500" },
              { label: "Site Hits", val: "12.5k", color: "from-fuchsia-600" }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} mb-4 opacity-50`}></div>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{item.label}</p>
                <h3 className="text-3xl font-black mt-2">{item.val}</h3>
              </div>
            ))}
          </div>

          {/* Product Management Section */}
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 md:p-10 backdrop-blur-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
              Live Inventory Status
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-500 text-xs uppercase border-b border-white/10">
                    <th className="pb-4 px-4">Image</th>
                    <th className="pb-4 px-4">Product Name</th>
                    <th className="pb-4 px-4">Stock</th>
                    <th className="pb-4 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {['n1.jpeg', 'n2.jpeg', 'n3.jpeg'].map((img, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                      <td className="py-4 px-4">
                        <img src={`/${img}`} className="w-12 h-12 rounded-lg object-cover border border-white/10" alt="product" />
                      </td>
                      <td className="py-4 px-4 font-bold text-sm">Mall Item {i + 1}</td>
                      <td className="py-4 px-4"><span className="text-green-400 font-mono">In Stock</span></td>
                      <td className="py-4 px-4">
                        <button className="text-xs font-bold text-cyan-400 hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. ADMIN LOGIN VIEW (Rendered if not logged in)
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6 relative overflow-hidden">
      {/* 3D Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse"></div>

      <div className="relative z-10 w-full max-w-md p-10 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-3xl shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-white">ADMIN <span className="text-cyan-400">LOGIN</span></h2>
          <p className="text-gray-400 mt-2">Secure access for Hafiz Sajid Syed Mall</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input 
              type="email" 
              required
              className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
              placeholder="Admin Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <input 
              type="password" 
              required
              className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none focus:ring-2 focus:ring-fuchsia-500/50 transition-all"
              placeholder="Secret Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all active:scale-95"
          >
            Enter Command Center
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link href="/" className="text-gray-500 hover:text-white text-xs transition">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}