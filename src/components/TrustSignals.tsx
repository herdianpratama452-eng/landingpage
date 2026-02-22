"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Wrench, RefreshCw } from "lucide-react";

export default function TrustSignals() {
  const brands = ["ROG", "TUF", "MacBook", "Legion", "Predator", "ZenBook", "Omen", "ThinkPad"];
  
  const guarantees = [
    {
      icon: Shield,
      title: "Garansi Resmi",
      desc: "100% Original dari Distributor"
    },
    {
      icon: RefreshCw,
      title: "Tukar Tambah",
      desc: "Upgrade laptop lama ke baru"
    },
    {
      icon: Wrench,
      title: "After Sales",
      desc: "Layanan perbaikan prioritas"
    },
    {
      icon: CheckCircle2,
      title: "Quality Check",
      desc: "Dites sebelum diserahkan"
    }
  ];

  return (
    <section className="py-16 bg-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Brands Marquee */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">
          Partner Brand Resmi
        </p>
        
        {/* Simple Marquee implementation */}
        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex whitespace-nowrap gap-12 sm:gap-24 items-center pr-12 sm:pr-24"
          >
            {[...brands, ...brands].map((brand, i) => (
              <span 
                key={i} 
                className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-gray-500 to-gray-700 opacity-50 hover:opacity-100 hover:from-white hover:to-gray-400 transition-all cursor-default"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
