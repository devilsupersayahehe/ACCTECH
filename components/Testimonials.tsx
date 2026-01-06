import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Translation } from '../types';

interface TestimonialsProps {
  t: Translation['testimonials'];
}

const Testimonials: React.FC<TestimonialsProps> = ({ t }) => {
  const reviews = t.items;

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [reviews.length]);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % reviews.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-12 relative bg-black">
      <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white font-orbitron mb-4">{t.title}</h2>
            <div className="w-24 h-1 bg-[#a73737] mx-auto"></div>
            <p className="text-slate-400 mt-4">{t.subtitle}</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
            <div className="overflow-hidden relative min-h-[300px] flex items-center justify-center">
                {reviews.map((review, idx) => {
                    let position = 'opacity-0 translate-x-full absolute';
                    if (idx === activeIndex) position = 'opacity-100 translate-x-0 relative z-10';
                    if (idx === (activeIndex - 1 + reviews.length) % reviews.length) position = 'opacity-0 -translate-x-full absolute';

                    return (
                        <div key={idx} className={`transition-all duration-700 ease-in-out w-full ${position}`}>
                            <div className="glass-panel p-10 md:p-14 rounded-3xl border border-[#a73737]/30 relative text-center mx-4">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#030014] border border-[#a73737] rounded-full flex items-center justify-center">
                                    <Quote className="text-[#a73737] w-5 h-5" />
                                </div>
                                
                                <p className="text-xl md:text-2xl text-slate-200 italic mb-8 font-light leading-relaxed">
                                    "{review.content}"
                                </p>
                                
                                <div className="flex flex-col items-center justify-center gap-2">
                                    <div className="w-12 h-12 bg-gradient-to-br from-[#7a2828] to-[#a73737] rounded-full flex items-center justify-center font-bold text-white text-lg shadow-lg mb-2">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold text-white font-tech text-lg">{review.name}</div>
                                        <div className="text-sm text-[#ffaaaa] font-mono tracking-wider">{review.role} @ {review.company}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <button 
                onClick={prevSlide}
                className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#a73737] hover:border-[#a73737] transition-all z-20"
            >
                <ChevronLeft size={20} />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#a73737] hover:border-[#a73737] transition-all z-20"
            >
                <ChevronRight size={20} />
            </button>

            <div className="flex justify-center gap-2 mt-8">
                {reviews.map((_, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-8 bg-[#a73737]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                    />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;