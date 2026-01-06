import React from 'react';
import { Translation } from '../types';

interface ProcessProps {
  t: Translation['process'];
}

const ProcessTimeline: React.FC<ProcessProps> = ({ t }) => {
  const steps = [
    { number: '01', title: t.step1_title, desc: t.step1_desc },
    { number: '02', title: t.step2_title, desc: t.step2_desc },
    { number: '03', title: t.step3_title, desc: t.step3_desc },
    { number: '04', title: t.step4_title, desc: t.step4_desc },
  ];

  return (
    <section className="py-12 relative overflow-hidden bg-[#050505]">
       {/* Background Lines */}
       <div className="absolute inset-0 flex justify-center opacity-10 pointer-events-none">
            <div className="w-px h-full bg-[#a73737]"></div>
       </div>

      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white font-orbitron mb-4">{t.title}</h2>
            <p className="text-slate-400 font-mono text-sm tracking-widest">{t.subtitle}</p>
        </div>

        <div className="relative max-w-6xl mx-auto">
            {steps.map((step, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 mb-12 relative ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Center Node */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#050505] border-2 border-[#a73737] rounded-full z-20 hidden md:block">
                        <div className="absolute inset-0 bg-[#a73737] animate-ping opacity-75 rounded-full"></div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2 text-center md:text-left px-4 group">
                         <div className={`glass-panel p-8 relative border-l-4 ${idx % 2 !== 0 ? 'md:text-right border-l-0 md:border-r-4' : ''} border-[#a73737] hover:bg-[#a73737]/10 transition-all duration-300`}>
                            <div className="text-6xl font-black font-orbitron text-white/5 absolute top-0 right-0 p-4 select-none group-hover:text-white/10 transition-colors">
                                {step.number}
                            </div>
                            <h3 className="text-xl font-bold font-orbitron text-[#ffaaaa] mb-2">{step.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                         </div>
                    </div>

                    {/* Empty Side for alignment */}
                    <div className="w-full md:w-1/2 hidden md:block"></div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;