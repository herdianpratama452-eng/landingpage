"use client";

import { motion } from "framer-motion";
import { Gamepad2, Briefcase, Palette, GraduationCap } from "lucide-react";

export default function Categories() {
  const categories = [
    {
      id: "gaming",
      name: "Gaming",
      description: "Performa maksimal untuk AAA games",
      icon: Gamepad2,
      color: "from-red-500/20 to-orange-500/20",
      textColor: "text-orange-500",
      borderColor: "border-orange-500/30",
    },
    {
      id: "office",
      name: "Office & Pro",
      description: "Ultrabook ringan, baterai awet",
      icon: Briefcase,
      color: "from-blue-500/20 to-cyan-500/20",
      textColor: "text-blue-500",
      borderColor: "border-blue-500/30",
    },
    {
      id: "creator",
      name: "Creator",
      description: "Layar akurat & GPU powerful",
      icon: Palette,
      color: "from-purple-500/20 to-pink-500/20",
      textColor: "text-purple-500",
      borderColor: "border-purple-500/30",
    },
    {
      id: "student",
      name: "Student",
      description: "Terjangkau & tangguh harian",
      icon: GraduationCap,
      color: "from-emerald-500/20 to-teal-500/20",
      textColor: "text-emerald-500",
      borderColor: "border-emerald-500/30",
    },
  ];

  return (
    <section className="py-20 relative z-20 bg-[#050505]" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Temukan Laptop Sesuai Kebutuhan</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dari gaming berat hingga tugas kuliah harian, temukan perangkat yang dirancang khusus untuk rutinitas Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group cursor-pointer relative p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:${cat.borderColor} transition-all duration-300 overflow-hidden`}
              >
                {/* Background Gradient Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${cat.textColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{cat.name}</h3>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {cat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
