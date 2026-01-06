import React, { useRef, useEffect, useState } from 'react';
import { ChevronRight, Play, Globe, ShieldCheck, Zap, Users } from 'lucide-react';
import { Translation } from '../types';

interface HeroProps {
  t: Translation['hero'];
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  const bg1Ref = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Auto-cycling Badge Text using translations
  const [badgeText, setBadgeText] = useState("");
  
  useEffect(() => {
    // Initialize with first badge
    setBadgeText(t.badge_states[0]);
    
    let index = 0;
    const interval = setInterval(() => {
        index = (index + 1) % t.badge_states.length;
        setBadgeText(t.badge_states[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, [t.badge_states]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      if (bg1Ref.current) bg1Ref.current.style.transform = `translate3d(${-x * 2}px, ${-y * 2}px, 0)`;
      if (bg2Ref.current) bg2Ref.current.style.transform = `translate3d(${x * 1.5}px, ${y * 1.5}px, 0)`;
      if (titleRef.current) titleRef.current.style.transform = `rotateX(${y * 0.5}deg) rotateY(${x * 0.5}deg)`;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12">
      
      <div 
        ref={bg1Ref}
        className="absolute top-[20%] left-[20%] w-64 h-64 bg-[#7a2828] rounded-full mix-blend-screen filter blur-[80px] opacity-30 will-change-transform"
      ></div>
      <div 
        ref={bg2Ref}
        className="absolute bottom-[20%] right-[20%] w-80 h-80 bg-purple-900 rounded-full mix-blend-screen filter blur-[80px] opacity-20 will-change-transform"
      ></div>
      
      <div className="w-full max-w-[96%] mx-auto px-4 z-10 relative text-center">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-none border border-[#a73737] bg-[#7a2828]/10 backdrop-blur-sm mb-8 animate-[fadeIn_1s_ease-out] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-2 bg-[#ff4d4d]"></div>
          <div className="absolute bottom-0 right-0 w-1 h-2 bg-[#ff4d4d]"></div>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a73737] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4d4d]"></span>
          </span>
          <span className="text-[#ffaaaa] text-sm font-tech tracking-[0.2em] min-w-[150px] inline-block transition-all duration-500">
             {badgeText}
          </span>
        </div>

        {/* Updated H1: Smaller size (5xl-8xl) + Good line-height to fit Vietnamese accents perfectly */}
        <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.2] tracking-tighter perspective-1000 will-change-transform font-tech py-4">
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 drop-shadow-2xl pb-1">
            {t.title1}
          </span>
          <span className="block brand-gradient-text drop-shadow-[0_0_30px_rgba(167,55,55,0.5)] pb-1">
            {t.title2}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed bg-black/40 p-6 border-l-2 border-[#a73737] backdrop-blur-sm">
          {t.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="group relative px-10 py-4 overflow-hidden text-white font-bold font-tech text-lg tracking-wider border border-[#a73737] bg-[#7a2828]/20 transition-all duration-300 hover:scale-105 cursor-pointer">
             <div className="absolute inset-0 w-0 bg-gradient-to-r from-[#7a2828] to-[#a73737] transition-all duration-[250ms] ease-out group-hover:w-full opacity-80"></div>
             <span className="relative flex items-center gap-3">
                {t.cta} <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
             </span>
          </button>

          <button className="group px-10 py-4 border border-white/20 hover:border-white/50 text-white font-medium font-tech text-lg transition-all duration-300 flex items-center gap-3 hover:bg-white/5 cursor-pointer">
             <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <Play size={12} fill="currentColor" className="ml-0.5" />
             </div>
             {t.demo}
          </button>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
                { label: t.stat_speed, value: '10x', icon: Zap },
                { label: t.stat_security, value: '100%', icon: ShieldCheck },
                { label: t.stat_users, value: '50K+', icon: Users },
                { label: t.stat_partners, value: '200+', icon: Globe },
            ].map((stat, idx) => (
                <div 
                    key={idx} 
                    className="glass-panel p-6 group hover:bg-[#7a2828]/20 transition-all duration-300 cursor-pointer border-t border-b border-[#a73737]/30 hover:border-[#a73737] relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                    <stat.icon className="w-8 h-8 mx-auto mb-4 text-[#ffaaaa] opacity-80 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
                    <div className="text-4xl font-black font-tech text-white mb-2 group-hover:text-glow transition-all">{stat.value}</div>
                    <div className="text-xs text-[#a73737] font-bold uppercase tracking-[0.2em] group-hover:text-white transition-colors">{stat.label}</div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;