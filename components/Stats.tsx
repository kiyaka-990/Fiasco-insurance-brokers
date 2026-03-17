'use client';
import { motion } from 'framer-motion';

const stats = [
  { num: '6+', label: 'Insurance Categories', desc: 'Life, Motor, Property, Business, Marine, Advisory' },
  { num: 'IRA', label: 'Licensed & Regulated', desc: 'Insurance Regulatory Authority of Kenya' },
  { num: '100%', label: 'Client Focus', desc: 'Independent advice — always for you, never the insurer' },
  { num: '24/7', label: 'Support Available', desc: 'We are here when you need us most — including at claim time' },
];

export default function Stats() {
  return (
    <section className="border-b border-white/05" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/05">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.08 }}
              className="bg-[#0D0D0D] p-8 group hover:bg-[#111] transition-colors">
              <div className="font-display font-800 text-[#1DB954] leading-none mb-2 shimmer-text"
                style={{ fontSize:'clamp(32px,4vw,44px)' }}>{s.num}</div>
              <div className="text-white font-display font-600 text-[14px] tracking-wide mb-2">{s.label}</div>
              <div className="text-white/35 text-[12px] font-body leading-relaxed">{s.desc}</div>
              <div className="w-8 h-[2px] bg-[#1DB954] mt-4 group-hover:w-16 transition-all duration-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
