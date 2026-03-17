'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Shield, LayoutGrid, Bot } from 'lucide-react';

interface Message { role:'bot'|'user'; text:string; time:string; }

const quickReplies = ['Insurance types','Get a quote','Contact details','About Fiasco','Make a claim'];

function getTime() {
  return new Date().toLocaleTimeString('en-KE',{hour:'2-digit',minute:'2-digit'});
}

function getReply(q: string): string {
  const lq = q.toLowerCase();

  if(/^(hi|hello|hey|good|hujambo|jambo)/.test(lq))
    return "Hello! 👋 Welcome to **Fiasco Insurance Brokers Limited**. I'm Fido, your insurance assistant.\n\nI can help with:\n• Insurance quotes & coverage\n• Claims guidance\n• Our services & products\n• Contact information\n\nHow can I help you today?";

  if(/life insurance|life cover/.test(lq))
    return "**Life Insurance Products** 🛡️\n\nWe offer:\n• Individual & Group Life Cover\n• Last Expense / Funeral Cover\n• Personal Accident & Disability\n• Critical Illness Cover\n• Income Protection\n• Education & Savings Plans\n\nLife insurance gives your family financial security when they need it most. Would you like a free quote?";

  if(/health|medical|nhif/.test(lq))
    return "**Health & Medical Insurance** 🏥\n\nOur health products include:\n• Individual Medical Insurance\n• Family Medical Cover\n• Group / Corporate Medical Schemes\n• Inpatient & Outpatient Benefits\n• Dental & Optical Add-ons\n• Evacuation Cover\n\nWe compare all major providers to find you the best rates. Call **+254 712 770 999** or get a quote online.";

  if(/motor|car|vehicle|vehicle insurance/.test(lq))
    return "**Motor Vehicle Insurance** 🚗\n\nWe cover:\n• Private Motor (Comprehensive & Third Party)\n• Commercial Vehicles\n• PSV / Matatu Insurance\n• Fleet Cover\n• Motor Cycle\n• Motor Trade\n\nMotor cover can be arranged **same-day**. Call us now on **+254 712 770 999** or send your vehicle details.";

  if(/property|home|fire|building|house/.test(lq))
    return "**Property & Asset Insurance** 🏠\n\nCovers include:\n• Domestic Package (Home + Contents)\n• Commercial Property\n• Fire & Allied Perils\n• Burglary & Theft\n• Landlords Cover\n• Electronic Equipment\n\nOne comprehensive domestic package can protect your home, contents, personal effects, and liability. Want a quote?";

  if(/business|company|corporate|liability|indemnity/.test(lq))
    return "**Business & Corporate Insurance** 💼\n\nWe arrange:\n• Business Package Policies\n• Employers & Public Liability\n• Professional Indemnity\n• Directors & Officers Liability\n• Fidelity Guarantee\n• Workmen's Compensation\n• Group Medical Schemes\n\nProtect your business with a tailored corporate programme. Call **+254 712 770 999**.";

  if(/marine|cargo|shipping|import|export/.test(lq))
    return "**Marine & Aviation Insurance** ⚓\n\nSpecialist covers:\n• Marine Cargo (Imports & Exports)\n• Marine Hull\n• Freight Liability\n• Open Cover Facilities\n• Aviation Hull & Liability\n\nIdeal for importers, exporters, freight forwarders, and logistics operators. Our team has deep expertise in marine risks.";

  if(/claim|claims|accident|damage|loss/.test(lq))
    return "**Making a Claim** 📋\n\nAt Fiasco, we manage your claim from start to finish:\n\n1. **Contact us immediately** — call +254 712 770 999\n2. **Document the loss** — photos, police reports, witness details\n3. **We file on your behalf** — all paperwork handled\n4. **We follow up** — regular updates until settlement\n5. **We advocate for you** — ensuring fair and fast payment\n\nYou are **never alone** in the claims process. That's our promise.";

  if(/quote|price|cost|premium|how much/.test(lq))
    return "**Get Your Free Quote** 💰\n\nOur quotation service is completely **free** — no obligation.\n\nTo get a quote:\n• 📞 Call: **+254 712 770 999**\n• ✉️ Email: **info@fiascoinsurancebrokers.co.ke**\n• 💻 Fill our online form on this page\n\nWe survey the entire market and provide a clear, comparative proposal within **24 hours**.";

  if(/contact|phone|call|email|address|office|where|location/.test(lq))
    return "**Contact Fiasco** 📍\n\n📞 **Mobile:** +254 712 770 999\n✉️ **Email:** info@fiascoinsurancebrokers.co.ke\n🌐 **Website:** www.fiascoinsurancebrokers.co.ke\n📍 **Office:** Likoni Road, Jokim Estate, Nairobi\n📬 **Post:** P.O. Box 6663 - 00100, G.P.O. Nairobi\n\n⏰ **Hours:** Mon–Fri 8AM–5PM · Sat 9AM–1PM";

  if(/about|company|who|fiasco|broker|history/.test(lq))
    return "**About Fiasco Insurance Brokers Limited** 🏢\n\nWe are a licensed Kenyan insurance brokerage firm regulated by the **Insurance Regulatory Authority (IRA)**.\n\nAs **independent brokers**, we work exclusively for YOU — not for any insurer — meaning our advice is always unbiased and in your best interest.\n\nOur motto: **\"Feel Better, Live Better\"**\n\nServices: Life, Health, Motor, Property, Business, Marine, Advisory";

  if(/ira|regulated|licensed|legal|registration/.test(lq))
    return "**Regulatory Status** ✅\n\nFiasco Insurance Brokers Limited is:\n• **IRA Licensed** — Insurance Regulatory Authority of Kenya\n• **KRA Registered** — Tax compliant\n• **AKI Member** — Association of Kenya Insurers\n• **IIK Qualified** — Staff hold professional qualifications\n\nYou can verify our licence on the IRA Kenya official website. Your protection is fully guaranteed.";

  if(/cost|broker fee|commission|free/.test(lq))
    return "**Our Fees** 💡\n\nOur brokerage services are **completely FREE** to you as the client.\n\nWe are remunerated through commission paid by the insurer — this does **not** affect your premium in any way.\n\nYou get:\n✅ Free market survey\n✅ Free comparative quotes\n✅ Free policy review\n✅ Free claims advocacy\n\nNo hidden costs. Ever.";

  if(/renewal|renew|expire/.test(lq))
    return "**Policy Renewals** 🔄\n\nWe actively manage all your renewal dates and will:\n• Send you reminders **30 days before expiry**\n• Resurvey the market for better rates\n• Provide a comparative renewal proposal\n• Handle all paperwork and placement\n\nNever let your cover lapse — call us on **+254 712 770 999** and we'll take care of everything.";

  if(/group|corporate|company scheme|staff/.test(lq))
    return "**Group & Corporate Schemes** 🏢\n\nWe specialise in arranging:\n• **Group Medical Schemes** for employees\n• **Group Life Cover**\n• **Group Personal Accident**\n• **Workmen's Compensation**\n\nGroup schemes are often significantly cheaper per head than individual covers. Perfect for SMEs and large corporates alike. Call us for a group quote!";

  return "Thank you for your message! For the most accurate and detailed help, please reach out to our team directly:\n\n📞 **+254 712 770 999**\n✉️ **info@fiascoinsurancebrokers.co.ke**\n\nOr scroll up to fill our **free quote form** and we'll respond within 24 hours. 🛡️";
}

function renderText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <span key={i}>
        {parts.map((part, j) =>
          j%2===1
            ? <strong key={j} style={{ color:'#ffffff', fontWeight:600 }}>{part}</strong>
            : part
        )}
        {i < lines.length-1 && <br />}
      </span>
    );
  });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setTimeout(() => {
        setMessages([{
          role:'bot',
          text:"👋 Hello! I'm **Fido**, the Fiasco Insurance assistant.\n\nI can help you with insurance quotes, product information, claims guidance, and more. How can I help you today?",
          time:getTime(),
        }]);
      }, 400);
    }
  }, [open]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages, typing]);

  function returnToMenu() {
    setShowQuick(true);
    setMessages(prev => [...prev, { role:'bot', text:'Back to the main menu! 👋 What else can I help you with?', time:getTime() }]);
  }

  function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setInput(''); setShowQuick(false);
    setMessages(prev => [...prev, { role:'user', text:msg, time:getTime() }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { role:'bot', text:getReply(msg), time:getTime() }]);
    }, 800 + Math.random()*400);
  }

  return (
    <>
      {/* Trigger button */}
      <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-7 right-7 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(29,185,84,0.5)] transition-all"
        style={{ background:'#1DB954' }}>
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x" initial={{ rotate:-90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:90,opacity:0 }}><X size={22} className="text-black" /></motion.span>
            : <motion.span key="b" initial={{ rotate:90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:-90,opacity:0 }}><Bot size={22} className="text-black" /></motion.span>
          }
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && <span className="absolute inset-0 rounded-full bg-[#1DB954]/40 animate-ping" />}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, scale:.85, y:20 }}
            animate={{ opacity:1, scale:1, y:0 }}
            exit={{ opacity:0, scale:.85, y:20 }}
            transition={{ type:'spring', stiffness:300, damping:28 }}
            className="fixed bottom-24 right-7 z-50 w-[380px] flex flex-col rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
            style={{ maxHeight:560, background:'#0F0F0F', border:'1px solid rgba(29,185,84,0.2)' }}>

            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 shrink-0"
              style={{ background:'linear-gradient(135deg,#0F6B2F,#0A0A0A)', borderBottom:'1px solid rgba(29,185,84,0.15)' }}>
              <div className="w-10 h-10 rounded-full bg-[#1DB954] flex items-center justify-center shrink-0">
                <Shield size={18} className="text-black fill-black" />
              </div>
              <div>
                <div className="text-white font-display font-600 text-[15px]">Fido — Fiasco AI</div>
                <div className="flex items-center gap-1.5 text-[10px] text-white/40 font-body">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse-dot" /> Online · Insurance Expert
                </div>
              </div>
              <button onClick={returnToMenu} title="Main Menu"
                className="ml-auto mr-2 flex items-center gap-1.5 text-[10px] text-white/35 hover:text-[#1DB954] transition-colors border border-white/08 hover:border-[#1DB954]/30 px-2.5 py-1.5 rounded-lg font-body">
                <LayoutGrid size={12} /> Menu
              </button>
              <button onClick={() => setOpen(false)} className="text-white/35 hover:text-white transition-colors"><X size={17} /></button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ maxHeight:310, minHeight:200 }}>
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role==='user'?'items-end':'items-start'}`}>
                  <div className="max-w-[85%] px-4 py-2.5 rounded-2xl text-[12.5px] leading-relaxed font-body"
                    style={m.role==='user'
                      ? { background:'#1DB954', color:'#000', borderBottomRightRadius:4 }
                      : { background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.07)', color:'rgba(255,255,255,0.82)', borderBottomLeftRadius:4 }}>
                    {renderText(m.text)}
                  </div>
                  <div className="text-[9px] mt-1 px-1 font-body" style={{ color:'rgba(255,255,255,0.22)' }}>{m.time}</div>
                </div>
              ))}
              {typing && (
                <div className="flex items-start">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1"
                    style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.07)' }}>
                    <span className="w-2 h-2 rounded-full bg-white/35 inline-block animate-t1" />
                    <span className="w-2 h-2 rounded-full bg-white/35 inline-block animate-t2" />
                    <span className="w-2 h-2 rounded-full bg-white/35 inline-block animate-t3" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <AnimatePresence>
              {showQuick && (
                <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:8 }}
                  className="flex flex-wrap gap-2 px-4 pb-3 shrink-0">
                  {quickReplies.map(q => (
                    <button key={q} onClick={() => send(q)}
                      className="text-[10px] px-3 py-1.5 rounded-full border transition-all font-body"
                      style={{ color:'#1DB954', borderColor:'rgba(29,185,84,0.35)', background:'rgba(29,185,84,0.06)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background='#1DB954'; (e.currentTarget as HTMLButtonElement).style.color='#000'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background='rgba(29,185,84,0.06)'; (e.currentTarget as HTMLButtonElement).style.color='#1DB954'; }}>
                      {q}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="flex gap-2 px-4 py-3 shrink-0" style={{ borderTop:'1px solid rgba(255,255,255,0.06)' }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key==='Enter' && send()}
                placeholder="Ask about insurance..."
                className="flex-1 rounded-full px-4 py-2.5 text-[12.5px] outline-none transition-colors font-body"
                style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.1)', color:'#fff', caretColor:'#1DB954' }}
                onFocus={e => { e.currentTarget.style.borderColor='rgba(29,185,84,0.5)'; }}
                onBlur={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.1)'; }} />
              <button onClick={() => send()}
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all hover:opacity-80"
                style={{ background:'#1DB954' }}>
                <Send size={13} className="text-black" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
