"use client";

import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-gray-300">Rilis Terbaru 2024</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Performa <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple">Tanpa Batas</span><br />
              di Ujung Jari Anda.
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              Pusat Laptop Original dengan Garansi Resmi. Booking unit pilihanmu hari ini dan jemput langsung di toko terdekat.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] transition-all transform hover:-translate-y-1">
                Cek Stok Hari Ini
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-semibold transition-all">
                <ShieldCheck className="w-5 h-5 text-purple" />
                Garansi Resmi
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Tersedia 50+ Unit
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary/50"></span>
                Bisa Cicilan 0%
              </div>
            </div>
          </motion.div>

          {/* Visual 3D / Laptop Image Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative hidden lg:block perspective-1000"
          >
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-white/5 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border border-primary/20 animate-[spin_15s_linear_infinite_reverse]" />
              
              {/* Laptop Mockup Image (placeholder that looks shiny) */}
              <div className="relative z-10 w-full max-w-lg drop-shadow-[0_0_50px_rgba(59,130,246,0.3)]">
                <div className="w-full h-64 bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-700 rounded-t-xl border border-white/10 border-b-0 relative overflow-hidden flex items-center justify-center shadow-2xl">
                  {/* Screen Content */}
                  <div className="absolute inset-2 bg-black rounded-lg overflow-hidden border border-white/5">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple/20 opacity-50" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 flex-col">
                      <Zap className="w-12 h-12 text-primary drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                      <span className="text-white font-bold tracking-widest text-xl opacity-80 uppercase">Ultra Power</span>
                    </div>
                  </div>
                </div>
                {/* Keyboard Base */}
                <div className="w-[110%] -ml-[5%] h-6 bg-gradient-to-b from-gray-400 to-gray-600 rounded-b-xl rounded-t-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-b border-gray-500 relative flex justify-center">
                  <div className="w-1/4 h-1 bg-gray-400 absolute top-0 rounded-b-md" />
                </div>
              </div>
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-20 right-10 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl"
            >
              <div className="text-primary font-bold text-xl">RTX 4090</div>
              <div className="text-xs text-gray-400">Powered Inside</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-32 left-0 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl"
            >
              <div className="text-purple font-bold text-xl">240Hz</div>
              <div className="text-xs text-gray-400">OLED Display</div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
