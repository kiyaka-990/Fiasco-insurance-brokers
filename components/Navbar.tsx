'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Shield } from 'lucide-react';
import clsx from 'clsx';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why' },
  { label: 'Products', href: '#products' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <nav className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        scrolled ? 'py-3 bg-[#0A0A0A]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'py-5 bg-transparent'
      )}>
        {/* Green top accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#1DB954] to-transparent" />

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-[#1DB954] rounded-sm rotate-3 group-hover:rotate-6 transition-transform" />
              <Shield size={18} className="relative z-10 text-black fill-black" />
            </div>
            <div>
              <div className="font-display font-800 text-xl text-white tracking-[3px] leading-none">FIASCO</div>
              <div className="text-[8px] tracking-[2.5px] uppercase text-[#1DB954] font-body font-500 leading-none mt-0.5">Insurance Brokers Ltd</div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="text-white/60 hover:text-[#1DB954] text-[12px] tracking-[1.5px] uppercase font-body font-500 transition-colors relative group">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-[1px] bg-[#1DB954] transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="tel:+254712770999" className="hidden lg:flex items-center gap-2 bg-[#1DB954] text-black px-5 py-2.5 text-[11px] tracking-[1.5px] uppercase font-display font-700 rounded-sm hover:bg-[#23D25A] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(29,185,84,0.35)]">
            <Phone size={13} /> Call Now
          </a>

          <button className="lg:hidden text-white p-1" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl border-b border-[#1DB954]/20 lg:hidden">
            <ul className="flex flex-col p-6 gap-4">
              {links.map(l => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)}
                    className="text-white/70 hover:text-[#1DB954] text-[13px] tracking-[2px] uppercase font-body font-500 block py-2 border-b border-white/05 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="tel:+254712770999" className="flex items-center justify-center gap-2 bg-[#1DB954] text-black px-4 py-3 text-[12px] font-display font-700 tracking-wider uppercase rounded mt-2">
                  <Phone size={14} /> +254 712 770 999
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
