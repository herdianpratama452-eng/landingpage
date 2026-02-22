"use client";

import { motion } from "framer-motion";
import { Cpu, MemoryStick, HardDrive, Monitor, ArrowRight, Star } from "lucide-react";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "ROG Strix SCAR 18",
      category: "Gaming Flagship",
      price: "Rp 65.999.000",
      rating: 4.9,
      reviews: 128,
      specs: {
        cpu: "Intel Core i9-14900HX",
        ram: "64GB DDR5 5600MHz",
        storage: "2TB PCIe 4.0 NVMe",
        gpu: "RTX 4090 16GB",
        display: "18\" Mini LED QHD+ 240Hz",
      },
      badge: "Laris Manis",
    },
    {
      id: 2,
      name: "MacBook Pro M3 Max",
      category: "Creator Pro",
      price: "Rp 72.499.000",
      rating: 4.9,
      reviews: 245,
      specs: {
        cpu: "Apple M3 Max 16-core",
        ram: "64GB Unified Memory",
        storage: "2TB SSD",
        gpu: "40-core GPU",
        display: "16.2\" Liquid Retina XDR",
      },
      badge: "Terbaru",
    },
    {
      id: 3,
      name: "Zenbook S 13 OLED",
      category: "Office Ultralight",
      price: "Rp 21.999.000",
      rating: 4.8,
      reviews: 89,
      specs: {
        cpu: "Intel Core Ultra 7",
        ram: "32GB LPDDR5X",
        storage: "1TB PCIe 4.0 NVMe",
        gpu: "Intel Arc Graphics",
        display: "13.3\" 2.8K OLED 60Hz",
      },
      badge: "Paling Ringan",
    },
  ];

  return (
    <section className="py-24 bg-[#050505] relative" id="store">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Produk Unggulan</h2>
            <p className="text-gray-400 max-w-xl">
              Pilihan terbaik bulan ini. Performa tanpa batas siap menemani aktivitas harianmu atau sesi gaming semalaman.
            </p>
          </div>
          <button className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group">
            Lihat Semua Katalog
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative bg-[#0a0a0a] rounded-2xl border border-white/5 overflow-hidden hover:border-primary/50 transition-colors"
            >
              {/* Image Placeholder area */}
              <div className="relative h-64 bg-gradient-to-br from-gray-900 to-black p-6 flex flex-col items-center justify-center border-b border-white/5 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-xs font-medium text-white shadow-lg">
                  {product.badge}
                </div>
                
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1 text-yellow-500 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-bold">{product.rating}</span>
                </div>

                {/* Abstract Laptop Shape */}
                <div className="relative w-48 h-32 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 z-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-500 rounded-lg shadow-2xl skew-x-12 opacity-50" />
                  <div className="absolute inset-2 bg-black rounded border border-gray-600 overflow-hidden flex items-center justify-center">
                    <div className="text-xs font-bold text-gray-700 opacity-50">{product.name}</div>
                  </div>
                  <div className="absolute -bottom-3 -left-4 w-56 h-3 bg-gray-600 rounded-b-lg border-t border-gray-500 shadow-xl" />
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen" />
              </div>

              {/* Specs Overlay Details on Hover */}
              <div className="absolute inset-x-0 bottom-[185px] p-6 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 translate-y-[200px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                <h4 className="text-xs text-primary font-bold tracking-widest uppercase mb-3">Spesifikasi Kunci</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <Cpu className="w-4 h-4 text-gray-500" /> {product.specs.cpu}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <Monitor className="w-4 h-4 text-gray-500" /> {product.specs.gpu}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <MemoryStick className="w-4 h-4 text-gray-500" /> {product.specs.ram}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <HardDrive className="w-4 h-4 text-gray-500" /> {product.specs.storage}
                  </li>
                </ul>
              </div>

              <div className="p-6 relative z-10 bg-[#0a0a0a]">
                <div className="text-sm text-gray-500 mb-2">{product.category}</div>
                <h3 className="text-xl font-bold text-white mb-4 line-clamp-1">{product.name}</h3>
                
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Mulai dari</div>
                    <div className="text-lg font-bold text-primary">{product.price}</div>
                  </div>
                  <button className="p-3 rounded-xl bg-white/5 hover:bg-primary text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all">
                    <ArrowRight className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
