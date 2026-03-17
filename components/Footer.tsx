import { Shield, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const services = ['Life & Health Insurance','Motor Vehicle Cover','Property Insurance','Business Insurance','Marine & Aviation','Claims Advisory'];
const links = ['About Us','Our Services','Why Choose Us','Our Process','Client Testimonials','Contact Us'];
const legal = ['Privacy Policy','Terms of Service','Cookie Policy','Complaints Procedure'];

export default function Footer() {
  return (
    <footer style={{ background:'#060606', borderTop:'1px solid rgba(29,185,84,0.1)' }}>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-0">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-[#1DB954] rounded-sm" />
                <Shield size={18} className="relative z-10 text-black fill-black" />
              </div>
              <div>
                <div className="font-display font-800 text-xl text-white tracking-[3px] leading-none">FIASCO</div>
                <div className="text-[8px] tracking-[2px] uppercase text-[#1DB954] font-body leading-none mt-0.5">Insurance Brokers Ltd</div>
              </div>
            </div>
            <p className="text-white/35 font-body text-[13px] leading-relaxed mb-5">
              Licensed insurance brokers in Kenya. IRA regulated. Your trusted partner for life, health, motor, property, and business insurance.
            </p>
            <p className="text-[#1DB954] font-body text-[12px] font-600 italic mb-5">"Feel Better, Live Better"</p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg border border-white/08 flex items-center justify-center text-white/35 hover:border-[#1DB954]/40 hover:text-[#1DB954] transition-all text-[13px]">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-[9px] tracking-[3px] uppercase text-[#1DB954] font-body font-600 mb-5">Insurance Services</h5>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}><a href="#services" className="text-white/35 hover:text-white font-body text-[13px] transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className="text-[9px] tracking-[3px] uppercase text-[#1DB954] font-body font-600 mb-5">Company</h5>
            <ul className="space-y-3">
              {links.map(l => (
                <li key={l}><a href="#" className="text-white/35 hover:text-white font-body text-[13px] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-[9px] tracking-[3px] uppercase text-[#1DB954] font-body font-600 mb-5">Contact</h5>
            <div className="space-y-3">
              {[
                { icon:<MapPin size={13}/>, text:'Likoni Road, Jokim Estate, Nairobi' },
                { icon:<Phone size={13}/>, text:'+254 712 770 999' },
                { icon:<Mail size={13}/>, text:'info@fiascoinsurancebrokers.co.ke' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-white/35 font-body text-[13px]">
                  <span className="text-[#1DB954] mt-0.5 shrink-0">{item.icon}</span>
                  {item.text}
                </div>
              ))}
              <a href="#contact" className="inline-block mt-3 bg-[#1DB954] text-black px-4 py-2.5 rounded text-[11px] font-display font-700 tracking-[1.5px] uppercase hover:bg-[#23D25A] transition-all">
                Get Free Quote
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/05 py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/20 font-body text-[11px]">
            © {new Date().getFullYear()} Fiasco Insurance Brokers Limited · IRA Licensed · All rights reserved
          </p>
          <div className="flex gap-5">
            {legal.map(l => (
              <a key={l} href="#" className="text-white/20 hover:text-white/40 font-body text-[11px] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
