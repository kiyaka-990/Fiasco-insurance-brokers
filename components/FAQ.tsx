'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'What is an insurance broker and how do you differ from an agent?', a: 'An insurance broker works independently on behalf of the client, not for any specific insurer. We search the entire market to find the best coverage and price for your needs. An agent typically represents one insurer and can only sell that company\'s products. At Fiasco, we are 100% on your side.' },
  { q: 'Is Fiasco Insurance Brokers regulated?', a: 'Yes. Fiasco Insurance Brokers Limited is fully licensed by the Insurance Regulatory Authority (IRA) of Kenya and compliant with all statutory requirements under the Insurance Act. We are also KRA registered and compliant.' },
  { q: 'How do I get a quote?', a: 'Simply call us on +254 712 770 999, email info@fiascoinsurancebrokers.co.ke, or fill in our online contact form. We will conduct a free consultation, assess your needs, survey the market, and provide a clear comparative quote — at no cost to you.' },
  { q: 'How much does it cost to use your brokerage services?', a: 'Nothing. Our services are completely free to you as the client. We are remunerated through commission paid by the insurer — this does not affect your premium, and our obligation remains entirely to you.' },
  { q: 'What happens when I need to make a claim?', a: 'This is where we deliver the most value. We manage your claim from start to finish — completing paperwork, liaising with the insurer, following up on progress, and advocating for a fair and fast settlement. You are never alone in the claims process.' },
  { q: 'Can you help me review my existing insurance policies?', a: 'Absolutely. We offer free policy benchmarking and review services. We will analyse your current covers, identify gaps or over-insurance, and recommend improvements — potentially saving you money while improving your protection.' },
  { q: 'Do you serve individuals or only businesses?', a: 'Both. We serve individuals, families, SMEs, large corporates, NGOs, and government institutions. Whether you need a single motor policy or a comprehensive corporate insurance programme, we have the expertise to help.' },
  { q: 'How quickly can a policy be arranged?', a: 'For standard products like motor insurance, cover can be arranged same-day. For more complex corporate or specialty covers, we typically deliver within 2-5 working days after receiving all required information.' },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" style={{ background: '#0D0D0D' }}>
      <div className="max-w-4xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          className="text-center mb-14">
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> FAQ <span className="w-8 h-[1px] bg-[#1DB954]" />
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(28px,4vw,46px)' }}>
            Frequently Asked <span className="text-[#1DB954]">Questions</span>
          </h2>
          <p className="text-white/40 font-body text-[15px] leading-relaxed">
            Everything you need to know about working with Fiasco Insurance Brokers.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i}
              initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.05 }}
              className={'glass rounded-xl overflow-hidden transition-all duration-300 ' + (openIdx===i ? 'border-[#1DB954]/30' : 'hover:border-white/15')}>
              <button
                onClick={() => setOpenIdx(openIdx===i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left">
                <span className={'font-display font-600 text-[14px] transition-colors ' + (openIdx===i ? 'text-[#1DB954]' : 'text-white/80')}>
                  {faq.q}
                </span>
                <span className={'ml-4 shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ' + (openIdx===i ? 'bg-[#1DB954] text-black' : 'bg-white/05 text-white/40')}>
                  {openIdx===i ? <Minus size={14}/> : <Plus size={14}/>}
                </span>
              </button>
              <AnimatePresence>
                {openIdx===i && (
                  <motion.div initial={{ height:0,opacity:0 }} animate={{ height:'auto',opacity:1 }} exit={{ height:0,opacity:0 }}
                    transition={{ duration:.3 }}>
                    <div className="px-6 pb-5 border-t border-white/05">
                      <p className="text-white/50 font-body text-[13.5px] leading-relaxed pt-4">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
