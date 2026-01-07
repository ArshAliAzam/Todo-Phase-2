import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      
      {/* Background Layers - Pointer events none taake buttons block na hon */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000')] bg-cover bg-center opacity-30 mix-blend-screen scale-110" />
        <div className="absolute bottom-0 w-full h-full fire-bg opacity-60" />
        
        {/* Ash Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="ash"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 7 + 4 + 's',
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="relative z-50 w-full max-w-xl px-6">
        {/* Angular Carbon Card */}
        <div 
          className="carbon-fiber border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden"
          style={{ 
            clipPath: 'polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)' 
          }}
        >
          {/* Top/Bottom Glow Lines */}
          <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
          <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

          <div className="bg-black/60 backdrop-blur-sm p-12 md:p-16 text-center">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase italic mb-4 drop-shadow-2xl">
              AVENGERS TODO
            </h1>
            
            <p className="text-gray-400 text-sm md:text-base font-medium leading-relaxed italic mb-10 border-l-2 border-orange-600/50 pl-4 inline-block">
              "A superhero-themed todo application with secure authentication"
            </p>

            <div className="flex flex-col gap-5 max-w-xs mx-auto">
              {/* Login Button - Clickable Link */}
              <Link href="/login" className="block w-full">
                <button className="group relative w-full py-4 bg-[#e65100] hover:bg-[#ff6d00] text-white font-bold uppercase tracking-widest rounded transition-all shadow-[0_5px_0_rgb(90,30,0)] active:translate-y-[2px] active:shadow-[0_2px_0_rgb(90,30,0)]">
                  Login
                  {/* Subtle shine effect on hover */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </button>
              </Link>

              {/* Register Button - Clickable Link */}
              <Link href="/register" className="block w-full">
                <button className="w-full py-4 bg-[#222] hover:bg-[#2a2a2a] text-gray-300 font-bold uppercase tracking-widest rounded border border-white/5 transition-all shadow-[0_5px_0_rgb(10,10,10)] active:translate-y-[2px] active:shadow-[0_2px_0_rgb(10,10,10)]">
                  Register
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}