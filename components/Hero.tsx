'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Shield, ChevronDown, Phone, Mail } from 'lucide-react';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1600&q=80',
    tag: 'Life & Health Insurance',
    headline: ['Protect What', 'Matters', 'Most'],
    accent: 1,
    sub: 'Comprehensive life, health, and personal accident insurance designed to give you and your family lasting security.',
  },
  {
    img: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1600&q=80',
    tag: 'Business Insurance',
    headline: ['Shield Your', 'Business', 'Assets'],
    accent: 1,
    sub: 'Tailored corporate and business insurance solutions — from fire and liability to professional indemnity and group schemes.',
  },
  {
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80',
    tag: 'Motor Vehicle Insurance',
    headline: ['Drive With', 'Complete', 'Confidence'],
    accent: 1,
    sub: 'Private, commercial and fleet motor insurance with the best market rates and fast claims processing.',
  },
  {
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80',
    tag: 'Property Insurance',
    headline: ['Secure Your', 'Property &', 'Investments'],
    accent: 1,
    sub: 'Domestic and commercial property insurance covering fire, theft, and all allied perils — your assets are safe with us.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const slide = slides[current];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG Images */}
      <AnimatePresence>
        {slides.map((s, i) => i === current && (
          <motion.div key={i} className="absolute inset-0 z-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}>
            <motion.div className="absolute inset-0"
              initial={{ scale: 1.08 }} animate={{ scale: 1 }}
              transition={{ duration: 7, ease: 'easeOut' }}>
              <img src={s.img} alt={s.tag} className="w-full h-full object-cover" />
            </motion.div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.8) 55%, rgba(10,10,10,0.4) 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 50%)' }} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Grid + Dot overlays */}
      <div className="absolute inset-0 z-[1] grid-bg opacity-100" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(29,185,84,0.12) 0%, transparent 70%)' }} />

      {/* Scan line effect */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <motion.div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1DB954]/30 to-transparent"
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 2 }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* IRA badge */}
          <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ duration:.5 }}
            className="inline-flex items-center gap-2 glass-green px-4 py-2 rounded-full mb-6">
            <Shield size={12} className="text-[#1DB954]" />
            <span className="text-[#1DB954] text-[10px] tracking-[2.5px] uppercase font-body font-600">IRA Licensed Broker · Kenya</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse-dot" />
          </motion.div>

          {/* Tag */}
          <AnimatePresence mode="wait">
            <motion.div key={'tag'+current} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
              transition={{ duration:.4 }}
              className="text-[#1DB954] text-[11px] tracking-[3px] uppercase font-body font-600 mb-4">
              {slide.tag}
            </motion.div>
          </AnimatePresence>

          {/* Headline */}
          <div className="mb-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h1 key={'h'+current} className="font-display font-800 leading-[0.88] text-white"
                style={{ fontSize: 'clamp(52px,8.5vw,108px)' }}>
                {slide.headline.map((word, wi) => (
                  <motion.span key={wi} className="block"
                    initial={{ opacity:0, y:60 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-30 }}
                    transition={{ duration:.55, delay: wi*.1, ease:[.22,1,.36,1] }}
                    style={{ color: wi === slide.accent ? '#1DB954' : 'white' }}>
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Sub */}
          <AnimatePresence mode="wait">
            <motion.p key={'s'+current} initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              transition={{ duration:.5, delay:.3 }}
              className="text-white/55 text-[16px] font-body leading-relaxed max-w-lg mb-10">
              {slide.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:.5, delay:.5 }}
            className="flex flex-wrap gap-4">
            <a href="#contact" className="flex items-center gap-2 bg-[#1DB954] text-black px-8 py-4 text-[12px] tracking-[1.5px] uppercase font-display font-700 rounded-sm hover:bg-[#23D25A] transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(29,185,84,0.4)]">
              Get Free Quote <ArrowRight size={14} />
            </a>
            <a href="tel:+254712770999" className="flex items-center gap-2 border border-white/20 text-white px-8 py-4 text-[12px] tracking-[1.5px] uppercase font-display font-700 rounded-sm hover:border-[#1DB954] hover:text-[#1DB954] transition-all hover:-translate-y-1 backdrop-blur-sm bg-white/03">
              <Phone size={14} /> Call Us
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.8 }}
            className="flex flex-wrap gap-6 mt-12">
            {['IRA Regulated','KRA Compliant','24/7 Support','100% Client Focus'].map(b => (
              <div key={b} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1DB954]" />
                <span className="text-white/40 text-[11px] tracking-[1.5px] uppercase font-body">{b}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Slide controls */}
        <div className="absolute bottom-8 right-6 flex flex-col items-end gap-3">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={'h-[3px] rounded-full transition-all duration-500 ' + (i === current ? 'w-8 bg-[#1DB954]' : 'w-2 bg-white/20 hover:bg-white/40')} />
            ))}
          </div>
          <div className="w-28 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div key={current} className="h-full bg-[#1DB954] rounded-full"
              initial={{ width:'0%' }} animate={{ width:'100%' }}
              transition={{ duration:6, ease:'linear' }} />
          </div>
          <span className="text-white/30 text-[11px] tracking-[2px] font-body">
            <span className="text-[#1DB954] font-600">{String(current+1).padStart(2,'0')}</span> / {String(slides.length).padStart(2,'0')}
          </span>
        </div>

        {/* Scroll indicator */}
        <motion.div animate={{ y:[0,8,0] }} transition={{ duration:2, repeat:Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/25">
          <span className="text-[9px] tracking-[3px] uppercase font-body">Scroll</span>
          <ChevronDown size={14} />
        </motion.div>
      </div>
    </section>
  );
}
