'use client'; // Client-side logic ke liye lazmi hai

import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Navigation ke liye import
import React, { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Form Submit Function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Abhi ke liye hum sirf redirect kar rahe hain
    // Baad mein yahan Backend API call (fetch) add karenge
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000); // 1 second ka delay 'Mission Loading' feel ke liye
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      
      {/* Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000')] bg-cover bg-center opacity-30 mix-blend-screen scale-110" />
        <div className="absolute bottom-0 w-full h-full bg-[radial-gradient(circle_at_bottom,rgba(255,68,0,0.4)_0%,transparent_70%)] blur-[60px] opacity-60" />
      </div>

      {/* Login Card Container */}
      <div className="relative z-50 w-full max-w-lg px-6">
        <div 
          className="carbon-fiber border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden"
          style={{ 
            clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)' 
          }}
        >
          {/* Top/Bottom Glow Lines */}
          <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
          <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

          <div className="bg-black/80 backdrop-blur-md p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white uppercase italic mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-400 text-sm italic mb-8 border-l-2 border-orange-600/50 pl-3 inline-block">
              Sign in to your Avengers Todo account
            </p>

            {/* Login Form with onSubmit */}
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-orange-500 font-bold ml-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  placeholder="stark@avengers.com" 
                  className="w-full p-4 bg-white/5 border border-white/10 rounded focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-orange-500 font-bold ml-1">Secret Password</label>
                <input 
                  required
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full p-4 bg-white/5 border border-white/10 rounded focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white transition-all"
                />
              </div>

              {/* 3D Sign In Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="group relative w-full mt-6 py-4 bg-[#e65100] hover:bg-[#ff6d00] text-white font-black uppercase tracking-[0.2em] rounded transition-all shadow-[0_5px_0_rgb(90,30,0)] active:translate-y-[2px] active:shadow-[0_2px_0_rgb(90,30,0)] overflow-hidden disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-gray-500 text-xs tracking-wider uppercase">
                Don't have an account? {' '}
                <Link href="/register" className="text-orange-500 hover:text-orange-400 font-black transition-colors">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}