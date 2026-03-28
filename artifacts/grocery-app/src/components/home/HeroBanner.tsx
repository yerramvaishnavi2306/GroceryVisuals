import { ArrowRight, Clock, ShieldCheck, ThumbsUp } from "lucide-react";

export function HeroBanner() {
  return (
    <div className="w-full">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-emerald-900 to-primary text-white shadow-xl">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 C30,40 70,60 100,0 L100,100 L0,100 Z" fill="currentColor" opacity="0.3"/>
            <circle cx="80" cy="20" r="15" fill="currentColor" opacity="0.5"/>
          </svg>
        </div>
        
        <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-sm font-bold mb-4 border border-white/20">
              ⚡ Superfast Delivery
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Fresh Groceries<br/>
              <span className="text-emerald-300">Delivered in 10 Mins</span>
            </h1>
            <p className="text-emerald-50 text-lg mb-8 max-w-md">
              Skip the queue and the heavy bags. Get fresh produce, dairy, and daily essentials delivered right to your doorstep.
            </p>
            <button className="bg-white text-primary px-8 py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2 group">
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="hidden md:grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center w-32 h-32 hover:bg-white/20 transition-colors">
              <Clock className="w-8 h-8 mb-2 text-emerald-300" />
              <span className="font-bold text-sm">10 Min<br/>Delivery</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center w-32 h-32 hover:bg-white/20 transition-colors mt-8">
              <ThumbsUp className="w-8 h-8 mb-2 text-emerald-300" />
              <span className="font-bold text-sm">Best<br/>Prices</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center w-32 h-32 hover:bg-white/20 transition-colors -mt-8">
              <ShieldCheck className="w-8 h-8 mb-2 text-emerald-300" />
              <span className="font-bold text-sm">Quality<br/>Assured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
