import React, { useState, useEffect } from 'react';
import { Cpu, Globe, Shield, Zap, Smartphone, Cloud, ArrowUpRight } from 'lucide-react';
import { Translation } from '../types';

interface FeatureGridProps {
  t: Translation['features'];
}

const FeatureGrid: React.FC<FeatureGridProps> = ({ t }) => {
  const features = [
    { id: '1', title: t.card1_title, description: t.card1_desc, icon: Cpu },
    { id: '2', title: t.card2_title, description: t.card2_desc, icon: Shield },
    { id: '3', title: t.card3_title, description: t.card3_desc, icon: Globe },
    { id: '4', title: t.card4_title, description: t.card4_desc, icon: Zap },
    { id: '5', title: t.card5_title, description: t.card5_desc, icon: Smartphone },
    { id: '6', title: t.card6_title, description: t.card6_desc, icon: Cloud },
  ];

  return (
    <section id="features" className="py-12 relative">
        <div className="absolute inset-0 bg-[#050505]/80"></div>
        
        <div className="w-full max-w-[96%] mx-auto px-4 mb-12 text-center relative z-10">
            <h2 className="text-sm font-bold tracking-[0.3em] text-[#a73737] uppercase mb-4 animate-pulse">{t.section_sub}</h2>
            <h3 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">{t.section_title}</h3>
            <div className="w-32 h-1.5 brand-gradient-bg mx-auto rounded-full shadow-[0_0_15px_#a73737]"></div>
        </div>

      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={feature.id} feature={feature} t={t} idx={idx} />
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes scan-right { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes scan-left { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
        @keyframes scan-down { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        @keyframes scan-up { 0% { transform: translateY(100%); } 100% { transform: translateY(-100%); } }
      `}</style>
    </section>
  );
};

const FeatureCard = ({ feature, t, idx }: { feature: any, t: any, idx: number }) => {
    // Random changing number effect
    const [stat, setStat] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setStat(Math.floor(Math.random() * 999));
        }, 100 + (idx * 50));
        return () => clearInterval(interval);
    }, [idx]);

    return (
        <div className="group relative p-8 md:p-10 rounded-[2rem] bg-[#0a0a0f] border border-white/5 overflow-hidden hover:-translate-y-2 transition-transform duration-500">
            {/* Live Stat Corner */}
            <div className="absolute top-4 right-6 text-[10px] font-mono text-[#a73737]/50 font-bold">
                ID: {feature.id}-{stat}
            </div>

            {/* Neon Border Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff4d4d] to-transparent -translate-x-full group-hover:animate-[scan-right_2s_linear_infinite]"></div>
                <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff4d4d] to-transparent translate-x-full group-hover:animate-[scan-left_2s_linear_infinite]"></div>
                <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-[#ff4d4d] to-transparent -translate-y-full group-hover:animate-[scan-down_2s_linear_infinite_1s]"></div>
                <div className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-[#ff4d4d] to-transparent translate-y-full group-hover:animate-[scan-up_2s_linear_infinite_1s]"></div>
            </div>

            <div className="absolute inset-0 bg-[#a73737] opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl brand-gradient-bg flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(122,40,40,0.5)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <feature.icon className="text-white w-8 h-8" />
                </div>
                
                <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-[#ffaaaa] transition-colors">
                    {feature.title}
                </h4>
                
                <p className="text-slate-400 leading-relaxed mb-8 group-hover:text-slate-200 transition-colors">
                    {feature.description}
                </p>
                
                <a href="#" className="inline-flex items-center text-sm font-bold text-[#a73737] group-hover:text-white transition-all gap-2 uppercase tracking-wider group-hover:translate-x-2">
                    {t.view_more} <ArrowUpRight size={16} />
                </a>
            </div>
        </div>
    );
};

export default FeatureGrid;