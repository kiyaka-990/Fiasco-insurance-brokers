'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe, Send, CheckCircle } from 'lucide-react';

const contactItems = [
  { icon: <MapPin size={18}/>, label:'Physical Address', value:'Likoni Road, Jokim Estate, Nairobi, Kenya' },
  { icon: <Mail size={18}/>, label:'Email', value:'info@fiascoinsurancebrokers.co.ke' },
  { icon: <Phone size={18}/>, label:'Mobile', value:'+254 712 770 999' },
  { icon: <Globe size={18}/>, label:'Website', value:'www.fiascoinsurancebrokers.co.ke' },
  { icon: <MapPin size={18}/>, label:'Postal Address', value:'P.O. Box 6663 - 00100, G.P.O. Nairobi' },
  { icon: <Clock size={18}/>, label:'Office Hours', value:'Mon–Fri: 8:00 AM – 5:00 PM\nSat: 9:00 AM – 1:00 PM' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', phone:'', type:'', message:'' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" style={{ background:'linear-gradient(135deg,#0A0A0A,#0D1A0D,#0A0A0A)' }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-16">
          <p className="text-[#1DB954] text-[10px] tracking-[3px] uppercase font-body font-600 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#1DB954]" /> Get In Touch <span className="w-8 h-[1px] bg-[#1DB954]" />
          </p>
          <h2 className="font-display font-700 text-white mb-4" style={{ fontSize:'clamp(32px,4.5vw,52px)' }}>
            Request a <span className="text-[#1DB954]">Free Quote</span>
          </h2>
          <p className="text-white/40 font-body text-[15px] max-w-xl mx-auto leading-relaxed">
            Tell us about your insurance needs and we will get back to you with a tailored solution within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          {/* Contact info */}
          <motion.div initial={{ opacity:0,x:-20 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }}
            className="flex flex-col gap-4">
            {contactItems.map(item => (
              <div key={item.label} className="glass rounded-xl p-5 flex gap-4 items-start hover:border-[#1DB954]/25 transition-all hover:translate-x-1 duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954] shrink-0">{item.icon}</div>
                <div>
                  <div className="text-[#1DB954] text-[9px] tracking-[2px] uppercase font-body font-600 mb-0.5">{item.label}</div>
                  <div className="text-white/70 font-body text-[13.5px] whitespace-pre-line">{item.value}</div>
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="rounded-xl overflow-hidden mt-2" style={{ height:200, border:'1px solid rgba(29,185,84,0.15)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.95!2d36.8219!3d-1.3200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11a9e7dcb3fd%3A0x1234abcd!2sLikoni%20Road%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
                width="100%" height="100%" style={{ border:0, filter:'invert(90%) hue-rotate(150deg)' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity:0,x:20 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }}
            className="glass rounded-2xl p-10">
            <h3 className="text-white font-display font-600 text-[20px] mb-8">Get Your Free Quote</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#1DB954]/15 flex items-center justify-center">
                  <CheckCircle size={32} className="text-[#1DB954]" />
                </div>
                <div className="text-white font-display font-600 text-[18px]">Message Sent!</div>
                <div className="text-white/45 font-body text-[14px]">Our team will respond within 24 hours.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {[{name:'name',label:'Full Name',ph:'John Doe'},{name:'email',label:'Email',ph:'john@company.com'}].map(f => (
                    <div key={f.name}>
                      <label className="block text-[9px] tracking-[2px] uppercase text-white/35 font-body mb-2">{f.label}</label>
                      <input name={f.name} value={(form as any)[f.name]} onChange={handleChange} placeholder={f.ph} required
                        className="w-full bg-white/04 border border-white/08 rounded-lg px-4 py-3 text-white font-body text-[13.5px] placeholder-white/20 outline-none focus:border-[#1DB954]/50 transition-colors" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-[9px] tracking-[2px] uppercase text-white/35 font-body mb-2">Phone Number</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+254 7XX XXX XXX"
                    className="w-full bg-white/04 border border-white/08 rounded-lg px-4 py-3 text-white font-body text-[13.5px] placeholder-white/20 outline-none focus:border-[#1DB954]/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-[9px] tracking-[2px] uppercase text-white/35 font-body mb-2">Insurance Type</label>
                  <select name="type" value={form.type} onChange={handleChange}
                    className="w-full bg-[#111] border border-white/08 rounded-lg px-4 py-3 text-white font-body text-[13.5px] outline-none focus:border-[#1DB954]/50 transition-colors appearance-none">
                    <option value="">Select cover type...</option>
                    <option>Life Insurance</option>
                    <option>Health / Medical Insurance</option>
                    <option>Motor Vehicle Insurance</option>
                    <option>Property Insurance</option>
                    <option>Business Insurance</option>
                    <option>Marine Insurance</option>
                    <option>Group Medical Scheme</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] tracking-[2px] uppercase text-white/35 font-body mb-2">Message / Details</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="Tell us about your insurance needs, assets to cover, or any questions..."
                    className="w-full bg-white/04 border border-white/08 rounded-lg px-4 py-3 text-white font-body text-[13.5px] placeholder-white/20 outline-none focus:border-[#1DB954]/50 transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full bg-[#1DB954] text-black py-4 rounded-lg font-display font-700 text-[12px] tracking-[2px] uppercase flex items-center justify-center gap-2 hover:bg-[#23D25A] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(29,185,84,0.3)]">
                  <Send size={14} /> Send Message
                </button>
                <p className="text-white/25 font-body text-[11px] text-center">Free consultation · No obligation · Response within 24 hours</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
