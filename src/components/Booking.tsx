"use client";

import { useState } from "react";
import { format, addDays } from "date-fns";
import { id } from "date-fns/locale";
import { Calendar, Clock, Store, PenTool, Video, Package, CheckCircle2, QrCode, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  { id: "visit", name: "Kunjungan Toko", icon: Store, desc: "Coba unit langsung" },
  { id: "preorder", name: "Pre-Order", icon: Package, desc: "Pesan sebelum rilis" },
  { id: "service", name: "Service/Upgrade", icon: PenTool, desc: "Ganti RAM/SSD" },
  { id: "demo", name: "Live Demo Video", icon: Video, desc: "Konsultasi via WA" },
];

export default function Booking() {
  const [selectedService, setSelectedService] = useState("visit");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Generate next 7 days
  const today = new Date();
  const availableDates = Array.from({ length: 7 }).map((_, i) => addDays(today, i));
  const availableTimes = ["10:00", "11:30", "13:00", "14:30", "16:00", "18:00"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !formData.name || !formData.phone) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <section className="py-24 bg-[#050505] relative" id="booking">
      <div className="absolute left-0 bottom-0 w-1/2 h-1/2 bg-purple/10 rounded-full blur-[150px] opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Jadwalkan <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple">Eksplorasi Anda.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Tak perlu antre. Booking slot waktu Anda untuk mencoba langsung, servis, atau pre-order laptop impian secara eksklusif.
            </p>

            <ul className="space-y-6">
              {[
                "Notifikasi WhatsApp otomatis H-2 jam",
                "Staf khusus untuk memandu Anda",
                "Kepastian ketersediaan stok & part"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl relative">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* 1. Pilih Layanan */}
                <div>
                  <label className="block text-white font-medium mb-4 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-xs font-bold">1</span>
                    Pilih Layanan
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {services.map(srv => {
                      const Icon = srv.icon;
                      const isSelected = selectedService === srv.id;
                      return (
                         <div 
                          key={srv.id}
                          onClick={() => setSelectedService(srv.id)}
                          className={`cursor-pointer p-4 rounded-xl border transition-all ${
                            isSelected 
                              ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(59,130,246,0.15)]" 
                              : "bg-white/5 border-white/5 hover:border-white/20"
                          }`}
                        >
                          <Icon className={`w-6 h-6 mb-2 ${isSelected ? "text-primary" : "text-gray-400"}`} />
                          <div className={`font-semibold ${isSelected ? "text-white" : "text-gray-300"}`}>{srv.name}</div>
                          <div className="text-xs text-gray-500 mt-1">{srv.desc}</div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* 2. Jadwal */}
                <div>
                  <label className="block text-white font-medium mb-4 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-xs font-bold">2</span>
                    Pilih Jadwal
                  </label>
                  
                  {/* Dates */}
                  <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
                    {availableDates.map((date, i) => {
                      const isSelected = selectedDate?.toDateString() === date.toDateString();
                      return (
                        <div 
                          key={i}
                          onClick={() => setSelectedDate(date)}
                          className={`cursor-pointer flex-shrink-0 w-20 py-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                            isSelected 
                              ? "bg-purple/20 border-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]" 
                              : "bg-white/5 border-white/5 hover:border-white/20"
                          }`}
                        >
                          <span className="text-xs text-gray-400 uppercase">{format(date, 'EEE', { locale: id })}</span>
                          <span className={`text-2xl font-bold my-1 ${isSelected ? "text-purple" : "text-white"}`}>
                            {format(date, 'd')}
                          </span>
                          <span className="text-xs text-gray-500">{format(date, 'MMM')}</span>
                        </div>
                      )
                    })}
                  </div>

                  {/* Times */}
                  {selectedDate && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-2"
                    >
                      {availableTimes.map(time => (
                         <div 
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`cursor-pointer py-2 rounded-lg border text-center text-sm font-medium transition-all ${
                            selectedTime === time 
                              ? "bg-primary text-white border-primary" 
                              : "bg-white/5 border-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          {time}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* 3. Data Diri */}
                <div>
                  <label className="block text-white font-medium mb-4 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-xs font-bold">3</span>
                    Informasi Kontak
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Nama Lengkap" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    <input 
                      type="tel" 
                      placeholder="No. WhatsApp" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="bg-[#151515] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting || !selectedDate || !selectedTime || !formData.name || !formData.phone}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-purple text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Memproses...</span>
                      </div>
                    ) : "Konfirmasi Booking"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl max-w-md w-full relative overflow-hidden text-center"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-purple" />
              
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Booking Berhasil!</h3>
              <p className="text-gray-400 mb-8">
                Halo {formData.name}, detail booking {services.find(s=>s.id === selectedService)?.name} Anda telah kami konfirmasi.
              </p>

              <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                <QrCode className="w-32 h-32 text-black" />
              </div>

              <p className="text-sm text-gray-500 mb-6 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                {selectedDate && format(selectedDate, 'dd MMM yyyy')} - {selectedTime} WIB
              </p>

              <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 text-sm text-primary text-left">
                <strong>Info:</strong> Notifikasi WhatsApp beserta kode QR akses telah dikirimkan ke {formData.phone}. 
                Tunjukkan QR code ini saat tiba.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
