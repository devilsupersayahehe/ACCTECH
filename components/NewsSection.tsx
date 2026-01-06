import React from 'react';
import { Calendar, ArrowRight, Zap } from 'lucide-react';
import { Translation } from '../types';

interface NewsSectionProps {
  t: Translation['news'];
}

const NewsSection: React.FC<NewsSectionProps> = ({ t }) => {
  return (
    <section id="news" className="py-12 relative bg-[#050505]">
      {/* Ticker Tape */}
      <div className="absolute top-0 left-0 w-full bg-[#a73737]/10 border-y border-[#a73737]/30 h-10 flex items-center overflow-hidden z-20">
         <div className="bg-[#a73737] h-full px-4 flex items-center justify-center z-10">
             <span className="font-bold text-white text-xs uppercase tracking-widest font-tech whitespace-nowrap">{t.breaking_label}</span>
         </div>
         <div className="flex whitespace-nowrap animate-marquee items-center">
             {[...t.breaking_items, ...t.breaking_items, ...t.breaking_items].map((news, i) => (
                 <div key={i} className="mx-8 flex items-center gap-2 text-slate-300 text-sm font-mono">
                     <Zap size={12} className="text-[#a73737]" /> {news}
                 </div>
             ))}
         </div>
      </div>

      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{t.title}</h2>
            <p className="text-slate-400 max-w-xl">{t.subtitle}</p>
          </div>
          <button className="px-6 py-3 rounded-full border border-white/10 hover:border-[#a73737] hover:bg-[#a73737]/10 transition-all text-white font-medium flex items-center gap-2">
            View All News <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.items.map((article) => (
            <article key={article.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3] glass-panel border-0">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 left-4 bg-[#a73737] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  {article.category}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                <Calendar size={14} />
                <span>{article.date}</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#ffaaaa] transition-colors leading-tight">
                {article.title}
              </h3>
              
              <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                {article.excerpt}
              </p>

              <div className="flex items-center gap-2 text-[#a73737] font-semibold text-sm group-hover:translate-x-2 transition-transform">
                {t.read_more} <ArrowRight size={16} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;