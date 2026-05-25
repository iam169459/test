import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Terminal, MessageSquare } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  lang: 'en' | 'bn';
  setLang: (l: 'en' | 'bn') => void;
  onContactClick: () => void;
}

export default function Header({ lang, setLang, onContactClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', labelBn: 'হোম' },
    { id: 'services', label: 'Services', labelBn: 'পরিষেবা' },
    { id: 'tech-matrix', label: 'Tech Stack', labelBn: 'টেক স্ট্যাক' },
    { id: 'portfolio', label: 'Portfolio', labelBn: 'পোর্টফোলিও' },
    { id: 'about', label: 'About Us', labelBn: 'আমাদের সম্পর্কে' },
    { id: 'clients', label: 'Clients', labelBn: 'ক্লায়েন্ট' },
    { id: 'calculator', label: 'Estimator', labelBn: 'ক্যালকুলেটর' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#090d14]/90 backdrop-blur-md border-b border-gray-800/60 py-2.5 shadow-lg shadow-black/30'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with micro-animation and sleek layout */}
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer"
          >
            <BrandLogo className="w-10 h-10" showText={true} />
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3 py-2 text-[13.5px] font-medium text-gray-300 rounded-md transition-all duration-200 hover:text-emerald-400 hover:bg-emerald-950/20 active:scale-95 cursor-pointer"
              >
                {lang === 'en' ? item.label : item.labelBn}
              </button>
            ))}
          </nav>

          {/* Action Zone: Lang Switcher & Contact Button */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Bilingual Switcher Tag */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-gray-800 hover:border-gray-700 bg-black/40 text-[11px] font-mono text-gray-400 hover:text-emerald-400 cursor-pointer select-none transition-all duration-200"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'EN / বাংলা' : 'বাংলা / EN'}</span>
            </button>

            {/* Premium primary button */}
            <button
              onClick={onContactClick}
              className="relative overflow-hidden group px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black bg-emerald-400 hover:bg-emerald-300 transition-colors duration-200 rounded-md shadow-lg shadow-emerald-500/10 flex items-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Contact Us' : 'যোগাযোগ করুন'}</span>
              <span className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            </button>
          </div>

          {/* Right Mobile Menu & Toggle Action */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Mobile Lang Button */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="flex items-center gap-1 px-2 py-1 rounded bg-black/50 border border-gray-800 text-[10px] font-mono text-gray-400 cursor-pointer"
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>{lang === 'en' ? 'বাং' : 'EN'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-md text-gray-300 hover:text-white hover:bg-gray-800/50 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#0c121e] border-b border-gray-800 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 sm:px-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left px-3 py-2.5 text-base font-medium text-gray-300 rounded-md hover:bg-emerald-950/20 hover:text-emerald-400 transition-colors duration-150 cursor-pointer"
                >
                  {lang === 'en' ? item.label : item.labelBn}
                </button>
              ))}
              
              <div className="pt-4 border-t border-gray-800/60 mt-2 flex flex-col gap-3">
                <button
                  onClick={onContactClick}
                  className="w-full py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-center rounded-md cursor-pointer text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Contact Us' : 'যোগাযোগ করুন'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
