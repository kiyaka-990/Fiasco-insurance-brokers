'use client';
import { motion } from 'framer-motion';
import { Heart, Car, Home, Briefcase, Anchor, BookOpen } from 'lucide-react';

const services = [
  {
    icon: <Heart size={26} />,
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80',
    title: 'Life & Health Insurance',
    desc: 'Comprehensive coverage for you and your family — medical, life, personal accident, last expense, and education savings plans.',
    items: ['Individual & Group Life','Medical / Health Cover','Personal Accident & Disability','Last Expense Cover','Education Plans'],
  },
  {
    icon: <Car size={26} />,
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=700&q=80',
    title: 'Motor Vehicle Insurance',
    desc: 'Private, commercial, and fleet motor insurance with competitive premiums and fast, transparent claims processing.',
    items: ['Private Motor Cover','Commercial Vehicles','Fleet Insurance','PSV Cover','Motor Trade'],
  },
  {
    icon: <Home size={26} />,
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=700&q=80',
    title: 'Property & Assets',
    desc: 'Protect your home and commercial property against fire, theft, and all allied perils with comprehensive asset cover.',
    items: ['Domestic Package','Commercial Property','Fire & Allied Perils','Burglary & Theft','Engineering Cover'],
  },
  {
    icon: <Briefcase size={26} />,
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80',
    title: 'Business & Corporate',
    desc: 'End-to-end business protection solutions for SMEs and corporates — from liability to directors cover and group schemes.',
    items: ['Business Package','Employers Liability','Professional Indemnity','Directors & Officers','Group Medical'],
  },
  {
    icon: <Anchor size={26} />,
    img: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=700&q=80',
    title: 'Marine & Aviation',
    desc: 'Specialist marine cargo and hull insurance for importers, exporters, freight forwarders, and logistics operators.',
    items: ['Marine Cargo','Marine Hull','Freight Liability','Import & Export Cover','Aviation Hull'],
  },
  {
    icon: <BookOpen size={26} />,
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80',
    title: 'Advisory & Claims',
    desc: 'Expert risk consultancy, policy review, claims advocacy, and insurance training to help you make informed decisions.',
    items: ['Risk Assessment','Claims Management','Policy Benchmarking','Insurance Training','Procurement Support'],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> What We Cover
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            Our Insurance <span className="text-[#1DB954]">Services</span>
          </h2>
          <p className="text-white/45 font-body text-[15px] max-w-xl leading-relaxed">
            Six comprehensive insurance categories backed by strong underwriter relationships and expert brokerage advice.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {services.map((s, i) => (
            <motion.div key={s.title}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.07 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 hover:border-[#1DB954]/25 transition-all duration-400 cursor-default">
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img src={s.img} alt={s.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0D0D0D]" />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#1DB954] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="absolute bottom-4 left-5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1DB954]/15 border border-[#1DB954]/30 flex items-center justify-center text-[#1DB954]">{s.icon}</div>
                  <h3 className="text-white font-display font-600 text-[14px]">{s.title}</h3>
                </div>
              </div>
              {/* Body */}
              <div className="p-5">
                <p className="text-white/45 font-body text-[13px] leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-white/40 font-body text-[12px]">
                      <span className="w-1 h-1 rounded-full bg-[#1DB954] shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
