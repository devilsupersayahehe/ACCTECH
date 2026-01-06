import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Crown } from 'lucide-react';
import { NavItem, Language, Translation } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translation['nav'];
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(true);

  // Optimized Scroll Handling for Visibility & Style
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;
      
      // Toggle background transparency
      setIsScrolled(currentScrollY > 20);

      // Smart hide/show logic (threshold 100px)
      if (currentScrollY > 100) {
        setIsVisible(lastScrollY > currentScrollY);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active Section Detection using IntersectionObserver
  useEffect(() => {
    const sections = ['home', 'products', 'utilities', 'premium', 'services', 'contact'];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -50% 0px" } // Adjust margins for better triggering
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const navItems: NavItem[] = [
    { label: t.home, href: '#home', id: 'home' },
    { label: t.products, href: '#products', id: 'products' },
    { label: t.utilities, href: '#utilities', id: 'utilities' },
    { label: t.premium, href: '#premium', id: 'premium' },
    { label: t.services, href: '#services', id: 'services' },
    { label: t.contact, href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height compensation
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled ? 'bg-[#030014]/90 backdrop-blur-xl border-b border-[#a73737]/30 py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-[#a73737] rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
             <div className="absolute inset-0 border-2 border-white/20 -rotate-12 group-hover:rotate-0 transition-transform duration-500"></div>
            <img 
              src="https://congtyluatacc.vn/wp-content/uploads/2024/11/logo-công-ty-luật-ACC-1.png" 
              alt="ACC Tech Logo" 
              className="h-6 w-auto relative z-10"
            />
          </div>
          <span className="text-xl font-black font-tech tracking-tighter text-white hidden sm:block group-hover:text-glow transition-all">ACC<span className="text-[#a73737]">TECH</span></span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isPremium = item.id === 'premium';
            
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-xs font-bold font-tech tracking-widest relative group py-2 cursor-pointer transition-colors flex items-center gap-2 
                  ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}
                  ${isPremium && isActive ? '!text-[#ffaaaa]' : ''}
                `}
              >
                {isPremium && <Crown size={12} className={isActive ? "animate-pulse text-[#ffaaaa]" : ""} />}
                {item.label}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#a73737] transition-all duration-300 origin-left ${isActive ? 'w-full scale-x-100' : 'w-0 scale-x-0 group-hover:w-full group-hover:scale-x-100'}`}></span>
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-5">
          {/* Language Switcher */}
          <div className="flex items-center bg-white/5 skew-x-[-10deg] border border-white/10 px-1">
            <button 
              onClick={() => setLang('vi')}
              className={`w-10 h-8 flex items-center justify-center transition-all skew-x-[10deg] cursor-pointer ${lang === 'vi' ? 'text-[#ffaaaa] font-bold' : 'text-slate-500 hover:text-white'}`}
            >
              VN
            </button>
            <div className="w-px h-4 bg-white/20 skew-x-[10deg]"></div>
            <button 
              onClick={() => setLang('en')}
              className={`w-10 h-8 flex items-center justify-center transition-all skew-x-[10deg] cursor-pointer ${lang === 'en' ? 'text-[#ffaaaa] font-bold' : 'text-slate-500 hover:text-white'}`}
            >
               EN
            </button>
          </div>

          <button className="bg-[#a73737] hover:bg-[#c93030] text-white px-6 py-2 font-tech font-bold text-xs tracking-wider clip-path-polygon transition-all hover:shadow-[0_0_15px_#a73737] cursor-pointer">
            {t.login}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
            <button
                className="text-white hover:text-[#a73737] transition-colors cursor-pointer"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#030014]/95 backdrop-blur-xl border-t border-[#a73737]/30 p-6 flex flex-col gap-6 animate-in slide-in-from-top-5 shadow-2xl h-screen">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-xl font-tech font-bold border-l-2 pl-4 transition-all flex items-center gap-2 ${activeSection === item.id ? 'text-[#a73737] border-[#a73737]' : 'text-slate-300 border-transparent'}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.id === 'premium' && <Crown size={16} />}
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;