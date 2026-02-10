"use client";

import React, { useState } from 'react';
import Link from 'next/link';

// Sample data for the cart
const initialCart = [
  { id: 1, name: "Premium Watch N1", price: 299, img: "/n1.jpeg", qty: 1 },
  { id: 2, name: "Luxury Fragrance N2", price: 150, img: "/n2.jpeg", qty: 1 },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
          Your Shopping Bag
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* 1. Left Column: Product List */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="group relative flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-cyan-500/50 transition-all duration-500">
                <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden border border-white/10">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-cyan-400 font-mono text-lg">${item.price}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 bg-black/40 px-4 py-2 rounded-xl border border-white/5">
                  <button onClick={() => updateQty(item.id, -1)} className="text-xl hover:text-cyan-400">-</button>
                  <span className="font-bold w-6 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="text-xl hover:text-cyan-400">+</button>
                </div>

                <button className="text-gray-500 hover:text-red-500 transition">
                  ✕
                </button>
              </div>
            ))}

            {cart.length === 0 && (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/20">
                <p className="text-gray-400 mb-6">Your cart is currently empty.</p>
                <Link href="/product" className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold">Start Shopping</Link>
              </div>
            )}
          </div>

          {/* 2. Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 backdrop-blur-2xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-6">Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-fuchsia-500">${subtotal}</span>
                </div>
              </div>

              <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(192,38,211,0.4)] transition-all active:scale-95">
                Proceed to Checkout
              </button>
              
              <div className="mt-6 flex justify-center gap-4">
                <img src="https://img.icons8.com/color/48/visa.png" className="h-6 grayscale hover:grayscale-0 transition" alt="visa" />
                <img src="https://img.icons8.com/color/48/mastercard.png" className="h-6 grayscale hover:grayscale-0 transition" alt="mastercard" />
                <img src="https://img.icons8.com/color/48/paypal.png" className="h-6 grayscale hover:grayscale-0 transition" alt="paypal" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}