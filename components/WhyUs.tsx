'use client';
import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, Clock, MessageSquare, DollarSign, ShieldCheck, Smartphone } from 'lucide-react';

const reasons = [
  { icon: <ShieldCheck size={22}/>, num:'01', title:'Licensed & Regulated', desc:'Fully licenced by the Insurance Regulatory Authority (IRA) of Kenya and compliant with all statutory requirements.' },
  { icon: <Users size={22}/>, num:'02', title:'Independent Advice', desc:'As independent brokers we work exclusively for YOU — not for any single insurer — ensuring unbiased, objective recommendations.' },
  { icon: <TrendingUp size={22}/>, num:'03', title:'Full Market Access', desc:'Relationships with all major Kenyan underwriters gives you access to the widest range of products and best pricing.' },
  { icon: <MessageSquare size={22}/>, num:'04', title:'Claims Advocacy', desc:'We actively manage and advocate for your claims from inception to settlement — you are never alone when it matters most.' },
  { icon: <Award size={22}/>, num:'05', title:'Tailored Solutions', desc:'Every policy is structured around your specific risk profile and financial capacity. No one-size-fits-all.' },
  { icon: <DollarSign size={22}/>, num:'06', title:'Competitive Premiums', desc:'Our negotiating power consistently delivers best-value premiums without sacrificing coverage quality.' },
  { icon: <Clock size={22}/>, num:'07', title:'Expert Team', desc:'Our brokers hold professional IIK qualifications and participate in continuous industry training.' },
  { icon: <Smartphone size={22}/>, num:'08', title:'Digital Convenience', desc:'Access policy documents, premium reminders, and support through our modern digital channels.' },
];

export default function WhyUs() {
  return (
    <section id="why" style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1A0D 50%, #0A0A0A 100%)' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> Why Fiasco?
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            8 Reasons to Choose <span className="text-[#1DB954]">Fiasco</span>
          </h2>
          <p className="text-white/45 font-body text-[15px] max-w-xl leading-relaxed">
            Thousands of Kenyans trust Fiasco Insurance Brokers for expert, independent advice and unmatched client service.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {reasons.map((r, i) => (
            <motion.div key={r.title}
              initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.06 }}
              className="glass rounded-xl p-6 hover:border-[#1DB954]/30 hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">{r.icon}</div>
                <span className="font-display font-800 text-[#1DB954]/20 text-[28px] leading-none group-hover:text-[#1DB954]/40 transition-colors">{r.num}</span>
              </div>
              <h4 className="text-white font-display font-600 text-[14px] mb-2">{r.title}</h4>
              <p className="text-white/40 font-body text-[12px] leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
