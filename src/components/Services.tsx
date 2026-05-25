import { useState } from 'react';
import { motion } from 'motion/react';
import { Rocket, Globe, Palette, Settings, Terminal, Plus, CheckCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { ServiceItem } from '../types';

interface ServicesProps {
  lang: 'en' | 'bn';
  onServiceSelect?: (id: string) => void;
}

export default function Services({ lang, onServiceSelect }: ServicesProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Icon mapping helper
  const renderIcon = (iconName: string, colorClass: string) => {
    switch (iconName) {
      case 'Rocket':
        return <Rocket className={`w-8 h-8 ${colorClass}`} />;
      case 'Globe':
        return <Globe className={`w-8 h-8 ${colorClass}`} />;
      case 'Palette':
        return <Palette className={`w-8 h-8 ${colorClass}`} />;
      case 'Settings':
        return <Settings className={`w-8 h-8 ${colorClass}`} />;
      default:
        return <Terminal className={`w-8 h-8 ${colorClass}`} />;
    }
  };

  const getGradientTheme = (index: number) => {
    switch (index) {
      case 0: // Emerald
        return {
          glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
          border: 'group-hover:border-emerald-500/40',
          iconBg: 'bg-emerald-500/10 text-emerald-400',
          accentColor: 'text-emerald-400',
          accentBg: 'bg-emerald-500'
        };
      case 1: // Blue
        return {
          glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
          border: 'group-hover:border-blue-500/40',
          iconBg: 'bg-blue-500/10 text-blue-400',
          accentColor: 'text-blue-400',
          accentBg: 'bg-blue-500'
        };
      case 2: // Cyan
        return {
          glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
          border: 'group-hover:border-cyan-500/40',
          iconBg: 'bg-cyan-500/10 text-cyan-400',
          accentColor: 'text-cyan-400',
          accentBg: 'bg-cyan-500'
        };
      case 3: // Purple / Gold
        return {
          glow: 'group-hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]',
          border: 'group-hover:border-yellow-500/40',
          iconBg: 'bg-yellow-500/10 text-yellow-500',
          accentColor: 'text-yellow-400',
          accentBg: 'bg-yellow-500'
        };
      default:
        return {
          glow: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]',
          border: 'group-hover:border-gray-700',
          iconBg: 'bg-gray-800 text-gray-400',
          accentColor: 'text-gray-400',
          accentBg: 'bg-gray-400'
        };
    }
  };

  return (
    <section id="services" className="relative py-24 border-t border-gray-900/50 z-10 bg-[#070b11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/25 border border-emerald-500/20 rounded-full mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
              {lang === 'en' ? 'OUR CAPABILITIES' : 'প্রযুক্তিগত সেবা'}
            </span>
          </motion.div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            SERVICES
          </h2>
          
          <p className="mt-4 max-w-2xl mx-auto font-sans text-sm sm:text-base text-gray-400 font-light">
            {lang === 'en' ? (
              'Empowering enterprises and startups with custom, deeply engineered, state-of-the-art tech frameworks and intuitive user interfaces.'
            ) : (
              'অত্যাধুনিক প্রযুক্তিগত স্থাপত্য এবং অসাধারণ ইউজার ইন্টারফেস ডিজাইনের মাধ্যমে আপনার স্টার্টআপ বা এন্টারপ্রাইজের বিকাশ ত্বরান্বিত করুন।'
            )}
          </p>
        </div>

        {/* The Four Stones-like Glassy Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const theme = getGradientTheme(idx);
            const isHovered = hoveredIndex === idx;
            const isSelected = selectedIndex === idx;

            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  setSelectedIndex(isSelected ? null : idx);
                  if (onServiceSelect) onServiceSelect(service.id);
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`group relative cursor-pointer select-none rounded-2xl p-6 md:p-7 bg-gradient-to-b from-[#0d1321] to-[#080c14] border border-gray-800/80 transition-all duration-300 ${theme.glow} ${theme.border} ${
                  isSelected ? 'border-emerald-500 ring-1 ring-emerald-500/20 bg-[#0d1624]' : ''
                }`}
              >
                {/* Tech Accent corner bar */}
                <div className={`absolute top-0 left-6 right-6 h-[2px] transition-all duration-300 opacity-20 group-hover:opacity-100 ${theme.accentBg}`} />

                {/* Stone panel content */}
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Header: Icon Container */}
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3.5 rounded-xl transition-transform duration-300 group-hover:scale-110 ${theme.iconBg}`}>
                        {renderIcon(service.icon, theme.accentColor)}
                      </div>
                      
                      {/* Interaction hint indicator */}
                      <span className="text-[10px] font-mono text-gray-600 group-hover:text-emerald-400 transition-colors flex items-center gap-0.5" style={{ contentVisibility: 'auto' }}>
                        {isSelected ? (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <>
                            {lang === 'en' ? 'TECH STACK' : 'প্রযুক্তি'}
                            <Plus className="w-3 h-3 ml-0.5" />
                          </>
                        )}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3 className="font-sans font-bold text-[16px] sm:text-[18px] tracking-tight text-white mb-3 group-hover:text-emerald-300 transition-colors leading-tight">
                      {lang === 'en' ? service.title : service.titleBn}
                    </h3>

                    {/* Service Description */}
                    <p className="font-sans text-xs sm:text-[13px] text-gray-400 tracking-normal leading-relaxed mb-6 font-light">
                      {lang === 'en' ? service.description : service.descriptionBn}
                    </p>
                  </div>

                  {/* Tech stack badge list. Displays on click or on hover for sleek response */}
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-900">
                      {service.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[9px] font-mono font-medium px-2 py-1 bg-[#0b0e14] border border-gray-800 text-gray-400 rounded-md group-hover:text-white group-hover:border-gray-700 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                      {service.technologies.length > 3 && (
                        <span className="text-[9px] font-mono text-emerald-400 px-1.5 py-1">
                          +{service.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Interactive service call-to-action */}
        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-slate-950 via-[#0a111a] to-slate-950 border border-gray-800/50 text-center max-w-3xl mx-auto">
          <p className="font-sans text-xs text-gray-400">
            {lang === 'en' ? (
              '💡 Tip: Click on any of the capability panels above to explore their typical tech specs or filter mockups automatically!'
            ) : (
              '💡 পরামর্শ: প্রযুক্তিগত বিবরণ এবং ব্যবহৃত প্রযুক্তিসমূহ বিস্তারিত দেখতে ওপরের যে কোনো প্যানেলে ক্লিক করুন!'
            )}
          </p>
        </div>

      </div>
    </section>
  );
}
