import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone, Server, Wifi, Database } from 'lucide-react';
import { Translation } from '../types';

interface FooterProps {
  t: Translation['footer'];
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <>
    <footer className="bg-[#020205] border-t border-[#a73737]/30 pt-20 pb-24 relative z-10">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a73737] to-transparent opacity-50"></div>
      
      <div className="w-full max-w-[96%] mx-auto px-4">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
             <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                    <div className="absolute inset-0 border border-[#a73737] rotate-45"></div>
                    <img 
                      src="https://congtyluatacc.vn/wp-content/uploads/2024/11/logo-công-ty-luật-ACC-1.png" 
                      alt="ACC Tech Logo" 
                      className="h-6 w-auto relative z-10"
                    />
                </div>
                <span className="text-2xl font-black font-tech tracking-tighter text-white">ACC<span className="text-[#a73737]">TECH</span></span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-[#a73737] pl-4">
               {t.desc}
             </p>
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#a73737] hover:border-[#a73737] hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#a73737] hover:border-[#a73737] hover:text-white transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#a73737] hover:border-[#a73737] hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
             </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-white font-bold font-tech mb-6 text-lg tracking-wider">{t.quick_links_title}</h4>
            <ul className="space-y-4">
              {t.quick_links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-[#ffaaaa] transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#a73737] rounded-full group-hover:scale-150 transition-transform"></span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-white font-bold font-tech mb-6 text-lg tracking-wider">{t.legal_title}</h4>
            <ul className="space-y-4">
              {t.legal_links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-[#ffaaaa] transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#a73737] rounded-full group-hover:scale-150 transition-transform"></span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold font-tech mb-6 text-lg tracking-wider">{t.contact_title}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3 group">
                <MapPin className="text-[#a73737] shrink-0 group-hover:text-white transition-colors" size={18} />
                <span>{t.address}</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="text-[#a73737] shrink-0 group-hover:text-white transition-colors" size={18} />
                <span>+84 90 123 4567</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="text-[#a73737] shrink-0 group-hover:text-white transition-colors" size={18} />
                <span>contact@acctech.vn</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            {t.rights}
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
            <span>SECURE CONNECTION</span>
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          </div>
        </div>
      </div>
    </footer>
    
    {/* Bottom Status Ticker - Fixed at bottom */}
    <div className="fixed bottom-0 left-0 w-full h-8 bg-[#0a0a0f] border-t border-[#a73737]/30 z-50 flex items-center overflow-hidden">
        <div className="flex items-center gap-8 px-4 w-full animate-marquee whitespace-nowrap text-[10px] font-mono font-bold text-slate-500">
            <span className="flex items-center gap-2 text-[#a73737]"><Server size={10} /> SERVER STATUS: ONLINE</span>
            <span className="flex items-center gap-2"><Wifi size={10} /> REGION: ASIA-PACIFIC (VN)</span>
            <span className="flex items-center gap-2"><Database size={10} /> UPTIME: 99.998%</span>
            <span className="text-slate-600">|</span>
            <span>ETH: $3,402.10 (+2.4%)</span>
            <span>BTC: $95,200.50 (+1.2%)</span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-2 text-[#a73737]"><Server size={10} /> SERVER STATUS: ONLINE</span>
            <span className="flex items-center gap-2"><Wifi size={10} /> REGION: ASIA-PACIFIC (VN)</span>
            <span className="flex items-center gap-2"><Database size={10} /> UPTIME: 99.998%</span>
            <span className="text-slate-600">|</span>
            <span>ETH: $3,402.10 (+2.4%)</span>
            <span>BTC: $95,200.50 (+1.2%)</span>
        </div>
    </div>
    </>
  );
};

export default Footer;