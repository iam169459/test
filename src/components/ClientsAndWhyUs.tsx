import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, CloudLightning, ShieldCheck, Database, Cpu, Globe, ArrowRight, Award, Flame, Lightbulb, Zap } from 'lucide-react';
import { CLIENTS_DATA } from '../data';

interface ClientsAndWhyUsProps {
  lang: 'en' | 'bn';
}

export default function ClientsAndWhyUs({ lang }: ClientsAndWhyUsProps) {
  const [activeClient, setActiveClient] = useState<string | null>(null);

  const getClientLogo = (logoType: string) => {
    switch (logoType) {
      case 'cloud':
        return <CloudLightning className="w-6 h-6 text-blue-400" />;
      case 'shield':
        return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'database':
        return <Database className="w-6 h-6 text-cyan-400" />;
      case 'cpu':
        return <Cpu className="w-6 h-6 text-purple-400" />;
      case 'globe':
        return <Globe className="w-6 h-6 text-teal-400" />;
      default:
        return <Award className="w-6 h-6 text-yellow-400" />;
    }
  };

  const whyUsPillars = [
    {
      title: 'UNCOMPROMISING QUALITY',
      titleBn: 'আপসহীন গুণগত মান',
      desc: 'SLA backed deliveries with near 100% test suites and strict code auditing protocols.',
      descBn: 'নিখুঁত কোড কোয়ালিটি নিশ্চিতকরণে প্রতিটি ধাপে সর্বোচ্চ মানের সিকিউরিটি কমপ্লায়েন্স টেস্টিং।',
      icon: ShieldCheck,
      color: 'text-emerald-400'
    },
    {
      title: 'ADVANCED TECH',
      titleBn: 'অত্যাধুনিক প্রযুক্তি',
      desc: 'Harnessing the speed of React 19, Vite, Gemini AI, Docker, Node.js and specialized native toolkits.',
      descBn: 'রিঅ্যাক্ট ১৯, ভিট, ডকার, ক্লাউড কম্পিউটিং এবং আধুনিক মোবিলিটি ফ্রেমওয়ার্কের সর্বোচ্চ ব্যবহার।',
      icon: Zap,
      color: 'text-blue-400'
    },
    {
      title: 'INNOVATIVE DESIGN',
      titleBn: 'অভিনব ডিজাইন',
      desc: 'Crafting premium immersive aesthetics, sleek dark modes, micro-animations and smooth scroll mechanics.',
      descBn: 'অসাধারণ ইউআই/ইউএক্স প্রোটোটাইপস যা কাস্টমারকে ধরে রাখে এবং সেলস বৃদ্ধি করে।',
      icon: Lightbulb,
      color: 'text-cyan-400'
    },
    {
      title: 'GLOBAL REACH',
      titleBn: 'বিশ্বব্যাপী সেবা',
      desc: 'Engineered in Gopalganj representing strict engineering excellence to clients in Asia, EU and the Americas.',
      descBn: 'এশিয়া প্যাসিফিক এবং ইউরোপ-আমেরিকার সমৃদ্ধ বিজনেস হাবগুলোতে নিরবচ্ছিন্ন দূরবর্তী টেক সাপোর্ট।',
      icon: Globe,
      color: 'text-teal-400'
    }
  ];

  return (
    <section id="clients" className="relative py-24 border-t border-gray-900/50 bg-[#090d14] z-10 overflow-hidden">
      
      {/* Dynamic light blob */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -z-10 animate-pulse duration-5000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* -- CLIENTS SUBSECTION -- */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/25 border border-emerald-500/20 rounded-full mb-3" style={{ contentVisibility: 'auto' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                {lang === 'en' ? 'TRUSTED ALLY' : 'আমাদের সম্মানিত পার্টনারসমূহ'}
              </span>
            </div>
            
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              CLIENTS
            </h2>
            <p className="mt-4 max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light">
              {lang === 'en' ? (
                'Empowering high-growth software divisions and global enterprises with strict SLA-backed delivery pipelines.'
              ) : (
                'আমরা দেশী এবং আন্তর্জাতিক পর্যায়ে ক্লায়েন্টদের জন্য কাস্টমাইজড সফটওয়্যার ও মোবাইল অ্যাপ তৈরি করে আসছি।'
              )}
            </p>
          </div>

          {/* Grid list of Clients resembling enterprise software houses */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {CLIENTS_DATA.map((client) => {
              const isActive = activeClient === client.id;
              return (
                <div
                  key={client.id}
                  onMouseEnter={() => setActiveClient(client.id)}
                  onMouseLeave={() => setActiveClient(null)}
                  className={`p-6 rounded-xl bg-gradient-to-b from-[#0c121e] to-[#080c14] border border-gray-800 transition-all duration-300 relative overflow-hidden select-none cursor-pointer ${
                    isActive ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5' : ''
                  }`}
                >
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      {getClientLogo(client.logoType)}
                    </div>
                    
                    <span className="font-sans font-bold text-sm text-white block">
                      {client.name}
                    </span>
                    <span className="font-mono text-[10px] text-gray-500 block mt-1 tracking-tight">
                      {lang === 'en' ? client.industry : client.industryBn}
                    </span>
                    
                    {/* Small flag outcome metrics */}
                    <span className="text-[10px] font-mono text-emerald-400 mt-2 block px-2 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20">
                      {client.country.toUpperCase()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* -- WHY CHOOSE US SUBSECTION -- */}
        <div id="why-us" className="pt-12 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              WHY US
            </h2>
          </div>

          {/* SPECIFIC REQUISITE COMPLIANT GREEN BAR FOR PILLARS */}
          {/* "সবুজ বারের মধ্যে UNCOMPROMISING QUALITY | ADVANCED TECH | INNOVATIVE DESIGN | GLOBAL REACH লেখা থাকবে" */}
          <div className="relative rounded-xl overflow-hidden bg-emerald-400/15 border border-emerald-500/40 p-5 mb-12 shadow-lg shadow-emerald-500/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />
            
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-around gap-y-4 gap-x-2 text-center text-emerald-400 font-mono text-xs sm:text-sm font-extrabold tracking-wider">
              <span className="hover:text-white transition-colors">UNCOMPROMISING QUALITY</span>
              <span className="hidden md:inline text-emerald-600">|</span>
              <span className="hover:text-white transition-colors">ADVANCED TECH</span>
              <span className="hidden md:inline text-emerald-600">|</span>
              <span className="hover:text-white transition-colors">INNOVATIVE DESIGN</span>
              <span className="hidden md:inline text-emerald-600">|</span>
              <span className="hover:text-white transition-colors">GLOBAL REACH</span>
            </div>
          </div>

          {/* Interactive Detail Explanations for each of the 4 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsPillars.map((pillar, pidx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pidx}
                  className="p-6 rounded-xl bg-gradient-to-b from-[#0c121e] to-[#080d14] border border-gray-800/80 hover:border-emerald-500/20 hover:bg-[#0c1322] transition-all duration-200 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-black/40 border border-slate-800 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                      <IconComp className={`w-5 h-5 ${pillar.color}`} />
                    </div>
                    
                    <div>
                      <h4 className="font-sans font-extrabold text-white text-sm tracking-tight group-hover:text-emerald-300 transition-colors uppercase">
                        {lang === 'en' ? pillar.title : pillar.titleBn}
                      </h4>
                      <p className="font-sans text-xs text-gray-400 mt-2 leading-relaxed">
                        {lang === 'en' ? pillar.desc : pillar.descBn}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-900 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-[#4b5563] group-hover:text-emerald-400 transition-colors">
                      {lang === 'en' ? 'SLA APPROVED' : 'কমপ্লায়েন্স নিশ্চিত'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
