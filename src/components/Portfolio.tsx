import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, Monitor, Star, Cpu, ArrowRight, Activity, Search, Sparkles,
  TrendingUp, Wallet, HeartPulse, ShieldCheck, MapPin, Navigation, Flame, BookOpen, AlertTriangle, Plus, Play, RefreshCw, Bell, Power
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  lang: 'en' | 'bn';
  onContactClick: () => void;
}

export default function Portfolio({ lang, onContactClick }: PortfolioProps) {
  const [filter, setFilter] = useState<'all' | 'mobile' | 'web' | 'uiux' | 'custom'>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem>(PORTFOLIO_DATA[0]);
  const [demoState, setDemoState] = useState<string>('idle'); // idle | loading | active
  const [cartCount, setCartCount] = useState<number>(0);
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'checking' | 'success'>('idle');

  // FinTech Wallet State (port-1)
  const [walletBalance, setWalletBalance] = useState<number>(1240.50);
  const [finTechStatus, setFinTechStatus] = useState<'idle' | 'funding' | 'success'>('idle');

  // Smart Health IoT State (port-3)
  const [heartRate, setHeartRate] = useState<number>(74);
  const [healthStatus, setHealthStatus] = useState<'normal' | 'crisis' | 'dispatched'>('normal');

  // Zen Meditation state (port-4)
  const [zenState, setZenState] = useState<'idle' | 'inhale' | 'exhale' | 'done'>('idle');
  const [zenStreak, setZenStreak] = useState<number>(12);
  const [breathCount, setBreathCount] = useState<number>(0);

  // Sheba Courier state (port-5)
  const [riderDistance, setRiderDistance] = useState<number>(2.4);
  const [deliveryState, setDeliveryState] = useState<'idle' | 'transit' | 'delivered'>('idle');

  // BariChai state (port-6)
  const [billPaid, setBillPaid] = useState<boolean>(false);
  const [activeUnit, setActiveUnit] = useState<string>('Flat 3A');

  // AgroSafe state (port-7)
  const [temp, setTemp] = useState<number>(2.8);
  const [hvacActive, setHvacActive] = useState<boolean>(false);

  // EdTech state (port-8)
  const [edTechXP, setEdTechXP] = useState<number>(120);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [quizStatus, setQuizStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const categories = [
    { id: 'all', label: 'All Projects', labelBn: 'সকল প্রজেক্ট' },
    { id: 'mobile', label: 'Mobile Apps', labelBn: 'মোবাইল অ্যাপস' },
    { id: 'web', label: 'Web Solutions', labelBn: 'ওয়েব সল্যুশনস' },
    { id: 'uiux', label: 'UI/UX Design', labelBn: 'ইউআই/ইউএক্স' },
    { id: 'custom', label: 'Custom Systems', labelBn: 'কাস্টম সিস্টেমস' }
  ];

  const filteredItems = PORTFOLIO_DATA.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const simulateDemoAction = () => {
    setDemoState('loading');
    setTimeout(() => {
      setDemoState('active');
    }, 1200);
  };

  const handleItemSelect = (item: PortfolioItem) => {
    setActiveItem(item);
    setDemoState('idle');
  };

  return (
    <section id="portfolio" className="relative py-24 border-t border-gray-900/50 bg-[#090d14] z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/25 border border-blue-500/20 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400 font-semibold" style={{ contentVisibility: 'auto' }}>
                {lang === 'en' ? 'OUR WORK IN ACTION' : 'সাফল্যের কিছু গল্প'}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              PORTFOLIO
            </h2>
          </div>

          {/* Localized Category Filters */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-1 bg-[#0c121e] p-1.5 rounded-lg border border-gray-800/80">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors duration-150 cursor-pointer ${
                  filter === cat.id
                    ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-400/10'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {lang === 'en' ? cat.label : cat.labelBn}
              </button>
            ))}
          </div>
        </div>

        {/* Master Details: Interactive Mockup Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT: Project List View for filtering/clicking */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>{lang === 'en' ? 'Select Project to Tour' : 'প্রজেক্ট সিলেক্ট করুন'}</span>
              <span className="text-emerald-400">({filteredItems.length} found)</span>
            </div>

            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const isActive = activeItem.id === item.id;
                  return (
                    <motion.div
                      layout
                      key={item.id}
                      onClick={() => handleItemSelect(item)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
                        isActive
                          ? 'bg-[#101724] border-emerald-500/40 shadow-lg'
                          : 'bg-[#0b0f17] border-slate-800/80 hover:border-slate-700/80 hover:bg-[#0c121e]'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <span className={`inline-block text-[9px] font-mono tracking-wider font-semibold uppercase px-2 py-0.5 rounded-full mb-2 ${
                            item.category === 'mobile' ? 'bg-emerald-500/10 text-emerald-400' :
                            item.category === 'web' ? 'bg-blue-500/10 text-blue-400' :
                            item.category === 'uiux' ? 'bg-purple-500/10 text-purple-400' : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {item.category.toUpperCase()}
                          </span>
                          <h4 className="font-sans font-bold text-sm sm:text-base text-white">
                            {lang === 'en' ? item.title : item.titleBn}
                          </h4>
                          <p className="font-sans text-xs text-gray-400 mt-1 line-clamp-1">
                            {lang === 'en' ? item.description : item.descriptionBn}
                          </p>
                        </div>
                        
                        <div className={`p-2 rounded-lg bg-stone-900 border ${isActive ? 'border-emerald-500/30' : 'border-gray-800'}`}>
                          {item.deviceMockup === 'phone' ? (
                            <Smartphone className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-gray-500'}`} />
                          ) : (
                            <Monitor className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-gray-500'}`} />
                          )}
                        </div>
                      </div>

                      {/* Display key metrics directly! */}
                      {isActive && item.stats && (
                        <div className="mt-3.5 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-3">
                          {item.stats.map((st, sidx) => (
                            <div key={sidx} className="bg-black/40 px-2 py-1 rounded">
                              <span className="block text-[11px] font-bold text-emerald-400 font-mono">{st.value}</span>
                              <span className="text-[9px] text-gray-500 font-sans tracking-tight">{st.label}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: High-fidelity Live Device Simulator for the Active Project */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-gradient-to-b from-[#0c1322] to-[#080d15] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between flex-1 relative overflow-hidden">
              
              {/* High tech visual border background light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
              
              {/* Header inside simulation box */}
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-gray-800/80 pb-4 mb-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span className="text-white font-sans font-bold text-lg select-text">
                      {lang === 'en' ? activeItem.title : activeItem.titleBn}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 select-text">
                    Core Category Engine: {activeItem.category.toUpperCase()} SOLUTIONS
                  </span>
                </div>

                <div className="flex items-center space-x-1 bg-black/40 px-3 py-1.5 rounded-md border border-gray-800 text-xs">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse mr-1" />
                  <span className="font-mono text-[10px] text-gray-400 font-semibold uppercase">SECURED ACTIVE DEMO</span>
                </div>
              </div>

              {/* Central interactive Area: Smartphone or Browser Mockup rendering custom layout */}
              <div className="flex-1 flex items-center justify-center p-4 bg-black/20 rounded-xl border border-gray-800/40 min-h-[280px]">
                {activeItem.deviceMockup === 'phone' ? (
                  /* Standard smartphone Mockup frame */
                  <div className="w-[180px] h-[310px] bg-[#0c121e] border-[3.5px] border-slate-800/90 rounded-[28px] p-2 relative shadow-[0_0_35px_rgba(16,185,129,0.12)] flex flex-col justify-between transition-all duration-300 ring-1 ring-white/5 hover:border-emerald-500/20">
                    {/* Notch */}
                    <div className="w-12 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-center relative">
                      <div className="w-1 h-1 rounded-full bg-blue-500" />
                      <div className="absolute right-3.5 w-[3px] h-[3px] rounded-full bg-gray-800" />
                    </div>

                    <div className="flex-1 rounded-[18px] bg-slate-950 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:8px_8px] overflow-hidden relative p-2.5 flex flex-col justify-between border border-white/5 select-none" style={{ contentVisibility: 'auto' }}>
                      {/* Subtle scanner laser sweeping effect line */}
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent animate-[bounce_3s_infinite]" />
                      
                      <div className="flex justify-between items-center mb-1 relative z-10">
                        <span className="text-[7px] font-mono text-gray-500">09:41</span>
                        <div className="flex items-center gap-1">
                          <span className="text-[5px] font-mono text-gray-600">LTE</span>
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                      </div>

                      {/* Display custom simulated action state based on active selected item */}
                      {activeItem.id === 'port-1' ? (
                        /* port-1: Rifah FinTech App Wallet Simulator */
                        <div className="flex-1 flex flex-col justify-between h-full py-1 text-left">
                          <div className="space-y-2">
                            <div className="text-[7px] font-mono text-gray-500 uppercase tracking-wider">{lang === 'en' ? 'RIFAH FINTECH' : 'রিফাহ ফিনটেক'}</div>
                            <div className="bg-[#0b101c] p-2 rounded-xl border border-gray-800">
                              <span className="text-[6.5px] text-emerald-400 block font-mono">💵 {lang === 'en' ? 'Available Wallet' : 'ব্যালেন্স'}</span>
                              <span className="text-xs font-bold text-white tracking-tight font-sans">${walletBalance.toFixed(2)}</span>
                            </div>
                            
                            {finTechStatus === 'idle' && (
                              <div className="bg-[#0a0f19] border border-gray-800 rounded-lg p-1.5 flex items-center justify-between">
                                <span className="text-[6px] text-gray-400">{lang === 'en' ? 'Deposit Instantly' : 'ইনস্ট্যান্ট ডিপোজিট'}</span>
                                <button 
                                  onClick={() => {
                                    setFinTechStatus('funding');
                                    setTimeout(() => {
                                      setWalletBalance(b => b + 250);
                                      setFinTechStatus('success');
                                    }, 1200);
                                  }} 
                                  className="p-1 px-1.5 text-[6px] font-bold bg-emerald-400 text-black hover:bg-emerald-300 transition-colors rounded block shrink-0"
                                >
                                  +$250
                                </button>
                              </div>
                            )}

                            {finTechStatus === 'funding' && (
                              <div className="text-center py-2">
                                <div className="w-3 h-3 border border-emerald-400 border-t-transparent animate-spin rounded-full mx-auto" />
                                <span className="text-[6px] text-gray-500 block mt-1 font-mono uppercase tracking-widest">{lang === 'en' ? 'ENCRYPTING VENTURE...' : 'এনক্রিপ্টিং ট্রানজেকশন...'}</span>
                              </div>
                            )}

                            {finTechStatus === 'success' && (
                              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-1 text-center">
                                <span className="text-[6.5px] text-emerald-400 font-bold block">✓ {lang === 'en' ? 'CREDIT REPLICATION SUCCESS' : 'ডিপোজিট সফল সম্পন্ন'}</span>
                                <button 
                                  onClick={() => setFinTechStatus('idle')} 
                                  className="text-[6px] text-gray-400 hover:text-white underline mt-0.5"
                                >
                                  {lang === 'en' ? 'Dismiss' : 'ঠিক আছে'}
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="border-t border-gray-900 pt-1 flex justify-between items-center text-[6px] font-mono text-gray-500 mt-auto">
                            <span>{lang === 'en' ? 'BIOMETRIC SECURED' : 'বায়োমেট্রিক সুরক্ষিত'}</span>
                            <TrendingUp className="w-3 h-3 text-emerald-400" />
                          </div>
                        </div>
                      ) : activeItem.id === 'port-4' ? (
                        /* port-4: Zen Meditation Mind Exercises */
                        <div className="flex-1 flex flex-col justify-between h-full py-1 text-center">
                          <div>
                            <div className="text-[7px] font-mono text-gray-500 uppercase tracking-widest">{lang === 'en' ? 'ZEN COMPANION' : 'জেন কম্প্যানিয়ন'}</div>
                            <div className="mt-1 flex justify-center gap-1.5 items-center">
                              <span className="text-[6px] font-semibold bg-purple-950/40 border border-purple-500/20 px-1 py-0.5 rounded text-purple-300">
                                🔥 {zenStreak}d {lang === 'en' ? 'Streak' : 'দিন'}
                              </span>
                              <span className="text-[6px] font-semibold bg-emerald-950/40 border border-emerald-500/20 px-1 py-0.5 rounded text-emerald-300">
                                🍃 {breathCount} {lang === 'en' ? 'Breaths' : 'নিশ্বাস'}
                              </span>
                            </div>
                          </div>

                          <div className="my-auto flex flex-col items-center justify-center min-h-[50px]">
                            {zenState === 'idle' && (
                              <button
                                onClick={() => {
                                  setZenState('inhale');
                                  setTimeout(() => {
                                    setZenState('exhale');
                                    setTimeout(() => {
                                      setZenState('done');
                                      setBreathCount(b => b + 1);
                                      setZenStreak(s => s + 1);
                                    }, 1500);
                                  }, 1500);
                                }}
                                className="w-11 h-11 rounded-full bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 text-[6.5px] tracking-wider uppercase font-extrabold cursor-pointer transition-all duration-300"
                              >
                                {lang === 'en' ? 'BREATH' : 'শুরু'}
                              </button>
                            )}

                            {zenState === 'inhale' && (
                              <div className="text-center">
                                <div className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 animate-ping mx-auto" />
                                <span className="text-[7.5px] font-mono text-purple-300 uppercase tracking-wider block mt-1">
                                  {lang === 'en' ? 'Inhale...' : 'নিশ্বাস নিন...'}
                                </span>
                              </div>
                            )}

                            {zenState === 'exhale' && (
                              <div className="text-center">
                                <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500/40 animate-pulse mx-auto" />
                                <span className="text-[7.5px] font-mono text-teal-300 uppercase tracking-wider block mt-1">
                                  {lang === 'en' ? 'Exhale...' : 'নিশ্বাস ছাড়ুন...'}
                                </span>
                              </div>
                            )}

                            {zenState === 'done' && (
                              <div className="space-y-1">
                                <span className="text-[7.5px] font-sans font-black text-emerald-400 uppercase tracking-wide block">🧘 {lang === 'en' ? 'CALM OBTAINED' : 'শান্তি অর্জিত'}</span>
                                <button
                                  onClick={() => setZenState('idle')}
                                  className="text-[5.5px] text-gray-500 hover:text-white underline"
                                >
                                  {lang === 'en' ? 'Breath Again' : 'আবার করুন'}
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="text-[6px] font-mono text-gray-600 mt-auto leading-none uppercase">
                            {lang === 'en' ? 'AMBIENT SOUND ACTIVE' : 'সাউন্ড সক্রিয়'}
                          </div>
                        </div>
                      ) : activeItem.id === 'port-5' ? (
                        /* port-5: Sheba Courier Transit Tracker */
                        <div className="flex-1 flex flex-col justify-between h-full py-1 text-left">
                          <div>
                            <div className="text-[7px] font-mono text-gray-500 uppercase tracking-widest">{lang === 'en' ? 'SHEBA DISPATCH' : 'সেবা ডিসপ্যাচ'}</div>
                            
                            {deliveryState === 'idle' && (
                              <div className="mt-2 space-y-1.5">
                                <div className="bg-[#0b101c] border border-gray-800 p-1.5 rounded-lg flex items-center justify-between">
                                  <div>
                                    <span className="text-[7px] font-bold text-white block">{lang === 'en' ? 'Order #4892' : 'অর্ডার #৪৮৯২'}</span>
                                    <span className="text-[5px] text-gray-500 block truncate">{lang === 'en' ? 'Gopalganj Sadar' : 'গোপালগঞ্জ সদর'}</span>
                                  </div>
                                </div>

                                <button
                                  onClick={() => {
                                    setDeliveryState('transit');
                                    setRiderDistance(2.4);
                                    const trackInterval = setInterval(() => {
                                      setRiderDistance(prev => {
                                        if (prev <= 0.4) {
                                          clearInterval(trackInterval);
                                          setDeliveryState('delivered');
                                          return 0;
                                        }
                                        return parseFloat((prev - 0.5).toFixed(1));
                                      });
                                    }, 1000);
                                  }}
                                  className="w-full py-1 text-[6.5px] font-bold text-black bg-emerald-400 hover:bg-emerald-300 rounded text-center transition-colors"
                                >
                                  🚀 {lang === 'en' ? 'Assign Rider' : 'রাইডার পাঠান'}
                                </button>
                              </div>
                            )}

                            {deliveryState === 'transit' && (
                              <div className="mt-1 space-y-2">
                                <div className="bg-[#0b101c] p-1 rounded border border-gray-800 text-[6.5px] font-sans flex items-center justify-between">
                                  <span className="text-gray-400 font-mono">🚙 {lang === 'en' ? 'Rider distance:' : 'রাইডারের দূরত্ব:'}</span>
                                  <span className="text-emerald-400 font-bold font-mono">{riderDistance} KM</span>
                                </div>
                                <div className="h-0.5 bg-gray-950 rounded overflow-hidden relative">
                                  <div 
                                    style={{ width: `${Math.max(0, Math.min(100, ((2.4 - riderDistance)/2.4)*100))}%` }}
                                    className="absolute top-0 bottom-0 left-0 bg-emerald-400 transition-all duration-300" 
                                  />
                                </div>
                                <div className="text-[5.5px] text-gray-500 animate-pulse text-center font-mono">
                                  🛰️ {lang === 'en' ? 'GPS SAT NODE CONNECTED' : 'জিপিস ট্র্যাক হচ্ছে'}
                                </div>
                              </div>
                            )}

                            {deliveryState === 'delivered' && (
                              <div className="mt-1 text-center p-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg space-y-0.5">
                                <span className="text-[7.5px] font-sans font-black text-emerald-400 uppercase tracking-wider block">🎉 {lang === 'en' ? 'SHIPPED DONE !' : 'ডেলিভারি সফল !'}</span>
                                <button
                                  onClick={() => setDeliveryState('idle')}
                                  className="text-[5.5px] text-gray-400 hover:text-white underline mx-auto block"
                                >
                                  {lang === 'en' ? 'Reset State' : 'পুনরায় ট্র্যাকিং'}
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="text-[6px] font-mono text-gray-600 mt-auto uppercase">
                            {lang === 'en' ? 'AUTO MATCH DISPATCH' : 'অটো ম্যাচ ক্যাব'}
                          </div>
                        </div>
                      ) : activeItem.id === 'port-8' ? (
                        /* port-8: Rifah EdTech Adaptive Learning */
                        <div className="flex-1 flex flex-col justify-between h-full py-1 text-left">
                          <div>
                            <div className="text-[7px] font-mono text-gray-500 uppercase tracking-wider">{lang === 'en' ? 'RIFAH EDTECH' : 'রিফাহ এডটেক'}</div>
                            
                            <div className="mt-1.5 bg-[#0b101c] border border-gray-850 p-1.5 rounded-lg">
                              <div className="flex justify-between items-center mb-0.5">
                                <span className="text-[5.5px] text-purple-400 font-bold uppercase tracking-widest">{lang === 'en' ? 'QUIZ MODULE' : 'টেস্ট মডিউল'}</span>
                                <span className="text-[5px] font-mono text-gray-500">💡 +10 XP</span>
                              </div>
                              <p className="text-[6.5px] font-bold text-gray-200 leading-tight">
                                {lang === 'en' ? 'Which component mounts full state triggers?' : 'কোন কম্পোনেন্ট স্টেট ট্রিগার মাউন্ট করে?'}
                              </p>

                              {quizStatus === 'idle' && (
                                <div className="grid grid-cols-2 gap-1 mt-1.5">
                                  <button
                                    onClick={() => setQuizStatus('wrong')}
                                    className="p-1 text-[5px] text-gray-400 bg-[#070c14] border border-gray-800 hover:border-gray-700 hover:bg-slate-800 rounded text-center transition truncate"
                                  >
                                    props.ref
                                  </button>
                                  <button
                                    onClick={() => {
                                      setQuizStatus('correct');
                                      setEdTechXP(x => x + 10);
                                    }}
                                    className="p-1 text-[5px] text-gray-400 bg-[#070c14] border border-gray-800 hover:border-gray-700 hover:bg-slate-800 rounded text-center transition truncate"
                                  >
                                    useEffect
                                  </button>
                                </div>
                              )}

                              {quizStatus === 'correct' && (
                                <div className="mt-1.5 text-center p-1 bg-emerald-500/10 border border-emerald-500/20 rounded">
                                  <span className="text-[6px] text-emerald-400 font-bold">✓ {lang === 'en' ? 'CORRECT ! +10 XP' : 'সঠিক! +১০ এক্সপি'}</span>
                                  <button
                                    onClick={() => setQuizStatus('idle')}
                                    className="text-[5px] text-gray-550 hover:text-white underline block mx-auto mt-0.5"
                                  >
                                    {lang === 'en' ? 'Dismiss' : 'ঠিক আছে'}
                                  </button>
                                </div>
                              )}

                              {quizStatus === 'wrong' && (
                                <div className="mt-1.5 text-center p-1 bg-red-500/10 border border-red-500/20 rounded">
                                  <span className="text-[6px] text-red-400 font-bold">❌ {lang === 'en' ? 'WRONG CHOICE' : 'মিথ্যা উত্তর'}</span>
                                  <button
                                    onClick={() => setQuizStatus('idle')}
                                    className="text-[5px] text-gray-550 hover:text-white underline block mx-auto mt-0.5"
                                  >
                                    {lang === 'en' ? 'Try Again' : 'আবার চেষ্টা'}
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="border-t border-gray-900 pt-1 mt-1.5 flex justify-between items-center text-[6px] font-mono text-gray-500">
                            <span>{lang === 'en' ? 'SCORE MULTIPLIER' : 'স্কোর মাল্টিপ্লায়ার'}</span>
                            <span className="text-emerald-400 font-bold">XP: {edTechXP}</span>
                          </div>
                        </div>
                      ) : (
                        /* Standard default general terminal simulator fallback */
                        <div className="flex-1 flex flex-col justify-between">
                          {demoState === 'idle' && (
                            <div className="my-auto text-center space-y-2">
                              <InteractiveAppLogo category={activeItem.category} />
                              <div className="text-[9px] text-white font-bold leading-tight">{lang === 'en' ? 'Click simulation below' : 'সিম্যুলেশন দেখুন'}</div>
                              <div className="text-[7px] text-gray-500 leading-normal">{lang === 'en' ? 'Visual core layout' : 'ইউআই ডেমো'}</div>
                            </div>
                          )}

                          {demoState === 'loading' && (
                            <div className="my-auto text-center py-4">
                              <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                              <span className="text-[7px] text-gray-500 font-mono">ESTABLISHING TELEMETRY...</span>
                            </div>
                          )}

                          {demoState === 'active' && (
                            <div className="my-auto space-y-2 flex flex-col justify-center items-center">
                              <div className="p-1 px-2 rounded-full bg-emerald-500/20 text-emerald-400 text-[8px] font-mono font-bold animate-pulse">
                                SIMULATOR ONLINE
                              </div>
                              <p className="text-[9px] text-gray-300 font-sans text-center px-1">
                                {lang === 'en' ? 'User transaction authenticated securely' : 'ইউজার ট্রানজেকশন সফলভাবে সম্পন্ন !'}
                              </p>
                              <div className="w-full bg-emerald-500/10 p-1.5 rounded border border-emerald-400/20 text-[6px] font-mono text-emerald-400">
                                ID: txn_rf_93402
                              </div>
                            </div>
                          )}

                          <button
                            onClick={simulateDemoAction}
                            disabled={demoState === 'loading'}
                            className="w-full py-1 text-[8px] font-bold tracking-wider text-black bg-emerald-400 hover:bg-emerald-300 rounded cursor-pointer text-center select-none"
                          >
                            {demoState === 'active' ? (lang === 'en' ? 'Reset Simulator' : 'পুনরায় শুরু') : (lang === 'en' ? 'Run Action' : 'সিম্যুলেটর চালান')}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Standard Laptop/Browser Mockup frame */
                  <div className="w-full max-w-[420px] bg-slate-900 border-t-[14px] border-x-[5px] border-b-[5px] border-slate-800/90 rounded-lg shadow-[0_0_35px_rgba(59,130,246,0.08)] hover:shadow-[0_0_45px_rgba(16,185,129,0.14)] transition-all duration-300 overflow-hidden flex flex-col border border-white/5 relative">
                    {/* Fake Browser Top URL bar */}
                    <div className="bg-[#0b0f16] px-2.5 py-1.5 flex items-center space-x-2 border-b border-gray-800">
                      <div className="flex space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/85" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
                      </div>
                      <div className="flex-1 bg-slate-950 rounded text-[7px] text-gray-400 px-3 py-0.5 font-mono text-center truncate relative overflow-hidden">
                        https://rifahsoftware.house/showcase/{activeItem.id}
                        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-slate-950 to-transparent pointer-events-none" />
                      </div>
                    </div>

                    {/* Simulating Browser internal screen */}
                    <div className="p-3 bg-slate-950 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:10px_10px] h-[190px] flex flex-col justify-between overflow-hidden relative select-none" style={{ contentVisibility: 'auto' }}>
                      {/* Subtle scanner laser sweeping effect line */}
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent animate-[bounce_4s_infinite]" />
                      {activeItem.id === 'port-2' ? (
                        /* Custom High-Fidelity E-Commerce Interactive Storefront for BazaarHub */
                        <div className="flex-1 flex flex-col justify-between h-full">
                          
                          {/* Storefront Mini Header */}
                          <div className="flex justify-between items-center border-b border-gray-900 pb-1 mb-1">
                            <div className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-[7.5px] font-sans font-black text-white tracking-wider">BAZAARHUB</span>
                            </div>
                            <div className="flex items-center gap-1 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                              <span className="text-[7px] text-emerald-400 font-mono">🛒 {lang === 'en' ? 'Bag' : 'কার্ট'}: {cartCount}</span>
                            </div>
                          </div>

                          {checkoutStatus === 'idle' && (
                            <div className="flex-1 flex flex-col justify-between">
                              {/* Product List Grid */}
                              <div className="grid grid-cols-2 gap-2 my-auto">
                                
                                {/* Product 1 */}
                                <div className="bg-[#0b101c] border border-gray-800/80 p-1 px-2 rounded-lg flex flex-col justify-between hover:border-emerald-500/25 transition">
                                  <div className="flex justify-between items-start gap-1">
                                    <div className="min-w-0">
                                      <div className="text-[8px] font-bold text-white uppercase tracking-tight truncate">Wave Earbuds</div>
                                      <p className="text-[6px] text-gray-500 truncate">{lang === 'en' ? 'Smart Pods' : 'স্মার্ট পডস'}</p>
                                    </div>
                                    <span className="text-[7px] font-mono text-emerald-400 font-bold shrink-0">$49</span>
                                  </div>
                                  <div className="flex justify-between items-center mt-1">
                                    <div className="flex items-center text-yellow-500 text-[6px]">
                                      <Star className="w-1.5 h-1.5 fill-current" />
                                      <span className="ml-0.5 font-bold">4.8</span>
                                    </div>
                                    <button
                                      onClick={() => setCartCount(c => c + 1)}
                                      className="p-0.5 px-1.5 bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-bold text-[6px] rounded leading-none transition-colors"
                                    >
                                      + {lang === 'en' ? 'Add' : 'যোগ'}
                                    </button>
                                  </div>
                                </div>

                                {/* Product 2 */}
                                <div className="bg-[#0b101c] border border-gray-800/80 p-1 px-2 rounded-lg flex flex-col justify-between hover:border-emerald-500/25 transition">
                                  <div className="flex justify-between items-start gap-1">
                                    <div className="min-w-0">
                                      <div className="text-[8px] font-bold text-white uppercase tracking-tight truncate">Neo Watch</div>
                                      <p className="text-[6px] text-gray-500 truncate">{lang === 'en' ? 'Titanium Edition' : 'টাইটানিয়াম ক্ল্যাসিক'}</p>
                                    </div>
                                    <span className="text-[7px] font-mono text-emerald-400 font-bold shrink-0">$129</span>
                                  </div>
                                  <div className="flex justify-between items-center mt-1">
                                    <div className="flex items-center text-yellow-500 text-[6px]">
                                      <Star className="w-1.5 h-1.5 fill-current" />
                                      <span className="ml-0.5 font-bold">4.9</span>
                                    </div>
                                    <button
                                      onClick={() => setCartCount(c => c + 1)}
                                      className="p-0.5 px-1.5 bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-bold text-[6px] rounded leading-none transition-colors"
                                    >
                                      + {lang === 'en' ? 'Add' : 'যোগ'}
                                    </button>
                                  </div>
                                </div>

                              </div>

                              {/* Cart Footer Call to Action */}
                              <div className="border-t border-gray-900 pt-1 mt-1 flex justify-between items-center">
                                <span className="text-[6px] text-gray-500 font-mono">
                                  {lang === 'en' ? 'HEADLESS LIVE DEMO' : 'লাইভ কমার্স ডেমো'}
                                </span>
                                {cartCount > 0 ? (
                                  <button
                                    onClick={() => {
                                      setCheckoutStatus('checking');
                                      setTimeout(() => {
                                        setCheckoutStatus('success');
                                      }, 1500);
                                    }}
                                    className="px-2 py-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-bold text-[6.5px] rounded shadow-lg animate-pulse"
                                  >
                                    ⚡ {lang === 'en' ? 'Checkout' : 'অর্ডার করুন'}
                                  </button>
                                ) : (
                                  <span className="text-[6.5px] text-gray-500 italic pb-0.5">
                                    {lang === 'en' ? 'Add items to checkout' : 'অর্ডারের জন্য পণ্য যোগ করুন'}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {checkoutStatus === 'checking' && (
                            <div className="flex-1 flex flex-col justify-center items-center py-2 text-center my-auto">
                              <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mb-1.5" />
                              <div className="text-[8px] text-emerald-400 font-mono tracking-widest uppercase font-bold animate-pulse">
                                {lang === 'en' ? 'SECURE GATEWAY...' : 'পেমেন্ট গেটওয়ে...'}
                              </div>
                              <p className="text-[6px] text-gray-500 mt-1">
                                {lang === 'en' ? 'Verifying payment nodes and checkout assets' : 'এসএসএল এনক্রিপ্টেড পেমেন্ট ভল্ট চেক করা হচ্ছে'}
                              </p>
                            </div>
                          )}

                          {checkoutStatus === 'success' && (
                            <div className="flex-1 flex flex-col justify-center items-center py-1 text-center my-auto">
                              <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-1 font-bold text-[8px]">
                                ✓
                              </div>
                              <div className="text-[8px] text-emerald-400 font-bold uppercase tracking-wide">
                                {lang === 'en' ? 'ORDER PLACED SUCCESSFULLY !' : 'অর্ডার সফল সম্পন্ন !'}
                              </div>
                              <p className="text-[6px] text-gray-400 mt-0.5 max-w-[160px] leading-tight">
                                {lang === 'en' 
                                  ? 'Virtual invoice: hash_rf_8390. Dispatched.' 
                                  : 'ভার্চুয়াল ইনভয়েস: hash_rf_8390। কনফার্মেশন পাঠানো হয়েছে।'}
                              </p>
                              <button
                                onClick={() => {
                                  setCheckoutStatus('idle');
                                  setCartCount(0);
                                }}
                                className="mt-1.5 px-1.5 py-0.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 font-semibold text-[6px] rounded transition cursor-pointer"
                              >
                                ⟲ {lang === 'en' ? 'Shop Again' : 'পুনরায় শপিং'}
                              </button>
                            </div>
                          )}

                        </div>
                      ) : activeItem.id === 'port-3' ? (
                        /* port-3: Smart Health IoT Telemetry Control Panel */
                        <div className="flex-1 flex flex-col justify-between h-full text-left">
                          <div className="flex justify-between items-center border-b border-gray-900 pb-1 mb-1">
                            <div className="flex items-center gap-1">
                              <HeartPulse className="w-3 h-3 text-red-500 animate-pulse" />
                              <span className="text-[7.5px] font-sans font-black text-white tracking-widest uppercase">SMARTHEALTH CONTROLS</span>
                            </div>
                            <span className="text-[6px] font-mono text-gray-500">{lang === 'en' ? 'AUTO-DISPATCH ACTIVE' : 'অটো ডিসপ্যাচ সক্রিয়'}</span>
                          </div>

                          <div className="grid grid-cols-12 gap-2 my-auto">
                            {/* Heart rate monitor reading */}
                            <div className="col-span-7 bg-[#0b101c] border border-[#1b253b] p-1.5 rounded-lg flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start">
                                  <div>
                                    <span className="text-[5.5px] text-gray-500 uppercase tracking-widest block">{lang === 'en' ? 'LIVE PULSE RATE' : 'লাইভ পালস রেট'}</span>
                                    <div className="flex items-baseline gap-0.5 mt-0.5">
                                      <span className={`text-base font-bold font-mono ${healthStatus === 'crisis' ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
                                        {heartRate}
                                      </span>
                                      <span className="text-[6px] text-gray-500 font-mono">BPM</span>
                                    </div>
                                  </div>
                                  <HeartPulse className={`w-3.5 h-3.5 ${healthStatus === 'crisis' ? 'text-red-500 animate-[ping_0.6s_infinite]' : 'text-emerald-400 animate-pulse'}`} />
                                </div>

                                {/* Animated live custom EKG Telemetry Line */}
                                <div className="h-4 overflow-hidden relative mt-1 bg-black/40 border border-slate-900 rounded flex items-center">
                                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path 
                                      d="M 0 8 L 25 8 L 30 3 L 35 13 L 40 8 L 48 8 L 51 0 L 56 16 L 61 8 L 65 8 L 100 8" 
                                      stroke={healthStatus === 'crisis' ? '#ef4444' : '#10b981'} 
                                      strokeWidth="1.2"
                                      className={`${healthStatus === 'crisis' ? 'animate-[pulseEKG_0.5s_linear_infinite]' : 'animate-[pulseEKG_1.5s_linear_infinite]'}`}
                                      strokeDasharray="40"
                                      strokeDashoffset="40"
                                    />
                                  </svg>
                                </div>
                              </div>
                              
                              <div className="text-[5.5px] text-gray-400 mt-1 truncate">
                                {healthStatus === 'normal' && (lang === 'en' ? '🟢 Metric Steady: Normal sinus' : '🟢 সইনুস রিদম: স্বাভাবিক')}
                                {healthStatus === 'crisis' && (lang === 'en' ? '⚠️ CRITICAL ANOMALY ALERT!' : '⚠️ অস্বাভাবিক পালস রেট!')}
                                {healthStatus === 'dispatched' && (lang === 'en' ? '🚑 Ambulance Squad en route!' : '🚑 এম্বুলেন্স রওনা হয়েছে!')}
                              </div>
                            </div>

                            {/* Control console */}
                            <div className="col-span-5 flex flex-col justify-between space-y-1 bg-[#090e18] p-1 border border-gray-800 rounded-lg">
                              {healthStatus === 'normal' && (
                                <button
                                  onClick={() => {
                                    setHealthStatus('crisis');
                                    setHeartRate(142);
                                  }}
                                  className="w-full py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-500/10 rounded font-bold text-[6.5px] transition cursor-pointer"
                                >
                                  🔴 {lang === 'en' ? 'Trigger Spike' : 'ক্রাইসিস ট্রিপ'}
                                </button>
                              )}

                              {healthStatus === 'crisis' && (
                                <button
                                  onClick={() => {
                                    setHealthStatus('dispatched');
                                    setHeartRate(82);
                                  }}
                                  className="w-full py-1.5 bg-emerald-400 text-black hover:bg-emerald-300 rounded font-black text-[6.5px] animate-pulse transition cursor-pointer"
                                >
                                  ⚡ {lang === 'en' ? 'Dispatch Squad' : 'ডাক্তার পাঠান'}
                                </button>
                              )}

                              {healthStatus === 'dispatched' && (
                                <button
                                  onClick={() => {
                                    setHealthStatus('normal');
                                    setHeartRate(74);
                                  }}
                                  className="w-full py-1.5 bg-gray-900 border border-gray-800 hover:bg-gray-800 text-gray-300 rounded font-mono text-[6px] transition cursor-pointer"
                                >
                                  ⟲ {lang === 'en' ? 'Reset Node' : 'রিসেট প্যানেল'}
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="border-t border-gray-900 pt-1 mt-1 flex justify-between items-center text-[5.5px] font-mono text-gray-500">
                            <span>{lang === 'en' ? '50+ HOSPITALS CONNECTED PLATFORM' : '৫০+ হাসপাতালের সাথে সংযুক্ত'}</span>
                          </div>
                        </div>
                      ) : activeItem.id === 'port-6' ? (
                        /* port-6: BariChai Tenant billing dashboard */
                        <div className="flex-1 flex flex-col justify-between h-full text-left">
                          <div className="flex justify-between items-center border-b border-gray-900 pb-1 mb-1">
                            <div className="flex items-center gap-1">
                              <span className="text-[7.5px] font-sans font-black text-white tracking-widest uppercase">BARICHAI SYSTEM</span>
                            </div>
                            <span className="text-[6px] font-mono text-gray-500">{activeUnit}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 my-auto">
                            {/* Electricity Sub-meter Card */}
                            <div className="bg-[#0b101c] border border-[#1b253b] p-1 rounded-lg">
                              <span className="text-[6px] text-teal-400 font-mono block">🔌 {lang === 'en' ? 'SUB-METER' : 'সাব-মিটার'}</span>
                              <div className="text-[11px] font-bold text-white tracking-tight mt-0.5">294.2 <span className="text-[6px] text-gray-500 font-mono">kWh</span></div>
                              <div className="text-[5.5px] text-gray-500 mt-0.5 leading-none">
                                {lang === 'en' ? 'Est: ৳2,340' : 'বিল: ২,৩৪০ টাকা'}
                              </div>
                            </div>

                            {/* Rent billing box */}
                            <div className="bg-[#0b101c] border border-[#1b253b] p-1 rounded-lg flex flex-col justify-between">
                              <div>
                                <span className="text-[6px] text-gray-500 block uppercase tracking-wider">{lang === 'en' ? 'RENT DUE' : 'বকেয়া ভাড়া'}</span>
                                <div className="text-[9px] font-mono font-bold text-white">৳16,500</div>
                              </div>

                              <div>
                                {billPaid ? (
                                  <div className="text-[5.5px] text-emerald-400 font-bold bg-emerald-400/10 border border-emerald-400/20 rounded px-0.5 text-center leading-none py-0.5">
                                    ✓ {lang === 'en' ? 'FULLY PAID' : 'পরিশোধিত'}
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setBillPaid(true)}
                                    className="w-full py-0.5 text-[5.5px] font-bold text-black bg-emerald-400 hover:bg-emerald-300 rounded text-center transition cursor-pointer"
                                  >
                                    💸 {lang === 'en' ? 'bKash Rent' : 'ভাড়া পরিশোধ'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="border-t border-gray-900 pt-1 mt-1 flex justify-between items-center text-[5.5px] font-mono text-gray-500">
                            <span>{lang === 'en' ? '8,500+ APARTMENTS SECURE SaaS' : '৮,৫০০+ এপার্টমেন্ট SaaS'}</span>
                            {billPaid && (
                              <button onClick={() => setBillPaid(false)} className="text-gray-550 hover:text-white underline text-[5px] cursor-pointer">
                                {lang === 'en' ? 'Reset' : 'রিসেট'}
                              </button>
                            )}
                          </div>
                        </div>
                      ) : activeItem.id === 'port-7' ? (
                        /* port-7: AgroSafe Enterprise Coldchain IoT Telemetry */
                        <div className="flex-1 flex flex-col justify-between h-full text-left">
                          <div className="flex justify-between items-center border-b border-gray-900 pb-1 mb-1">
                            <div className="flex items-center gap-1">
                              <Cpu className="w-3 h-3 text-teal-400 animate-pulse" />
                              <span className="text-[7.5px] font-sans font-black text-white tracking-widest uppercase">AGROSAFE STORAGE</span>
                            </div>
                            <span className="text-[6px] font-mono text-gray-500">ZONE_REP_A</span>
                          </div>

                          <div className="grid grid-cols-12 gap-2 my-auto">
                            {/* Temperature output */}
                            <div className="col-span-7 bg-[#0b101c] border border-[#1b253b] p-1.5 rounded-lg flex flex-col justify-between">
                              <div>
                                <span className="text-[5.5px] text-gray-500 uppercase tracking-widest block">{lang === 'en' ? 'ZONE TEMP' : 'জোনের তাপমাত্রা'}</span>
                                <span className={`text-base font-bold font-mono tracking-tight block mt-0.5 ${temp > 4 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
                                  {temp}°C
                                </span>
                              </div>
                              
                              <div className="text-[5.5px] text-gray-400 truncate">
                                {temp <= 3 ? (lang === 'en' ? '🟢 Healthy: Temp steady' : '🟢 তাপমাত্রা স্টেবল') : (lang === 'en' ? '⚠️ SPOILAGE RISK ALERT!' : '⚠️ তাপমাত্রা অতিক্রম!')}
                              </div>
                            </div>

                            {/* Temperature controls */}
                            <div className="col-span-5 flex flex-col justify-between space-y-1 bg-[#090e18] p-1 border border-gray-800 rounded-lg">
                              {temp <= 3 ? (
                                <button
                                  onClick={() => setTemp(6.8)}
                                  className="w-full py-1.5 bg-yellow-600/20 text-yellow-400 hover:bg-yellow-600/30 border border-yellow-500/10 rounded font-bold text-[6.5px] transition cursor-pointer"
                                >
                                  🔥 {lang === 'en' ? 'Heat Spike' : 'তাপমাত্রা বৃদ্ধি'}
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setHvacActive(true);
                                    setTimeout(() => {
                                      setTemp(2.2);
                                      setHvacActive(false);
                                    }, 1000);
                                  }}
                                  disabled={hvacActive}
                                  className="w-full py-1.5 bg-emerald-400 text-black hover:bg-emerald-300 disabled:bg-gray-900 disabled:text-gray-500 rounded font-black text-[6.5px] animate-pulse transition cursor-pointer"
                                >
                                  {hvacActive ? (lang === 'en' ? 'COOLING...' : 'কুলিং...') : (lang === 'en' ? 'Start HVAC' : 'এইচভিএসি চালু')}
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="border-t border-gray-900 pt-1 mt-1 flex justify-between items-center text-[5.5px] font-mono text-gray-500">
                            <span>{lang === 'en' ? '340+ ONLINE THERMO NODES' : '৩৪০+ রিমোট নোড সক্রিয়'}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col justify-between h-full">
                          <div className="flex justify-between items-center text-[7px] text-gray-400 select-none">
                            <span>GLOBAL GATEWAY TERMINAL</span>
                            <span className="text-emerald-400">SSL ENCRYPTED</span>
                          </div>

                          {demoState === 'idle' && (
                            <div className="my-auto grid grid-cols-12 gap-3 items-center">
                              <div className="col-span-4 text-center">
                                <InteractiveAppLogo category={activeItem.category} />
                              </div>
                              <div className="col-span-8 text-left space-y-1">
                                <div className="text-[10px] text-white font-bold">{lang === 'en' ? 'Enterprise Core Hub' : 'এন্টারপ্রাইজ সল্যুশন'}</div>
                                <p className="text-[8px] text-gray-400 leading-normal">
                                  {lang === 'en' ? 'Highly-optimized database replication nodes.' : 'উচ্চ সুরক্ষিত ক্লাউড রেপ্লিকেশন ডাটাবেস।'}
                                </p>
                              </div>
                            </div>
                          )}

                          {demoState === 'loading' && (
                            <div className="my-auto text-center">
                              <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-1.5" />
                              <span className="text-[7px] text-gray-500 font-mono">DETERMINING ROUTE PERFORMANCE INDEX...</span>
                            </div>
                          )}

                          {demoState === 'active' && (
                            <div className="my-auto text-center space-y-2">
                              <div className="inline-block p-1 px-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-mono leading-none">
                                LATENCY METRICS ACCELERATED | OK
                              </div>
                              <p className="text-[8px] text-gray-300 font-sans px-4">
                                {lang === 'en' ? 'Dynamic replication nodes mapped to APAC-East with <10ms delay.' : 'সফলভাবে ডাটা প্রসেসড এবং স্টোরেজে সংরক্ষিত হয়েছে।'}
                              </p>
                            </div>
                          )}

                          <div className="mt-auto flex justify-between items-center border-t border-gray-900 pt-1.5">
                            <span className="text-[6px] text-gray-600 font-mono">NODE_REP: 4/4 ENCRYPTED</span>
                            <button
                              onClick={simulateDemoAction}
                              disabled={demoState === 'loading'}
                              className="px-2.5 py-1 text-[8px] bg-emerald-400 hover:bg-emerald-300 text-black font-semibold rounded shadow-sm cursor-pointer"
                            >
                              {demoState === 'active' ? (lang === 'en' ? 'Reset API' : 'রিসেট করুন') : (lang === 'en' ? 'Test Route Performance' : 'রুট টেস্ট')}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Showcase metadata details footer */}
              <div className="mt-6 pt-5 border-t border-gray-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans select-text">
                <div className="max-w-md">
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    {lang === 'en' ? activeItem.description : activeItem.descriptionBn}
                  </p>
                </div>
                
                <button
                  onClick={onContactClick}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-gray-300 hover:text-emerald-400 border border-slate-800/80 hover:border-emerald-500/30 font-semibold text-xs rounded transition-colors flex items-center justify-center gap-1 cursor-pointer select-none"
                >
                  <span>{lang === 'en' ? 'Inquire Integration' : 'প্রজেক্ট আলোচনা করুন'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

/* Internal helper: Interactive simple vector app illustration logos */
function InteractiveAppLogo({ category }: { category: string }) {
  if (category === 'mobile') {
    return (
      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400 shadow-md">
        <Smartphone className="w-5 h-5" />
      </div>
    );
  }
  if (category === 'web') {
    return (
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto text-blue-400 shadow-md">
        <Monitor className="w-5 h-5" />
      </div>
    );
  }
  if (category === 'uiux') {
    return (
      <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto text-purple-400 shadow-md">
        <Star className="w-5 h-5 fill-current" />
      </div>
    );
  }
  return (
    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto text-yellow-500 shadow-md">
      <Cpu className="w-5 h-5" />
    </div>
  );
}
