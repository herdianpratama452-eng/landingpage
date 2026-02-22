import { Laptop, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Laptop className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-white">TechForge</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pusat Laptop Original dengan Garansi Resmi. Temukan laptop idamanmu untuk gaming, produktivitas, dan kreasi tanpa batas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary/20 text-gray-400 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary/20 text-gray-400 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary/20 text-gray-400 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Produk</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Laptop Gaming</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Ultrabook Office</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Creator Series</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Student Edition</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Layanan</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Booking Offline</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Service & Upgrade</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Live Demo</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Trade In</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Bantuan</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Garansi & Retur</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Lacak Pesanan</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Hubungi Kami</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} TechForge. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
