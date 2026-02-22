"use client";

import { useState } from "react";
import { Check, Columns3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Laptops = [
  {
    id: "legion-pro-7i",
    name: "Legion Pro 7i Gen 9",
    specs: {
      cpu: "Intel Core i9-14900HX",
      gpu: "RTX 4090 16GB 175W",
      ram: "32GB DDR5 5600MHz",
      storage: "2TB SSD Gen 4",
      display: "16\" WQXGA (2560x1600) 240Hz",
      weight: "2.8 kg",
      battery: "99.99Wh",
      price: "Rp 63.999.000",
    }
  },
  {
    id: "rog-scar-18",
    name: "ROG Strix SCAR 18",
    specs: {
      cpu: "Intel Core i9-14900HX",
      gpu: "RTX 4090 16GB 175W",
      ram: "64GB DDR5 5600MHz",
      storage: "2TB SSD Gen 4 Raid 0",
      display: "18\" Mini LED QHD+ 240Hz",
      weight: "3.1 kg",
      battery: "90Wh",
      price: "Rp 65.999.000",
    }
  },
  {
    id: "macbook-pro-16",
    name: "MacBook Pro 16 M3 Max",
    specs: {
      cpu: "Apple M3 Max 16-core",
      gpu: "40-core GPU",
      ram: "64GB Unified",
      storage: "2TB SSD",
      display: "16.2\" Liquid Retina XDR 120Hz",
      weight: "2.14 kg",
      battery: "100Wh",
      price: "Rp 72.499.000",
    }
  }
];

export default function ProductComparison() {
  const [selectedA, setSelectedA] = useState(Laptops[0]);
  const [selectedB, setSelectedB] = useState(Laptops[1]);

  const features = ["cpu", "gpu", "ram", "storage", "display", "weight", "battery", "price"];
  const labels: Record<string, string> = {
    cpu: "Prosesor (CPU)",
    gpu: "Kartu Grafis (GPU)",
    ram: "Memori (RAM)",
    storage: "Penyimpanan",
    display: "Layar",
    weight: "Berat",
    battery: "Baterai",
    price: "Harga Banderol"
  };

  return (
    <section className="py-24 bg-[#080808] border-y border-white/5 relative" id="compare">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-[150px] opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 mb-6"
          >
            <Columns3 className="w-8 h-8 text-primary" />
          </motion.div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Bingung Pilih Mana?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Gunakan fitur perbandingan komprehensif kami untuk mencari tahu spesifikasi detail secara berdampingan.
          </p>
        </div>

        <div className="bg-[#0c0c0c] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header Selectors */}
          <div className="grid grid-cols-2 bg-[#0f0f0f] border-b border-white/10 divide-x divide-white/5">
            <div className="p-6 md:p-8">
              <label className="block text-sm text-gray-500 mb-2">Model 1</label>
              <select 
                title="Pilih Model 1"
                className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:ring-2 focus:ring-primary focus:outline-none appearance-none cursor-pointer"
                value={selectedA.id}
                onChange={(e) => setSelectedA(Laptops.find(l => l.id === e.target.value) || Laptops[0])}
              >
                {Laptops.map(laptop => (
                  <option key={laptop.id} value={laptop.id} disabled={laptop.id === selectedB.id}>
                    {laptop.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="p-6 md:p-8">
              <label className="block text-sm text-gray-500 mb-2">Model 2</label>
              <select 
                title="Pilih Model 2"
                className="w-full bg-[#151515] border border-transparent rounded-xl px-4 py-3 text-white font-medium focus:ring-2 focus:ring-purple focus:outline-none appearance-none cursor-pointer bg-gradient-to-r hover:border-purple/30 transition-colors"
                value={selectedB.id}
                onChange={(e) => setSelectedB(Laptops.find(l => l.id === e.target.value) || Laptops[1])}
              >
                {Laptops.map(laptop => (
                  <option key={laptop.id} value={laptop.id} disabled={laptop.id === selectedA.id}>
                    {laptop.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table Content */}
          <div className="divide-y divide-white/5">
            {features.map((keyOuter, i) => {
              const key = keyOuter as keyof typeof selectedA.specs;
              return (
                <div key={keyOuter} className="grid grid-cols-1 md:grid-cols-[1fr_2fr] hover:bg-white/[0.02] transition-colors relative">
                  {/* Label for Mobile */}
                  <div className="md:hidden pt-4 px-6 text-xs font-bold uppercase tracking-widest text-primary">
                    {labels[keyOuter]}
                  </div>
                  
                  {/* Values */}
                  <div className="grid grid-cols-2 md:col-span-2 divide-x divide-white/5 md:relative">
                    {/* Label for Desktop (Absolute Centered inside the row) */}
                    <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none z-10 w-full">
                      <div className="bg-[#151515] px-4 py-1 rounded-full border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-400 shadow-md">
                        {labels[keyOuter]}
                      </div>
                    </div>

                    <AnimatePresence mode="popLayout">
                      <motion.div 
                        key={`${selectedA.id}-${key}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 md:p-8 text-sm md:text-base text-gray-300 md:pr-24 text-left"
                      >
                        {key === 'price' ? <span className="text-primary font-bold">{selectedA.specs[key]}</span> : selectedA.specs[key]}
                      </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="popLayout">
                      <motion.div 
                        key={`${selectedB.id}-${key}`}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 md:p-8 text-sm md:text-base text-gray-300 md:pl-24 text-right"
                      >
                         {key === 'price' ? <span className="text-purple font-bold">{selectedB.specs[key]}</span> : selectedB.specs[key]}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Action Row */}
          <div className="grid grid-cols-2 divide-x divide-white/5 bg-[#0a0a0a]">
            <div className="p-6 text-center">
              <button className="w-full py-3 bg-white/5 hover:bg-primary text-white rounded-xl font-medium transition-all group max-w-xs mx-auto flex items-center justify-center gap-2">
                Pesan {selectedA.name.split(" ")[0]}
              </button>
            </div>
            <div className="p-6 text-center">
              <button className="w-full py-3 bg-white/5 hover:bg-purple text-white rounded-xl font-medium transition-all group max-w-xs mx-auto flex items-center justify-center gap-2">
                Pesan {selectedB.name.split(" ")[0]}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
