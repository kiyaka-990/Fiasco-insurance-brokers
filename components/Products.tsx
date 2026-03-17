'use client';
import { motion } from 'framer-motion';

// ── PRODUCTS ─────────────────────────────────────────────────────────────────
const productCategories = [
  { label:'Life & Health', items:['Individual Life','Group Life','Medical Insurance','Personal Accident','Last Expense','Education Plans','Income Protection','Critical Illness'] },
  { label:'Motor & Fleet', items:['Private Motor','Commercial Vehicles','PSV Insurance','Fleet Cover','Motor Cycle','Hire Purchase','Motor Trade','Windscreen Cover'] },
  { label:'Property', items:['Domestic Package','Commercial Property','Fire & Allied Perils','Burglary & Theft','Plate Glass','Rent Insurance','Electronic Equipment','Home Owners'] },
  { label:'Business & Corporate', items:['Business Package','Employers Liability','Public Liability','Professional Indemnity','Directors & Officers','Fidelity Guarantee','Group Medical','Workmen Compensation'] },
];

export function Products() {
  return (
    <section id="products" style={{ background:'#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> Full Product Range
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            All Insurance <span className="text-[#1DB954]">Products</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {productCategories.map((cat, i) => (
            <motion.div key={cat.label}
              initial={{ opacity:0,y:24 }} whileInView={{ opacity:1,y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.08 }}
              className="glass rounded-xl overflow-hidden hover:border-[#1DB954]/25 transition-all duration-300">
              <div className="bg-[#1DB954]/08 border-b border-[#1DB954]/15 px-5 py-4">
                <h3 className="text-[#1DB954] font-display font-600 text-[13px] tracking-wide">{cat.label}</h3>
              </div>
              <div className="p-5 space-y-2">
                {cat.items.map(item => (
                  <div key={item} className="flex items-center gap-2 text-white/45 font-body text-[12px] hover:text-white/70 transition-colors cursor-default">
                    <span className="w-1 h-1 rounded-full bg-[#1DB954]/60 shrink-0" />{item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const testimonials = [
  { quote:'Fiasco sorted our company group medical scheme within days. The team was professional, the rates were competitive, and when we had a claim they were right there advocating for us.', name:'David Omondi', role:'HR Manager, Nairobi SME', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { quote:'I had been paying too much for my motor insurance for years. Fiasco did a market survey and saved me 30% while actually improving my cover. I wish I had found them sooner.', name:'Amina Hassan', role:'Private Vehicle Owner, Nairobi', img:'https://images.unsplash.com/photo-1494790108755-2616b9e33aa5?w=200&q=80' },
  { quote:'Our building fire claim was settled smoothly because Fiasco handled every step. They\'re not just brokers — they are genuine advocates for their clients.', name:'Peter Kamau', role:'Property Investor, Nairobi', img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { quote:'The medical insurance cover Fiasco arranged for my family has given us incredible peace of mind. Excellent service from a team that truly cares.', name:'Grace Wanjiku', role:'Family Client, Nairobi', img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  function go(d: number) { setDir(d); setIdx(i => (i+d+testimonials.length)%testimonials.length); }
  const t = testimonials[idx];
  return (
    <section id="testimonials" style={{ background:'linear-gradient(135deg,#0A0A0A,#0D1A0D,#0A0A0A)' }}>
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> Client Testimonials <span className="w-8 h-[1px] bg-[#1DB954]" />
          </p>
          <h2 className="font-display font-700 text-white mb-12" style={{ fontSize:'clamp(28px,4vw,46px)' }}>
            What Our <span className="text-[#1DB954]">Clients Say</span>
          </h2>
        </motion.div>
        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={idx} custom={dir}
              initial={{ opacity:0,x:dir*60 }} animate={{ opacity:1,x:0 }} exit={{ opacity:0,x:dir*-60 }}
              transition={{ duration:.4 }}
              className="glass rounded-2xl p-10 text-left">
              <div className="text-[#1DB954]/30 font-serif text-[60px] leading-none mb-4">"</div>
              <p className="text-white/75 font-body text-[16px] leading-relaxed mb-8">{t.quote}</p>
              <div className="flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#1DB954]/30 shrink-0" />
                <div>
                  <div className="text-white font-display font-600 text-[14px]">{t.name}</div>
                  <div className="text-white/35 font-body text-[11px] tracking-wide mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={() => go(-1)} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-[#1DB954] hover:border-[#1DB954]/40 transition-all border border-white/10">
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_,i) => (
              <button key={i} onClick={() => { setDir(i>idx?1:-1); setIdx(i); }}
                className={'h-1.5 rounded-full transition-all '+(i===idx?'bg-[#1DB954] w-6':'bg-white/20 w-1.5')} />
            ))}
          </div>
          <button onClick={() => go(1)} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-[#1DB954] hover:border-[#1DB954]/40 transition-all border border-white/10">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ── TEAM ──────────────────────────────────────────────────────────────────────
const team = [
  { initials:'FD', gradient:'linear-gradient(135deg,#0F6B2F,#1DB954)', pattern:'◆', name:'Managing Director', role:'Fiasco Insurance Brokers Ltd', desc:'Leads the firm with deep expertise in insurance brokerage and risk management.' },
  { initials:'GM', gradient:'linear-gradient(135deg,#1A3A6B,#2d5a9e)', pattern:'▲', name:'General Manager', role:'Operations & Client Services', desc:'Oversees daily operations, client relationships, and service delivery.' },
  { initials:'SU', gradient:'linear-gradient(135deg,#3a1a1a,#6b2d2d)', pattern:'●', name:'Senior Underwriter', role:'Technical & Underwriting', desc:'Specialist in policy structuring, market surveys, and underwriter negotiations.' },
  { initials:'CA', gradient:'linear-gradient(135deg,#2a1a3a,#4a2d6b)', pattern:'■', name:'Claims Advocate', role:'Claims & Support', desc:'Dedicated claims management ensuring fast, fair settlement for all clients.' },
];

export function Team() {
  return (
    <section id="team" style={{ background:'#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> Our People
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            Expert <span className="text-[#1DB954]">Team</span>
          </h2>
          <p className="text-white/45 font-body text-[15px] max-w-xl leading-relaxed">
            Licensed, experienced professionals dedicated to finding the right insurance solution for you.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {team.map((m, i) => (
            <motion.div key={m.name}
              initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.1 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 hover:border-[#1DB954]/25 transition-all duration-400">
              <div className="h-52 relative flex items-center justify-center overflow-hidden" style={{ background:m.gradient }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage:'radial-gradient(rgba(255,255,255,0.4) 1px,transparent 1px)', backgroundSize:'20px 20px' }} />
                <div className="absolute text-[120px] font-bold opacity-10 text-white select-none leading-none">{m.pattern}</div>
                <div className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center font-display font-800 text-3xl text-white"
                  style={{ background:'rgba(255,255,255,0.12)', border:'2px solid rgba(255,255,255,0.25)' }}>
                  {m.initials}
                </div>
                <div className="absolute bottom-0 left-0 right-0" style={{ background:'linear-gradient(to top,rgba(10,10,10,0.9),transparent)' }} />
                <div className="absolute bottom-3 left-0 right-0 text-center">
                  <div className="text-[#1DB954] text-[9px] tracking-[2px] uppercase font-body font-600">{m.role}</div>
                </div>
              </div>
              <div className="p-5">
                <h4 className="text-white font-display font-600 text-[14px] mb-2">{m.name}</h4>
                <p className="text-white/40 font-body text-[12px] leading-relaxed">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
