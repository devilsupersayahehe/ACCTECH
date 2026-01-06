import React, { useRef, useState } from 'react';
import { Layers, Smartphone, Shield, Check } from 'lucide-react';
import { Translation } from '../types';

interface ServicesSectionProps {
  t: Translation['services'];
}

const ServiceCard = ({ title, desc, features, icon: Icon }: { title: string, desc: string, features: string[], icon: React.ElementType }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; 
        const rotateY = ((x - centerX) / centerX) * 10;

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
    };

    return (
        <div 
            ref={cardRef}
            className="perspective-1000 w-full h-full"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div 
                className="glass-panel p-8 h-full rounded-xl transition-transform duration-100 ease-out border border-white/5 hover:border-[#a73737] group relative overflow-hidden"
                style={{ 
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                    transformStyle: 'preserve-3d'
                }}
            >
                <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #a73737 1px, transparent 0)`,
                        backgroundSize: '20px 20px'
                    }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#a73737]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform translate-y-full group-hover:translate-y-0 transition-transform"></div>

                <div className="relative z-10 transform translate-z-10 group-hover:translate-z-20 transition-transform">
                    <div className="w-16 h-16 bg-[#7a2828]/20 rounded-none border border-[#a73737] flex items-center justify-center mb-6 group-hover:bg-[#a73737] transition-colors duration-300 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shine_1s_ease-in-out_infinite]"></div>
                        <Icon className="text-white w-8 h-8 relative z-10" />
                    </div>
                    <h3 className="text-2xl font-orbitron font-bold text-white mb-4">{title}</h3>
                    <p className="text-slate-400 mb-8 h-12">{desc}</p>
                    
                    <ul className="space-y-3">
                        {features.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-sm text-slate-300 group-hover:text-white transition-colors delay-[50ms]">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#a73737]/20 flex items-center justify-center border border-[#a73737]/50 group-hover:bg-[#a73737] transition-colors">
                                    <Check size={10} className="text-[#ffaaaa] group-hover:text-white" />
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <style>{`
                @keyframes shine {
                    0% { transform: translateX(-100%) skewX(-15deg); }
                    100% { transform: translateX(200%) skewX(-15deg); }
                }
            `}</style>
        </div>
    );
};

const ServicesSection: React.FC<ServicesSectionProps> = ({ t }) => {
  const services = [
    { title: t.s1_title, desc: t.s1_desc, features: t.features.s1, icon: Layers },
    { title: t.s2_title, desc: t.s2_desc, features: t.features.s2, icon: Smartphone },
    { title: t.s3_title, desc: t.s3_desc, features: t.features.s3, icon: Shield },
  ];

  return (
    <section id="services" className="py-12 relative bg-black/50">
      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
            <h2 className="text-sm font-bold tracking-[0.4em] text-[#a73737] uppercase mb-3 font-orbitron">{t.subtitle}</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white font-orbitron tracking-tighter">{t.title}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
                <ServiceCard key={i} {...s} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;