import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { Translation } from '../types';

interface NewsletterProps {
  t: Translation['newsletter'];
}

const Newsletter: React.FC<NewsletterProps> = ({ t }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus('success');
      setTimeout(() => {
          setStatus('idle');
          setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-12 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7a2828] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900 rounded-full mix-blend-screen filter blur-[120px] opacity-10"></div>
      
      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto glass-panel p-10 md:p-16 rounded-[3rem] text-center border border-[#7a2828]/30 shadow-[0_0_80px_rgba(122,40,40,0.15)] relative overflow-hidden">
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
              {t.title}
            </h2>
            <p className="text-slate-300 mb-10 max-w-xl mx-auto text-lg">
              {t.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder={t.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-black/40 border border-white/10 rounded-full px-8 py-5 text-white placeholder-slate-500 focus:outline-none focus:border-[#a73737] focus:ring-2 focus:ring-[#a73737]/50 transition-all backdrop-blur-sm"
                required
              />
              <button 
                type="submit"
                className={`brand-gradient-bg px-10 py-5 rounded-full font-bold text-white shadow-xl hover:shadow-[#a73737]/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 ${status === 'success' ? 'bg-green-600 bg-none' : ''}`}
              >
                {status === 'success' ? t.success : t.button}
                {status === 'idle' && <Send size={18} />}
              </button>
            </form>
            
            <p className="text-slate-500 text-sm mt-6 font-medium">
              {t.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;