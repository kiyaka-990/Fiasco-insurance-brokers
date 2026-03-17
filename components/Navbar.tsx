'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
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

function FiascoLogo({ height = 44 }: { height?: number }) {
  return (
    <svg width={height * 4.2} height={height} viewBox="0 0 210 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Vertical bar of cross */}
      <rect x="4" y="2" width="9" height="32" rx="1" fill="#1DB954" />
      {/* Horizontal bar of cross */}
      <rect x="0" y="10" width="17" height="9" rx="1" fill="#1DB954" />
      {/* Stylized F vertical */}
      <rect x="22" y="2"  width="3" height="32" rx="0.5" fill="#1DB954" />
      {/* Stylized F top bar */}
      <rect x="22" y="2"  width="9" height="6"  rx="0.5" fill="#1DB954" />
      {/* Stylized F mid bar */}
      <rect x="22" y="15" width="7" height="5"  rx="0.5" fill="#1DB954" />
      {/* FIASCO wordmark */}
      <text x="36" y="30"
        fontFamily="'Arial Black', 'Arial', sans-serif"
        fontWeight="900" fontSize="28" letterSpacing="1" fill="white">
        FIASCO
      </text>
      {/* Green underline — full width */}
      <rect x="36" y="35" width="172" height="2" rx="1" fill="#1DB954" />
      {/* INSURANCE BROKERS — wider viewBox so nothing is clipped */}
      <text x="36" y="47"
        fontFamily="'Arial', sans-serif"
        fontWeight="400" fontSize="8" letterSpacing="2.8" fill="white" opacity="0.85">
        INSURANCE BROKERS
      </text>
    </svg>
  );
}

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
        scrolled
          ? 'py-2 bg-[#0A0A0A]/96 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'py-4 bg-transparent'
      )}>
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#1DB954] to-transparent" />
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="flex items-center shrink-0">
            <FiascoLogo height={scrolled ? 36 : 44} />
          </a>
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
          <a href="tel:+254712770999"
            className="hidden lg:flex items-center gap-2 bg-[#1DB954] text-black px-5 py-2.5 text-[11px] tracking-[1.5px] uppercase font-display font-700 rounded-sm hover:bg-[#23D25A] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(29,185,84,0.35)] shrink-0">
            <Phone size={13} /> Call Now
          </a>
          <button className="lg:hidden text-white p-1 shrink-0" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0,y:-16 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-16 }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl border-b border-[#1DB954]/20 lg:hidden">
            <div className="px-6 pt-5 pb-3 border-b border-white/05">
              <FiascoLogo height={36} />
              <p className="text-[#1DB954] text-[10px] italic font-body mt-2 opacity-70">"Feel Better, Live Better"</p>
            </div>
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
                <a href="tel:+254712770999"
                  className="flex items-center justify-center gap-2 bg-[#1DB954] text-black px-4 py-3 text-[12px] font-display font-700 tracking-wider uppercase rounded mt-2">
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