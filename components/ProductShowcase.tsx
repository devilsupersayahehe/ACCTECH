import React from 'react';
import { Translation } from '../types';
import { ArrowRight, Activity } from 'lucide-react';

interface ProductShowcaseProps {
  t: Translation['products'];
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({ t }) => {
  return (
    <section id="products" className="py-12 relative bg-black/80">
      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-white/10 pb-6">
            <div>
                <h2 className="text-sm font-bold tracking-[0.4em] text-[#a73737] uppercase mb-2 font-tech">{t.subtitle}</h2>
                <h3 className="text-4xl font-black text-white font-tech">{t.title}</h3>
            </div>
            <button className="group flex items-center gap-2 text-[#a73737] hover:text-white transition-colors uppercase tracking-widest text-xs font-bold mt-4 md:mt-0 cursor-pointer">
                {t.view_all} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </button>
        </div>

        {/* Live Transaction Ticker - Fixed layout to prevent overlap */}
        <div className="mb-8 bg-[#a73737]/5 border border-[#a73737]/20 rounded-lg overflow-hidden flex items-center py-2 relative">
            {/* Label Side */}
            <div className="px-4 text-[#a73737] border-r border-[#a73737]/20 flex items-center gap-2 z-10 bg-[#0c0505] relative h-full">
                <Activity size={14} className="animate-pulse"/> <span className="text-xs font-bold whitespace-nowrap">LIVE FEED</span>
            </div>
            {/* Marquee Side - Constrained */}
            <div className="flex-1 overflow-hidden relative h-6">
                 <div className="flex whitespace-nowrap animate-marquee absolute top-0 left-0 items-center h-full">
                    {[...t.transactions, ...t.transactions].map((item, i) => (
                        <span key={i} className="mx-8 text-xs font-mono text-slate-400">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.items.map((p) => (
                <div key={p.id} className="group relative h-[400px] w-full overflow-hidden border border-white/10 hover:border-[#a73737] transition-colors cursor-pointer rounded-xl">
                    <img src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    
                    <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="text-xs text-[#a73737] font-bold uppercase tracking-wider mb-2">{p.category}</div>
                        <h4 className="text-2xl font-black text-white font-tech mb-2 group-hover:text-[#ffaaaa] transition-colors">{p.name}</h4>
                        <p className="text-slate-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{p.desc}</p>
                        
                        <div className="w-full h-[1px] bg-[#a73737] mt-6 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;