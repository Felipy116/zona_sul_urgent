"use client";

import React, { useState, useEffect } from 'react';
import { Menu, Search, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Segurança', href: '#' },
    { name: 'Trânsito', href: '#' },
    { name: 'Comunidade', href: '#' },
    { name: 'Anuncie', href: '#' },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
          <BrandLogo className={isScrolled ? "scale-90 origin-left" : ""} />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-black text-black uppercase tracking-tighter hover:text-brand-red transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={24} />
          </button>
          <a 
            href="https://wa.me/your-number" 
            target="_blank" 
            className="hidden sm:flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full font-bold hover:bg-green-600 transition-colors shadow-sm"
          >
            <MessageCircle size={20} />
            <span className="text-sm">DENUNCIE</span>
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black text-white p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xl font-black uppercase tracking-tighter border-b border-gray-800 pb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/your-number" 
            target="_blank" 
            className="flex items-center justify-center gap-2 bg-green-500 text-white p-3 rounded-lg font-bold"
          >
            <MessageCircle size={24} />
            WHATSAPP
          </a>
        </div>
      )}
    </header>
  );
};
