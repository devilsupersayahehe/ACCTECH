import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureGrid from './components/FeatureGrid';
import ServicesSection from './components/ServicesSection';
import ProductShowcase from './components/ProductShowcase';
import ProcessTimeline from './components/ProcessTimeline';
import UtilitiesSection from './components/UtilitiesSection';
import PremiumServices from './components/PremiumServices';
import ContactSection from './components/ContactSection';
import Testimonials from './components/Testimonials';
import TechDashboard from './components/TechDashboard';
import NewsSection from './components/NewsSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import StarField from './components/StarField';
import CustomCursor from './components/CustomCursor';
import CyberBackground from './components/CyberBackground';
import { translations } from './translations';
import { Language } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Language>('vi');

  useEffect(() => {
    // Faster loading for better UX
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#030014] flex items-center justify-center z-[100]">
        <div className="relative flex flex-col items-center">
             {/* Loading Hexagon */}
            <div className="relative w-24 h-24">
                 <div className="absolute inset-0 border-t-2 border-l-2 border-[#a73737] rounded-full animate-spin"></div>
                 <div className="absolute inset-2 border-r-2 border-b-2 border-white/50 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
            </div>
            <div className="mt-8 text-3xl font-tech font-black tracking-[0.3em] text-white animate-pulse">ACC<span className="text-[#a73737]">TECH</span></div>
        </div>
      </div>
    );
  }

  const t = translations[lang];

  return (
    <div className="bg-[#030014] min-h-screen text-slate-200 selection:bg-[#a73737] selection:text-white relative cursor-none overflow-x-hidden pt-20">
      <CustomCursor />
      <StarField />
      <CyberBackground />
      
      <Navbar lang={lang} setLang={setLang} t={t.nav} />
      
      <main className="relative z-10">
        <Hero t={t.hero} />
        <ProductShowcase t={t.products} />
        <UtilitiesSection t={t.utilities} />
        <PremiumServices t={t.premium} />
        <ServicesSection t={t.services} />
        <FeatureGrid t={t.features} />
        <ProcessTimeline t={t.process} />
        <TechDashboard t={t.stats} />
        <Testimonials t={t.testimonials} />
        
        {/* Simple Partner Section */}
        <div className="py-16 border-y border-white/5 bg-black/40 overflow-hidden backdrop-blur-sm relative">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
             <div className="container mx-auto px-4 relative z-10">
                <p className="text-center text-[#a73737] mb-10 text-xs font-bold font-tech uppercase tracking-[0.3em]">{lang === 'vi' ? 'Đối tác chiến lược' : 'Strategic Partners'}</p>
                <div className="flex flex-wrap justify-center gap-16 opacity-40 hover:opacity-100 transition-opacity duration-500">
                    {['NEXUS', 'VERTEX', 'CYBER', 'QUANTUM', 'ORBITAL'].map((brand, i) => (
                        <div key={i} className="text-4xl font-black font-tech text-transparent bg-clip-text bg-gradient-to-b from-slate-400 to-slate-600 hover:to-white cursor-none transition-all hover:scale-110">
                            {brand}
                        </div>
                    ))}
                </div>
             </div>
        </div>

        <NewsSection t={t.news} />
        <ContactSection t={t.contact} />
        <Newsletter t={t.newsletter} />
      </main>

      <Footer t={t.footer} />
    </div>
  );
};

export default App;