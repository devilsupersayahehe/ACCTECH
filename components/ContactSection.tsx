import React from 'react';
import { Translation } from '../types';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactSectionProps {
  t: Translation['contact'];
}

const ContactSection: React.FC<ContactSectionProps> = ({ t }) => {
  return (
    <section id="contact" className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
      
      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Info Side */}
            <div>
                <h2 className="text-5xl font-black text-white font-tech mb-6 tracking-tight">{t.title}</h2>
                <p className="text-slate-400 mb-10 text-lg border-l-2 border-[#a73737] pl-6">
                    {t.subtitle}
                </p>

                <div className="space-y-6">
                    <div className="glass-panel p-6 flex items-start gap-4 hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold font-tech text-sm tracking-widest mb-1">HQ LOCATION</h4>
                            <p className="text-slate-400 text-sm">Tầng 18, ACC Tower, Quận 1, TP.HCM</p>
                        </div>
                    </div>
                    
                    <div className="glass-panel p-6 flex items-start gap-4 hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                            <Mail size={20} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold font-tech text-sm tracking-widest mb-1">ENCRYPTED MAIL</h4>
                            <p className="text-slate-400 text-sm">contact@acctech.vn</p>
                        </div>
                    </div>

                     <div className="glass-panel p-6 flex items-start gap-4 hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                            <Phone size={20} />
                        </div>
                        <div>
                            <h4 className="text-white font-bold font-tech text-sm tracking-widest mb-1">HOTLINE</h4>
                            <p className="text-slate-400 text-sm">090 123 4567</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="relative">
                {/* Decorative border corners */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#a73737]"></div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#a73737]"></div>

                <form className="glass-panel p-10 space-y-6 backdrop-blur-md">
                    <div>
                        <label className="block text-[#a73737] text-xs font-bold font-tech tracking-widest mb-2">{t.name}</label>
                        <input type="text" className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-[#a73737] focus:outline-none transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-[#a73737] text-xs font-bold font-tech tracking-widest mb-2">{t.email}</label>
                        <input type="email" className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-[#a73737] focus:outline-none transition-colors" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-[#a73737] text-xs font-bold font-tech tracking-widest mb-2">{t.message}</label>
                        <textarea rows={4} className="w-full bg-black/50 border border-white/10 p-4 text-white focus:border-[#a73737] focus:outline-none transition-colors" placeholder="..."></textarea>
                    </div>
                    
                    <button className="w-full bg-[#a73737] text-white font-bold font-tech py-4 tracking-widest hover:bg-[#c93030] transition-colors flex items-center justify-center gap-2 cursor-pointer">
                        {t.submit} <Send size={16} />
                    </button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;