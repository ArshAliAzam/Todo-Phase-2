'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/dashboard'); 
      } else {
        alert("Signup Failed! Check backend logs.");
      }
    } catch (err) {
      alert("Connection Error!");
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white flex items-center justify-center overflow-hidden font-sans">
      
      {/* --- FIXED BRIGHTER BACKGROUND --- */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000')] bg-cover bg-center scale-105"
          style={{ 
            opacity: '0.7', // Opacity barha di taake leaves nazar aayein
            filter: 'brightness(0.7) contrast(1.1)' // Brightness ko 0.4 se 0.7 kar diya
          }}
        />
        {/* Subtle Overlay taake text parhne mein masla na ho */}
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Cinematic Orange Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,68,0,0.2)_0%,transparent_80%)]" />
      </div>

      {/* --- REGISTER CARD --- */}
      <div 
        className="relative z-10 w-full max-w-lg p-12 bg-zinc-950/90 border border-white/10 backdrop-blur-md shadow-[0_0_80px_rgba(0,0,0,0.8)]"
        style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 92%, 92% 100%, 0 100%, 0 8%)' }}
      >
        <div className="mb-10 text-center">
          <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-2 text-white">
            JOIN THE INITIATIVE
          </h2>
          <div className="flex items-center justify-center gap-2">
             <span className="h-[1px] w-10 bg-orange-600"></span>
             <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.5em]">ESTABLISH SECURE LINK</p>
             <span className="h-[1px] w-10 bg-orange-600"></span>
          </div>
        </div>
        
        <form onSubmit={handleSignup} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1 block">First Name</label>
              <input required placeholder="TONY" className="w-full bg-black/60 border border-white/10 p-4 outline-none focus:border-orange-500 text-white font-bold italic transition-all" 
                onChange={(e)=>setFormData({...formData, firstName: e.target.value})} />
            </div>
            <div>
              <label className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1 block">Last Name</label>
              <input required placeholder="STARK" className="w-full bg-black/60 border border-white/10 p-4 outline-none focus:border-orange-500 text-white font-bold italic transition-all" 
                onChange={(e)=>setFormData({...formData, lastName: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1 block">Email Address</label>
            <input required type="email" placeholder="IRONMAN@STARK.COM" className="w-full bg-black/60 border border-white/10 p-4 outline-none focus:border-orange-500 text-white font-bold transition-all" 
              onChange={(e)=>setFormData({...formData, email: e.target.value})} />
          </div>

          <div>
            <label className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1 block">Secret Password</label>
            <input required type="password" placeholder="••••••••" className="w-full bg-black/60 border border-white/10 p-4 outline-none focus:border-orange-500 text-white font-bold transition-all" 
              onChange={(e)=>setFormData({...formData, password: e.target.value})} />
          </div>
          
          <button type="submit" className="w-full py-5 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase tracking-[0.4em] shadow-[0_6px_0_rgb(120,40,0)] active:translate-y-1 active:shadow-none transition-all mt-4">
            SIGN UP
          </button>
        </form>

        <div className="absolute top-4 right-6 text-[9px] text-white/20 font-mono tracking-widest">ID: AUTH_7782</div>
      </div>
    </main>
  );
}