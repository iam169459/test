import { motion } from 'motion/react';
import { Rocket, Cloud, Globe, Cpu, Smartphone, ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  lang: 'en' | 'bn';
  onContactClick: () => void;
  onEstimateClick: () => void;
}

export default function Hero({ lang, onContactClick, onEstimateClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden z-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT/CENTER AREA: The Three High-Tech Smartphones 3D Stack Mockup */}
          <div className="lg:col-span-6 relative flex justify-center items-center h-[380px] sm:h-[480px]">
            {/* Background glowing aura */}
            <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full bg-emerald-500/10 blur-3xl -z-10 animate-pulse duration-4000" />
            
            {/* Embedded Floating Tech Icons */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 left-4 sm:left-12 p-3 bg-[#0d1624]/80 border border-blue-500/20 rounded-xl text-blue-400 shadow-lg backdrop-blur-md"
              title="Cloud Connected"
            >
              <Cloud className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>

            <motion.div
              animate={{ y: [12, -12, 12] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-12 left-2 sm:left-8 p-3 bg-[#0d1624]/80 border border-emerald-500/20 rounded-xl text-emerald-400 shadow-lg backdrop-blur-md"
              title="Fast Launch Rocket"
            >
              <Rocket className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce" />
            </motion.div>

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/4 right-0 sm:right-6 p-3 bg-[#0d1624]/80 border border-teal-500/20 rounded-xl text-teal-400 shadow-lg backdrop-blur-md"
              title="Global Presence"
            >
              <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>

            <motion.div
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-1/4 right-2 sm:right-10 p-2.5 bg-[#0d1624]/80 border border-purple-500/20 rounded-xl text-purple-400 shadow-lg backdrop-blur-md"
              title="Advanced Core CPU"
            >
              <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.div>

            {/* THREE PHONE MOCKUP STACK: Angled, Layered, Beautiful */}
            <div className="relative w-full max-w-[340px] sm:max-w-[420px] h-full flex items-center justify-center">
              
              {/* Phone 1: Left Angled Phone (Behind) */}
              <motion.div
                initial={{ opacity: 0, x: -60, rotateY: 25, rotateX: 10 }}
                animate={{ opacity: 0.75, x: -80, rotateY: 35, rotateX: 12, y: -10 }}
                whileHover={{ opacity: 1, zIndex: 10, scale: 1.05, x: -90 }}
                transition={{ type: 'spring', stiffness: 80 }}
                className="absolute w-[140px] h-[280px] sm:w-[170px] sm:h-[340px] bg-[#0b0e14] border-2 border-slate-700/80 rounded-[28px] p-2 shadow-2xl origin-center z-0 cursor-pointer hidden sm:block"
              >
                {/* Visual Glass Inner Screen representing Map and Navigation */}
                <div className="w-full h-full bg-slate-900 rounded-[22px] overflow-hidden relative flex flex-col p-2.5">
                  <div className="w-8 h-2.5 bg-black rounded-full mx-auto mb-2" />
                  <div className="text-[9px] font-mono text-cyan-400 mb-1 font-semibold">Live Fleet Routing</div>
                  <div className="flex-1 bg-slate-950 rounded-lg relative overflow-hidden border border-slate-800 flex flex-col justify-end p-2">
                    {/* Tiny Map Simulation */}
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] bg-[size:8px_8px]" />
                    <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-emerald-400" />
                    <div className="absolute bottom-10 right-4 w-3.5 h-3.5 rounded-full bg-blue-500" />
                    
                    {/* Routing Path */}
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 30 50 Q 80 70 50 150 T 110 220" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
                    </svg>

                    <div className="p-1.5 bg-black/60 backdrop-blur-md rounded border border-white/5 text-[7px] text-gray-300 font-sans">
                      <div className="font-semibold text-emerald-400">9.4 km to Hub</div>
                      <div>Avg speed 45km/h</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Phone 2: Right Angled Phone (Behind) */}
              <motion.div
                initial={{ opacity: 0, x: 60, rotateY: -25, rotateX: 10 }}
                animate={{ opacity: 0.75, x: 80, rotateY: -35, rotateX: 12, y: 15 }}
                whileHover={{ opacity: 1, zIndex: 10, scale: 1.05, x: 90 }}
                transition={{ type: 'spring', stiffness: 80 }}
                className="absolute w-[140px] h-[280px] sm:w-[170px] sm:h-[340px] bg-[#0b0e14] border-2 border-slate-700/80 rounded-[28px] p-2 shadow-2xl origin-center z-0 cursor-pointer hidden sm:block"
              >
                {/* Visual Glass Inner Screen representing Financial Analytics */}
                <div className="w-full h-full bg-slate-900 rounded-[22px] overflow-hidden relative flex flex-col p-2.5">
                  <div className="w-8 h-2.5 bg-black rounded-full mx-auto mb-2" />
                  <div className="text-[9px] font-mono text-emerald-400 mb-1 font-semibold">Active Earnings</div>
                  <div className="flex-1 bg-slate-950 rounded-lg border border-slate-800 flex flex-col p-2">
                    <div className="text-[12px] font-sans font-bold text-white">৳43,120.50</div>
                    <div className="text-[7px] font-mono text-emerald-400 flex items-center mb-1">
                      <Zap className="w-2 h-2 mr-0.5 fill-current" /> +14.2% Growth
                    </div>
                    {/* Bar Graph Simulation */}
                    <div className="mt-auto flex items-end gap-1 h-20">
                      <div className="bg-emerald-500/30 w-full h-[30%] rounded-sm" />
                      <div className="bg-emerald-500/50 w-full h-[55%] rounded-sm" />
                      <div className="bg-emerald-400 w-full h-[40%] rounded-sm" />
                      <div className="bg-teal-400 w-full h-[85%] rounded-sm" />
                      <div className="bg-emerald-300 w-full h-[95%] rounded-sm" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Phone 3: Main Front Phone (Centerpiece) */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="absolute w-[200px] h-[360px] sm:w-[240px] sm:h-[430px] bg-[#070b10] border-4 border-slate-800/90 rounded-[38px] p-3 shadow-2xl z-20 cursor-pointer"
              >
                {/* Glowing border accent */}
                <div className="absolute -inset-1 rounded-[40px] bg-gradient-to-r from-emerald-500/30 to-blue-500/30 blur-[4px] -z-10 opacity-70" />
                
                {/* Inner hardware interface representing the Rifah Core Wallet UX */}
                <div className="w-full h-full bg-slate-950 rounded-[28px] overflow-hidden relative flex flex-col p-3.5">
                  {/* Dynamic Island Notch */}
                  <div className="w-16 h-4 bg-black rounded-full mx-auto mb-3 flex items-center justify-around px-2">
                    <div className="w-1 h-1 rounded-full bg-blue-500" />
                    <div className="w-0.5 h-0.5 rounded-full bg-emerald-500" />
                  </div>
                  
                  {/* Localized Mini Layout Header */}
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-1">
                      <img 
                        src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2310b981'><circle cx='12' cy='12' r='10' fill='none' stroke='%2310b981' stroke-width='2'/><path d='M12 8v8M8 12h8'/></svg>" 
                        alt="tech app" 
                        className="w-4 h-4"
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-[8px] sm:text-[9px] font-mono tracking-wider font-bold text-white uppercase">RIFAH CORE</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  </div>

                  {/* Wallet Card */}
                  <div className="bg-gradient-to-r from-emerald-950/40 via-blue-950/40 to-slate-950 border border-emerald-500/20 rounded-xl p-2.5 mb-3 flex flex-col justify-between h-20">
                    <div className="text-[7px] text-gray-400 uppercase tracking-widest">Active Balance</div>
                    <div className="text-sm font-bold text-emerald-400">$64,892.20</div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[6px] text-gray-400 font-mono">**** 5932</span>
                      <span className="text-[6px] px-1 bg-emerald-500/20 text-emerald-400 rounded-sm font-bold">VIP DEV SERVER</span>
                    </div>
                  </div>

                  {/* Mini-feed features item */}
                  <div className="text-[8px] font-mono text-gray-500 uppercase tracking-wider mb-1.5">Connected Services</div>
                  <div className="flex-1 space-y-1.5 overflow-hidden">
                    <div className="p-1.5 bg-[#0e1624] border border-slate-800 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="p-1 rounded bg-emerald-500/10 text-emerald-400">
                          <Zap className="w-2.5 h-2.5" />
                        </div>
                        <div className="text-[7px]">
                          <div className="text-white font-semibold">Web Portal Core</div>
                          <div className="text-gray-400 font-mono">System fully operational</div>
                        </div>
                      </div>
                      <span className="text-[6px] px-1 bg-blue-500/20 text-cyan-400 rounded">100%</span>
                    </div>

                    <div className="p-1.5 bg-[#0e1624] border border-slate-800 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-1.5" style={{ contentVisibility: 'auto' }}>
                        <div className="p-1 rounded bg-blue-500/10 text-blue-400">
                          <ShieldCheck className="w-2.5 h-2.5" />
                        </div>
                        <div className="text-[7px]">
                          <div className="text-white font-semibold">Database Schema</div>
                          <div className="text-gray-400 font-mono">Real-time replication active</div>
                        </div>
                      </div>
                      <span className="text-[6px] px-1 bg-emerald-500/20 text-emerald-400 rounded">SECURE</span>
                    </div>
                  </div>

                  {/* Fingerprint Area */}
                  <div className="mt-auto py-1 flex flex-col items-center justify-center border-t border-slate-900">
                    <div className="w-7 h-7 bg-emerald-500/10 border border-emerald-500/35 rounded-full flex items-center justify-center mb-1">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                    <span className="text-[6px] text-gray-500 font-sans tracking-tight">Tap to simulate custom request</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* RIGHT COLUMNS: High impact sales pitch written in Bengali and customized header fields */}
          <div className="lg:col-span-6 flex flex-col text-left space-y-6 lg:pl-4">
            
            {/* Tech Partner Accent Indicator */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-slate-900 border border-gray-800 rounded-full w-fit">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#9ca3af]">
                {lang === 'en' ? 'YOUR TECH PARTNER' : 'স্মার্ট টেকনোলজি পার্টনার'}
              </span>
            </div>

            {/* Core Bengali / English Localized Title */}
            <div>
              <h1 className="font-sans font-bold text-3xl sm:text-5.5xl text-white tracking-tight leading-[1.12]">
                {lang === 'en' ? (
                  <>
                    Are you looking for a <span className="text-emerald-400">Mobile App</span> for your Business Startup?
                  </>
                ) : (
                  <>
                    আপনার বিজনেসের Startup এর জন্য কি{' '}
                    <span className="inline-block relative">
                      <span className="absolute inset-x-0 bottom-1 sm:bottom-2 h-3.5 bg-emerald-500/35 z-0" />
                      <span className="relative text-emerald-400 z-1 px-1.5 py-0.5 border border-emerald-500/40 rounded bg-emerald-950/30">
                        Mobile App
                      </span>
                    </span>{' '}
                    প্রয়োজন?
                  </>
                )}
              </h1>
              
              <p className="mt-4 font-sans text-sm sm:text-lg text-gray-400 leading-relaxed font-light">
                {lang === 'en' ? (
                  'Rifah Software House creates futuristic, secured, high-end customized mobile ecosystem software, complex web applications, and intuitive UI/UX workflows to accelerate your business goals internationally.'
                ) : (
                  'রিফাহ সফটওয়্যর হাউস তৈরি করছে সময়োপযোগী, সুরক্ষিত এবং হাই-পারফর্মিং মোবাইল অ্যাপ্লিকেশন ও বিজনেস অটোমেশন সফটওয়্যার যা আপনার ব্যবসার টেকনিক্যাল গ্রোথ নিশ্চিত করবে।'
                )}
              </p>
            </div>

            {/* Secondary design prompt compliance phrase: "YOUR TECH PARTNER" */}
            <div className="pt-2 border-l-2 border-emerald-500 pl-4">
              <span className="block font-mono text-[14px] font-bold text-white tracking-wider">
                YOUR TECH PARTNER
              </span>
              <span className="block font-sans text-xs text-gray-500 mt-1">
                {lang === 'en' ? 'Forging excellence through custom code engineering.' : 'নিখুঁত কোড ইঞ্জিনিয়ারিং ও অত্যাধুনিক ডিজাইন।'}
              </span>
            </div>

            {/* CTA Interaction actions */}
            <div className="pt-3 flex flex-wrap gap-4 items-center">
              <button
                onClick={onEstimateClick}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-black bg-emerald-400 hover:bg-emerald-300 rounded-md shadow-xl shadow-emerald-500/10 cursor-pointer flex items-center justify-center gap-2 group transition-all active:scale-[0.98]"
              >
                <span>{lang === 'en' ? 'Calculate App Budget' : 'অ্যাপ বাজেট হিসাব করুন'}</span>
                <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onContactClick}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white border border-gray-700 hover:border-emerald-500/80 hover:text-emerald-400 bg-transparent rounded-md transition-all active:scale-[0.98] cursor-pointer"
              >
                {lang === 'en' ? 'Launch Project Query' : 'প্রজেক্ট ইনকোয়েরি'}
              </button>
            </div>

            {/* Trust and high reliability key metrics indicators */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-gray-900 text-left">
              <div>
                <span className="block text-xl sm:text-2xl font-mono font-bold text-white">100%</span>
                <span className="text-[10px] sm:text-xs text-gray-500 tracking-tight font-sans">
                  {lang === 'en' ? 'SLA Compliance' : 'এসএলএ কমপ্লায়েন্স'}
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-mono font-bold text-white">48 Hour</span>
                <span className="text-[10px] sm:text-xs text-gray-500 tracking-tight font-sans">
                  {lang === 'en' ? 'MVP Delivery Rate' : 'এমভিপি ডেলিভারি রেট'}
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-mono font-bold text-white">5+ Global</span>
                <span className="text-[10px] sm:text-xs text-gray-500 tracking-tight font-sans">
                  {lang === 'en' ? 'Country Client Base' : 'দেশের ক্লায়েন্ট বেইস'}
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
