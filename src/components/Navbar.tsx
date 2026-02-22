"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Laptop, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/10 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
              <Laptop className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              TechForge
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#store"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Katalog
            </Link>
            <Link
              href="#promo"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Promo
            </Link>
            <Link
              href="#compare"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Bandingkan
            </Link>
            <button className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-full shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all transform hover:-translate-y-0.5">
              Cek Stok
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-white/10 px-4 pt-2 pb-4 space-y-1">
          <Link
            href="#store"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
          >
            Katalog
          </Link>
          <Link
            href="#promo"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
          >
            Promo
          </Link>
          <Link
            href="#compare"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
          >
            Bandingkan
          </Link>
          <div className="pt-2">
            <button className="w-full px-5 py-2.5 bg-primary text-white text-center font-medium rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              Cek Stok
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
