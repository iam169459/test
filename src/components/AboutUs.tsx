import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Network, Globe2, Layers, CheckCircle, Mail, MapPin, Award, Cpu } from 'lucide-react';

interface AboutUsProps {
  lang: 'en' | 'bn';
}

export default function AboutUs({ lang }: AboutUsProps) {
  const [activeHub, setActiveHub] = useState<number | null>(null);

  const globalHubs = [
    { id: 1, name: 'Gopalganj HQ', nameBn: 'গোপালগঞ্জ হেডকোয়ার্টার', coord: { x: '72%', y: '52%' }, type: 'Core Engineering' },
    { id: 2, name: 'Silicon Valley', nameBn: 'সিলিকন ভ্যালি হাব', coord: { x: '20%', y: '36%' }, type: 'Business Strategy' },
    { id: 3, name: 'London Link', nameBn: 'লন্ডন লিংক', coord: { x: '48%', y: '28%' }, type: 'EU Security Assurance' },
    { id: 4, name: 'Germany Core', nameBn: 'জার্মানি রিলে', coord: { x: '52%', y: '32%' }, type: 'Automated Operations' },
    { id: 5, name: 'Tokyo Node', nameBn: 'টোকিও নোড', coord: { x: '82%', y: '40%' }, type: 'IoT Telemetry Research' }
  ];

  return (
    <section id="about" className="relative py-24 border-t border-gray-900/50 bg-[#070b11] z-10 overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/25 border border-emerald-500/20 rounded-full mb-3" style={{ contentVisibility: 'auto' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
              {lang === 'en' ? 'WHO WE ARE' : 'আমাদের পরিচিতি'}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            ABOUT US
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light">
            {lang === 'en' ? (
              'Rifah Software House thrives at the intersection of complex high-end code architecture and user-friendly aesthetic interfaces.'
            ) : (
              'নিখুঁত কোড কাঠামো এবং অনন্য ইউজার ফ্রেন্ডলি ইন্টারফেসের সমন্বয়ে ব্যবসা সহজীকরণ করাই রিফাহ সফটওয়্যার হাউসের লক্ষ্য।'
            )}
          </p>
        </div>

        {/* The Concrete Layout Map-Circuit Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT: Premium interactive Circuit Board schematic */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="bg-[#0c121e]/80 border border-gray-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 w-20 h-[2px] bg-emerald-400" />
              
              <h3 className="font-sans font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                <span>{lang === 'en' ? 'System Engineering Core' : 'সিস্টেম ইঞ্জিনিয়ারিং কোর'}</span>
              </h3>

              {/* Animated Interactive Circuit Diagram */}
              <div className="h-[210px] bg-black/40 border border-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center p-4">
                <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
                  {/* Glowing Lines */}
                  <g stroke="#10b981" strokeWidth="1.5" fill="none">
                    <path d="M 20 100 H 120 L 150 130 H 250" className="animate-pulse" />
                    <path d="M 120 100 V 50 H 220" />
                    <path d="M 150 130 V 180 H 280" strokeDasharray="5,3" />
                  </g>
                  {/* Passive Nodes */}
                  <g fill="#1f2937" stroke="#374151" strokeWidth="1">
                    <circle cx="20" cy="100" r="4" fill="#10b981" />
                    <circle cx="120" cy="100" r="3" />
                    <circle cx="150" cy="130" r="3" />
                    <circle cx="250" cy="130" r="4" fill="#3b82f6" />
                    <circle cx="220" cy="50" r="3" fill="#06b6d4" />
                    <circle cx="280" cy="180" r="4" fill="#10b981" />
                  </g>
                </svg>

                {/* Simulated Floating Micro-Components */}
                <div className="absolute top-4 right-6 p-1.5 px-2 bg-[#0c1322] border border-emerald-500/20 rounded shadow text-[9px] font-mono text-emerald-400 flex items-center gap-1.5 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>SLA: 99.99%</span>
                </div>

                <div className="absolute bottom-4 left-6 p-1.5 px-2 bg-[#0c1322] border border-blue-500/20 rounded shadow text-[9px] font-mono text-blue-400 flex items-center gap-1.5">
                  <Network className="w-3 h-3 text-blue-400" />
                  <span>DB Replication: Act</span>
                </div>

                {/* Central CPU Simulation Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center text-black font-bold font-mono shadow-lg shadow-emerald-500/20 cursor-pointer z-10"
                >
                  RF
                </motion.div>
              </div>

              {/* Description about standard quality control */}
              <div className="mt-6 space-y-3 font-sans">
                <p className="text-xs sm:text-[13px] text-gray-300 font-light leading-relaxed">
                  {lang === 'en' ? (
                    'By deploying self-healing server architectures and strict military-grade containerized clusters, we make sure that your application operates continuously under peak volumes without any system delay or performance drop.'
                  ) : (
                    'আমরা প্রতিটি প্রজেক্টের জন্য উন্নত ক্লাউড রেপ্লিকেশন ডাটাবেস ও সিকিউর কোর আর্কিটেকচার ব্যবহার করি, যাতে যেকোনো পরিমাণ লোডেও আপনার কাস্টমার সব সময় সর্বোচ্চ দ্রুত গতি উপভোগ করতে পারে।'
                  )}
                </p>
                
                <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-gray-400">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle className="w-4 h-4" /> Continuous Delivery
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle className="w-4 h-4" /> Iso-Modular Design
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: World Map display showing international hub points */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            <div className="bg-[#0c121e]/80 border border-gray-800 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[380px]">
              
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-2">
                  {lang === 'en' ? 'GLOBAL NETWORK MAP' : 'বিশ্বজুড়ে আমাদের কাজের পরিধি'}
                </span>
                <h3 className="font-sans font-bold text-lg text-white mb-2 flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-emerald-400" />
                  <span>{lang === 'en' ? 'Gopalganj to the Rest of the World' : 'গোপালগঞ্জ থেকে বিশ্বজুড়ে টেক সাপোর্ট'}</span>
                </h3>
                <p className="text-xs text-gray-400 font-light max-w-lg mb-6 leading-relaxed">
                  {lang === 'en' ? (
                    ' Hover over the blinking nodes of our world map to discover the operational divisions handling your software.'
                  ) : (
                    'ডিজিটাল ওয়ার্ল্ড ম্যাপের ব্লিঙ্কিং নোডগুলোতে মাউস বা টাচ ধরে দেখুন আমাদের গ্লোবাল টেক অপারেশন সেন্টারগুলোর বিস্তারিত।'
                  )}
                </p>
              </div>

              {/* Custom Scaled Vector World map backing representation */}
              <div className="relative h-[200px] sm:h-[240px] bg-black/60 border border-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                {/* Simulated World Map contours using dots pattern */}
                <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1.5px)] bg-[size:10px_10px]" />
                
                {/* SVG lines joining to Gopalganj HQ */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {globalHubs.map((hub) => (
                    hub.id !== 1 && (
                      <motion.path
                        key={hub.id}
                        d={`M ${parseFloat(globalHubs[0].coord.x) * 4} ${parseFloat(globalHubs[0].coord.y) * 2} Q ${((parseFloat(globalHubs[0].coord.x) + parseFloat(hub.coord.x)) / 2) * 4} ${((parseFloat(globalHubs[0].coord.y) + parseFloat(hub.coord.y)) / 2) * 2 - 30} ${parseFloat(hub.coord.x) * 4} ${parseFloat(hub.coord.y) * 2}`}
                        fill="none"
                        stroke={activeHub === hub.id ? '#10b981' : '#374151'}
                        strokeWidth={activeHub === hub.id ? '1.5' : '1'}
                        transition={{ duration: 0.3 }}
                      />
                    )
                  ))}
                </svg>

                {/* Hub Point Markers */}
                {globalHubs.map((hub) => (
                  <div
                    key={hub.id}
                    style={{ left: hub.coord.x, top: hub.coord.y }}
                    onMouseEnter={() => setActiveHub(hub.id)}
                    onMouseLeave={() => setActiveHub(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                  >
                    <span className="flex h-3 w-3 relative">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${hub.id === 1 ? 'bg-emerald-400' : 'bg-blue-400'}`}></span>
                      <span className={`relative inline-flex rounded-full h-3 w-3 ${hub.id === 1 ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
                    </span>

                    {/* Tooltip detail block */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-[#0e1624] border border-slate-700/60 p-2 rounded text-left shadow-2xl z-20 min-w-[125px]">
                      <div className="text-[10px] font-bold text-white leading-tight">
                        {lang === 'en' ? hub.name : hub.nameBn}
                      </div>
                      <div className="text-[8px] text-emerald-400 font-mono mt-0.5 uppercase tracking-wide">
                        {hub.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Status display from hover actions */}
              <div className="mt-4 min-h-[44px] bg-black/40 border border-slate-900 rounded-lg p-3 flex items-center justify-between">
                <div>
                  <span className="text-[8px] font-mono text-gray-500 uppercase block leading-none mb-1">Active Operations Node Monitor</span>
                  <span className="text-xs text-white font-mono font-bold">
                    {activeHub 
                      ? (lang === 'en' ? globalHubs.find(h => h.id === activeHub)?.name : globalHubs.find(h => h.id === activeHub)?.nameBn)
                      : (lang === 'en' ? 'Hover coordinate nodes above to inspect' : 'গ্লোবাল নোডসমূহ টেস্ট করতে মাউস ওভার করুন')
                    }
                  </span>
                </div>
                {activeHub && (
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-md">
                    PING STABLE
                  </span>
                )}
              </div>

            </div>
          </div>

        </div>

        {/* Founder & Chief Engineer Professional Card */}
        <div id="founder-profile-card" className="mt-24 bg-[#0a0f19]/90 border border-gray-800/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -z-10" />

          {/* Abstract background decorative code strings */}
          <div className="absolute right-4 bottom-4 font-mono text-[8px] text-gray-800 pointer-events-none select-none invisible sm:visible">
            {"const founder = { name: 'Rifah Tasmin Rahman', role: 'Founder & Chief Engineer', specialty: 'Robotics & Software' };"}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Premium Portrait Card */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
              <div className="relative group w-full max-w-sm">
                {/* Advanced Glowing Background Rings */}
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-3xl blur-xl opacity-35 group-hover:opacity-75 transition-all duration-700 animate-pulse" />
                
                {/* Hardware frame wrapping the owner picture */}
                <div className="relative bg-[#070c14] border border-slate-800 p-3 rounded-3xl shadow-3xl">
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-400 animate-ping z-20" />
                  
                  {/* Premium Portrait representing our Lead Technology Architect */}
                  <img
                    src="/src/assets/images/Gemini_Generated_Image_gsji4rgsji4rgsji.png"
                    alt="Rifah Tasmin Rahman - Founder & Chief Engineer"
                    className="w-full aspect-square object-cover rounded-2xl border border-slate-700/60 shadow-inner group-hover:scale-[1.02] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Absolute Badge tags */}
                  <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-black px-4 py-1.5 rounded-lg text-[10px] font-mono font-black uppercase tracking-wider shadow-xl border border-emerald-300/35">
                    {lang === 'en' ? 'FOUNDER & CEO' : 'প্রতিষ্ঠাতা এবং সিইও'}
                  </div>
                  
                  <div className="absolute -top-3 -left-3 bg-[#0d1524] border border-slate-800 text-emerald-400 px-3 py-1 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-emerald-400" />
                    <span>{lang === 'en' ? 'CHIEF ENGINEER' : 'প্রধান প্রকৌশলী'}</span>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="mt-8 flex items-center gap-2 bg-black/40 border border-slate-800/65 rounded-full px-4 py-1.5 shadow-xl">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-400 tracking-widest uppercase font-bold">
                  {lang === 'en' ? 'DIRECT SYSTEM TELEMETRY ACTIVE' : 'ডিরেক্ট সিস্টেম টেলিমেট্রি সক্রিয়'}
                </span>
              </div>
            </div>

            {/* Right Column: Founder Vision & Philosophy */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 bg-emerald-950/25 border border-emerald-500/20 rounded-md mb-2">
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400 font-semibold">
                    {lang === 'en' ? 'EXECUTIVE PROFILE' : 'নির্বাহী পরিচিতি'}
                  </span>
                </div>
                
                <h3 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none">
                  Rifah Tasmin Rahman
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-emerald-400 font-mono mt-2 uppercase tracking-wider">
                  {lang === 'en' ? 'Founder & Chief Engineer, Rifah Software House' : 'প্রতিষ্ঠাতা এবং প্রধান প্রকৌশলী, রিফাহ সফটওয়্যার হাউস'}
                </p>
                <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-transparent mt-4" />
              </div>

              {/* The exact copy requested by the user */}
              <div className="space-y-4">
                <div className="bg-slate-900/30 border border-slate-800/40 p-4 rounded-xl">
                  <p className="text-sm sm:text-base font-semibold text-gray-200 tracking-tight leading-snug">
                    {lang === 'en' 
                      ? 'Software & Robotics Engineer | Building Innovative Digital Solutions & Smart Robotics' 
                      : 'সফটওয়্যার এবং রোবোটিক্স ইঞ্জিনিয়ার | উদ্ভাবনী ডিজিটাল সমাধান ও স্মার্ট রোবোটিক্স নির্মাণকারী'}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed">
                  {lang === 'en' 
                    ? 'Turning ideas into reality with code and technology.' 
                    : 'কোড এবং প্রযুক্তির নিখুঁত স্পর্শে নতুন আইডিয়াকে বাস্তবে রূপ দেওয়া।'}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-[10px] sm:text-xs font-mono px-3 py-1 bg-emerald-950/30 border border-emerald-500/10 text-emerald-300 rounded-md">
                    Custom Software
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono px-3 py-1 bg-[#0c1626] border border-blue-500/10 text-blue-300 rounded-md">
                    Web & Mobile Apps
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono px-3 py-1 bg-teal-950/30 border border-teal-500/10 text-teal-300 rounded-md">
                    {lang === 'en' ? 'Smart Robotics Control' : 'স্মার্ট রোবোটিক্স কন্ট্রোল'}
                  </span>
                </div>
              </div>

              {/* Founder Contact Quick Dispatch */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                
                <div className="flex items-center gap-3.5 bg-black/40 border border-slate-900 p-4 rounded-xl hover:border-slate-800 transition duration-300">
                  <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[8px] font-mono text-gray-500 uppercase block tracking-wider">Direct Connect</span>
                    <a href="mailto:rifahtasminrahman05@gmail.com" className="text-xs text-white hover:text-emerald-400 font-semibold block truncate">
                      rifahtasminrahman05@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 bg-black/40 border border-slate-900 p-4 rounded-xl hover:border-slate-800 transition duration-300">
                  <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[8px] font-mono text-gray-500 uppercase block tracking-wider">Gopalganj Headquarters</span>
                    <span className="text-xs text-white font-semibold block truncate">
                      {lang === 'en' ? 'Gopalganj Sadar, Bangladesh' : 'গোপালগঞ্জ সদর, বাংলাদেশ'}
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
