'use client';
import { motion } from 'framer-motion';

const steps = [
  { num:'01', title:'Consultation', desc:'We begin with a thorough consultation to understand your personal or business risk landscape and insurance objectives.' },
  { num:'02', title:'Risk Analysis', desc:'Our team conducts a detailed risk assessment to identify exposures, gaps in current coverage, and priority protection areas.' },
  { num:'03', title:'Market Survey', desc:'We approach multiple underwriters on your behalf, comparing terms, premiums, exclusions, and claims reputations.' },
  { num:'04', title:'Recommendation', desc:'We present a clear, comparative proposal with recommended cover options and transparent cost breakdowns.' },
  { num:'05', title:'Policy Placement', desc:'Once approved, we arrange policy placement, handle all documentation, and ensure you receive your certificate promptly.' },
  { num:'06', title:'Ongoing Support', desc:'We monitor your policies, send renewal reminders, assist with endorsements, and provide full claims advocacy.' },
];

export default function Process() {
  return (
    <section id="process" style={{ background:'#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> How We Work
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            Our <span className="text-[#1DB954]">6-Step</span> Process
          </h2>
          <p className="text-white/45 font-body text-[15px] max-w-xl leading-relaxed">
            From your first enquiry to ongoing policy management — exceptional service at every step.
          </p>
        </motion.div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1DB954]/30 to-transparent" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.num}
                initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }}
                viewport={{ once:true }} transition={{ delay:i*.1 }}
                className="flex flex-col items-center text-center group">
                <div className="relative mb-5">
                  <div className="w-20 h-20 rounded-full glass border-[#1DB954]/20 flex items-center justify-center group-hover:border-[#1DB954]/60 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(29,185,84,0.2)]">
                    <span className="font-display font-800 text-[#1DB954] text-[22px]">{s.num}</span>
                  </div>
                </div>
                <h4 className="text-white font-display font-600 text-[14px] mb-2">{s.title}</h4>
                <p className="text-white/35 font-body text-[12px] leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
