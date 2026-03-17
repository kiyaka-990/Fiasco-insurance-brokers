'use client';
import { motion } from 'framer-motion';
import { Shield, Target, Eye } from 'lucide-react';

export default function About() {
  return (
    <section id="about" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
            <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#1DB954]" /> About Us
            </p>
            <h2 className="font-display font-700 text-white mb-6 leading-[1.05]"
              style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
              Your Trusted<br /><span className="text-[#1DB954]">Insurance Partner</span><br />in Kenya
            </h2>
            <p className="text-white/55 font-body text-[15px] leading-relaxed mb-6">
              Fiasco Insurance Brokers Limited is a duly licensed and registered insurance brokerage firm operating in Kenya. We act as independent intermediaries between our clients and insurance underwriters — ensuring every policy placed is tailored to the unique needs and risk profile of each individual or organisation.
            </p>
            <p className="text-white/45 font-body text-[15px] leading-relaxed mb-8">
              Guided by our motto <span className="text-[#1DB954] font-600">"Feel Better, Live Better"</span>, we believe the right insurance coverage is not just a financial product — it is peace of mind, security for your family, and protection for everything you have built.
            </p>
            <div className="flex flex-wrap gap-3">
              {['IRA Licensed Broker','KRA Registered','AKI Member','IIK Qualified Staff'].map(b => (
                <span key={b} className="glass-green text-[#1DB954] text-[10px] tracking-[1.5px] uppercase font-body font-600 px-3 py-1.5 rounded-full">{b}</span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
            className="flex flex-col gap-5">
            {[
              { icon: <Eye size={20} />, title: 'Our Vision', text: 'To be the most trusted and client-centred insurance brokerage firm in Kenya, known for integrity, innovation, and excellence in risk management.' },
              { icon: <Target size={20} />, title: 'Our Mission', text: 'To deliver comprehensive, affordable, and accessible insurance solutions through professional guidance, strong underwriter partnerships, and an unwavering commitment to our clients\' wellbeing.' },
              { icon: <Shield size={20} />, title: 'Our Promise', text: 'We work exclusively for YOU — not for any insurer. Our independent advice ensures you always receive the best coverage at the best price, with full claims advocacy when it matters most.' },
            ].map((item, i) => (
              <motion.div key={item.title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*.1 }}
                className="glass rounded-xl p-6 flex gap-5 hover:border-[#1DB954]/30 hover:translate-x-1 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954] shrink-0">{item.icon}</div>
                <div>
                  <h4 className="text-white font-display font-600 text-[15px] mb-2">{item.title}</h4>
                  <p className="text-white/45 font-body text-[13px] leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
