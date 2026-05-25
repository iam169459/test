import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Terminal, Github, MessageSquare, Linkedin, Globe, Shield, CalendarDays, Facebook } from 'lucide-react';

interface FooterProps {
  lang: 'en' | 'bn';
  onContactClick: () => void;
}

export default function Footer({ lang, onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    setRipples((prev) => [...prev, { id: Date.now() + Math.random(), x, y }]);
    onContactClick();
  };

  return (
    <footer className="relative bg-[#05080c] border-t border-gray-900 z-10 pt-16 pb-8 overflow-hidden">
      
      {/* Decorative vector matrix behind footer */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-950/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP ROW: Call-To-Action Banner featuring "Contact Us" Button on the right side */}
        <div className="bg-gradient-to-r from-[#0c1322] via-[#090e16] to-[#0c1322] border border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-16 shadow-xl">
          <div className="text-left space-y-2 max-w-xl">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">READY TO STARTUP?</span>
            <h3 className="font-sans font-extrabold text-white text-xl sm:text-2xl tracking-tight leading-tight">
              {lang === 'en' ? 'Launch your customized high-performance app with Rifah!' : 'আপনার স্টার্টআপের জন্য সেরা সমাধান খুঁজছেন? আজই রিফাহ-র সাথে শুরু করুন!'}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light" style={{ contentVisibility: 'auto' }}>
              {lang === 'en' ? 'Commission experienced engineering squads focused strictly on scalability, UI/UX polish, and security.' : 'আমাদের অভিজ্ঞ টিম চমৎকার আর্কিটেকচার ও উন্নত ইউজার ইন্টারফেস ডিজাইনের সমন্বয়ে আপনার স্বপ্নকে বাস্তবে রূপ দেবে।'}
            </p>
          </div>

          <motion.button
            onClick={handleButtonClick}
            id="footer-contact-us-btn"
            animate={{
              y: [0, -6, 0]
            }}
            whileHover={{ 
              scale: 1.04,
              boxShadow: [
                "0 4px 20px rgba(52, 211, 153, 0.25)",
                "0 4px 35px rgba(52, 211, 153, 0.75)",
                "0 4px 20px rgba(52, 211, 153, 0.25)"
              ]
            }}
            transition={{
              y: {
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              },
              boxShadow: {
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              },
              scale: { duration: 0.12 }
            }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden w-full md:w-auto px-8 py-3.5 bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-lg flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            {ripples.map((ripple) => (
              <motion.span
                key={ripple.id}
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{ scale: 3.5, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                onAnimationComplete={() => {
                  setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
                }}
                className="absolute bg-white/40 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: ripple.x,
                  top: ripple.y,
                  width: 60,
                  height: 60,
                }}
              />
            ))}
            <MessageSquare className="w-4 h-4 relative z-10" />
            <span className="relative z-10">{lang === 'en' ? 'Contact Us' : 'যোগাযোগ করুন'}</span>
          </motion.button>
        </div>

        {/* MIDDLE GRID: Physical address, business details, tech specs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gray-900 pb-12 mb-8">
          
          {/* Column 1: Core tech Logo & Mission */}
          <div className="md:col-span-5 flex flex-col space-y-5 text-left">
            <div className="flex items-center space-x-2.5">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-600 p-0.5">
                <div className="w-full h-full bg-[#0c121e] rounded-[6px] flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-sans font-bold text-base tracking-tight text-white leading-tight">Rifah</span>
                <span className="font-mono text-[8px] text-emerald-400 tracking-wider font-semibold">SOFTWARE HOUSE</span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
              {lang === 'en' ? (
                'Rifah Software House builds dynamic, customized enterprise architectures, state of the art React systems, and highly customized premium Native iOS and Android smartphone application ecosystems.'
              ) : (
                'আমরা রিফাহ সফটওয়্যার হাউসে আপনার বিজনেসের জন্য সর্বোত্তম আধুনিক অ্যাপ এবং কাস্টমাইজড সফটওয়্যার তৈরি ও রক্ষণাবেক্ষণ করি।'
              )}
            </p>

            {/* Social channels */}
            <div className="flex space-x-3 text-gray-500 text-xs">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-slate-950 rounded-md border border-gray-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://github.com/rifahtasminrahman05" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-slate-950 rounded-md border border-gray-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-slate-950 rounded-md border border-gray-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://rifahsoftware.house" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 bg-slate-950 rounded-md border border-gray-800 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Physical Address & Operational Contacts */}
          <div className="md:col-span-4 flex flex-col space-y-4 text-left">
            <h4 className="font-mono text-xs text-white uppercase tracking-wider font-semibold">
              {lang === 'en' ? 'Operational HQ Address' : 'প্রধান কার্যালয়ের ঠিকানা'}
            </h4>
            
            <div className="space-y-3.5 text-xs text-gray-400 font-sans font-light">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>{lang === 'en' ? 'Gopalganj Sadar Lab:' : 'গোপালগঞ্জ সদর ল্যাব:'}</strong> {lang === 'en' ? 'Gopalganj Sadar, Bangladesh.' : 'গোপালগঞ্জ সদর, বাংলাদেশ।'}
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+880 1752-175041 / {lang === 'en' ? 'Direct Line' : 'সরাসরি পার্সোনাল লাইন'}</span>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="w-4 h-4 border border-emerald-400/30 rounded-full flex items-center justify-center text-[8px] font-bold text-emerald-400 font-mono shrink-0 mt-0.5">O</div>
                <span>
                  <strong>{lang === 'en' ? 'Owner / Founder:' : 'মালিক / প্রতিষ্ঠাতা:'}</strong> Rifah Tasmin Rahman
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <CalendarDays className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'en' ? 'Saturday - Thursday / 09:00 - 18:00 BST' : 'শনিবার - বৃহস্পতিবার / সকাল ৯:০০ - সন্ধ্যা ৬:০০'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 3: Tech Security assurances */}
          <div className="md:col-span-3 flex flex-col space-y-4 text-left">
            <h4 className="font-mono text-xs text-white uppercase tracking-wider font-semibold">
              {lang === 'en' ? 'SECURITY ASSURANCE' : 'নিরাপত্তা ও কমপ্লায়েন্স'}
            </h4>
            
            <div className="space-y-3">
              <div className="p-3 bg-black/40 border border-slate-900 rounded-lg flex items-start gap-2 text-[11px] text-gray-500 font-light leading-normal">
                <Shield className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>
                  All systems undergo regular pen-testing, container micro segmentation and continuous integration routines.
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#4b5563]">
                SECURE AUTH: COMPLIANT
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: Specific user email link and official links as explicitly instructed */}
        {/* "ফুটারের একদম নিচে ইমেল এবং ওয়েবসাইটের লিঙ্ক থাকবে।" */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-medium text-gray-600">
          <div>
            <span>&copy; {currentYear} Rifah Software House. All Rights Reserved.</span>
          </div>

          {/* Explicitly placing the active Email Link and Main Web Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:rifahtasminrahman05@gmail.com"
              className="flex items-center gap-1.5 text-gray-400 hover:text-emerald-400 hover:underline transition-all"
              title="Official Enquiry Desk"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>rifahtasminrahman05@gmail.com</span>
            </a>

            <a
              href="https://rifahsoftware.house"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-gray-400 hover:text-emerald-400 hover:underline transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>rifahsoftware.house</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
