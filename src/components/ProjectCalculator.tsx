import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CALCULATOR_OPTIONS } from '../data';
import { Smartphone, Zap, Monitor, Sparkles, Sliders, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ProjectCalculatorProps {
  lang: 'en' | 'bn';
  onGetQuoteClick: (summaryStr: string) => void;
}

export default function ProjectCalculator({ lang, onGetQuoteClick }: ProjectCalculatorProps) {
  const [platform, setPlatform] = useState<string>('ios_android');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth']);
  const [complexity, setComplexity] = useState<string>('premium');
  
  const [priceEstimate, setPriceEstimate] = useState<number>(1200);
  const [timelineEstimate, setTimelineEstimate] = useState<string>('4-6 Weeks');

  const handleFeatureToggle = (featId: string) => {
    if (selectedFeatures.includes(featId)) {
      setSelectedFeatures(selectedFeatures.filter(id => id !== featId));
    } else {
      setSelectedFeatures([...selectedFeatures, featId]);
    }
  };

  useEffect(() => {
    // Basic calculation model in BDT
    const baseDevCost = 35000;
    
    // Feature costs
    const featuresCostSum = selectedFeatures.reduce((acc, featId) => {
      const featVal = CALCULATOR_OPTIONS.features.find(f => f.id === featId);
      return acc + (featVal ? featVal.basePrice : 0);
    }, 0);

    // Multipliers
    const pMultiplier = CALCULATOR_OPTIONS.platforms.find(p => p.id === platform)?.multiplier || 1.0;
    const cFactor = CALCULATOR_OPTIONS.complexity.find(c => c.id === complexity)?.factor || 1.0;

    // Total
    const finalPrice = Math.round((baseDevCost + featuresCostSum) * pMultiplier * cFactor);
    setPriceEstimate(finalPrice);

    // Timeline estimate base
    const numFeatures = selectedFeatures.length;
    let weeksMin = 3;
    let weeksMax = 5;

    if (platform === 'ios_android') {
      weeksMin += 2;
      weeksMax += 3;
    }
    if (complexity === 'complex') {
      weeksMin += 3;
      weeksMax += 5;
    }
    if (numFeatures > 3) {
      weeksMin += 1;
      weeksMax += 2;
    }

    setTimelineEstimate(`${weeksMin}-${weeksMax} ${lang === 'en' ? 'Weeks' : 'سপ্তাহ'}`);

  }, [platform, selectedFeatures, complexity, lang]);

  const assembleSummaryText = () => {
    const pLabel = CALCULATOR_OPTIONS.platforms.find(p => p.id === platform)?.label || 'Mobile App';
    const cLabel = CALCULATOR_OPTIONS.complexity.find(c => c.id === complexity)?.label || 'Premium';
    const fLabels = selectedFeatures
      .map(fId => CALCULATOR_OPTIONS.features.find(f => f.id === fId)?.label || fId)
      .join(', ');

    return `Platform: ${pLabel}. Complexity: ${cLabel}. Features Selected: [${fLabels}]. Est Price: ৳${priceEstimate.toLocaleString()} BDT. Est Timeline: ${timelineEstimate}.`;
  };

  return (
    <section id="calculator" className="relative py-24 border-t border-gray-900/50 bg-[#070b11] z-10 scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/25 border border-emerald-500/20 rounded-full mb-3" style={{ contentVisibility: 'auto' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
              {lang === 'en' ? 'INSTANT ESTIMATOR' : 'ইনস্ট্যান্ট বাজেট ক্যালকুলেটর'}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            ESTIMATOR
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light">
            {lang === 'en' ? (
              'Plan your next software startup phase. Toggle platforms and custom features to calculate immediate budget ranges transparently.'
            ) : (
              'আপনার পরবর্তী স্টার্টআপ বা আইডিয়ার জন্য আনুমানিক বাজেট ও সময়সীমা তাৎক্ষণিকভাবে নির্ণয় করুন।'
            )}
          </p>
        </div>

        {/* Estimator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT side layout: Interactive toggles and configuration options */}
          <div className="lg:col-span-7 space-y-8 bg-[#0c121e]/80 border border-gray-800 rounded-2xl p-6 sm:p-8">
            
            {/* Step 1: Select Development Platform */}
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                {lang === 'en' ? 'Step 1: Deployment Platform' : 'ধাপ ১: ডেভলপমেন্ট প্ল্যাটফর্ম'}
              </span>
              <h3 className="text-white font-sans font-bold text-base mb-4 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'en' ? 'Select Target Ecosystem' : 'টার্গেট ইকোসিস্টেম সিলেক্ট করুন'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CALCULATOR_OPTIONS.platforms.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      platform === p.id
                        ? 'bg-emerald-950/40 border-emerald-500 text-white'
                        : 'bg-black/30 border-gray-800/80 text-gray-400 hover:border-gray-700/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-1.5 rounded-lg ${platform === p.id ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#0a0e16] text-gray-500'}`}>
                        {p.id === 'web' ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                      </div>
                      <div className="text-left">
                        <span className="block text-xs font-bold">{lang === 'en' ? p.label : p.labelBn}</span>
                        <span className="text-[9px] text-[#4b5563] font-mono block mt-0.5">Factor multiplier: {p.multiplier}x</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Custom Core Features Options */}
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                {lang === 'en' ? 'Step 2: Add-on Capabilities' : 'ধাপ ২: কাস্টম ফিচার সংযোজন'}
              </span>
              <h3 className="text-white font-sans font-bold text-base mb-4 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'en' ? 'Integrated Features Checklist' : 'প্রয়োজনীয় ফিচারসমূহ সিলেক্ট করুন'}</span>
              </h3>

              <div className="space-y-2.5">
                {CALCULATOR_OPTIONS.features.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => handleFeatureToggle(feat.id)}
                      className={`p-3 rounded-xl border cursor-pointer select-none transition-all flex items-center justify-between ${
                        isChecked
                          ? 'bg-emerald-950/20 border-emerald-500/60'
                          : 'bg-black/20 border-gray-800/60 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center space-x-3 text-left">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                          isChecked ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-gray-700 group-hover:border-gray-500'
                        }`}>
                          {isChecked && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                        </div>
                        <span className={`text-xs ${isChecked ? 'text-white' : 'text-gray-400 font-light'}`}>
                          {lang === 'en' ? feat.label : feat.labelBn}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        +৳{feat.basePrice.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Architecture Polish Level */}
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                {lang === 'en' ? 'Step 3: Execution Grade' : 'ধাপ ৩: প্রজেক্ট কোয়ালিটি গ্রেড'}
              </span>
              <h3 className="text-white font-sans font-bold text-base mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'en' ? 'Visual Finish & Scale Options' : 'ইউআই ফিনিশিং এবং স্কেল গ্রেড'}</span>
              </h3>

              <div className="flex flex-col gap-2.5">
                {CALCULATOR_OPTIONS.complexity.map((comp) => (
                  <div
                    key={comp.id}
                    onClick={() => setComplexity(comp.id)}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between text-left transition-all ${
                      complexity === comp.id
                        ? 'bg-emerald-950/40 border-emerald-500 text-white'
                        : 'bg-black/10 border-gray-900 text-gray-400 hover:border-gray-800'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold block">{lang === 'en' ? comp.label : comp.labelBn}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-500">
                      Factor weight: {comp.factor}x
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT side layout: The Live Quote Receipt Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-gradient-to-b from-[#0e1624] to-[#080c14] border-2 border-emerald-500/20 rounded-2xl p-6 flex flex-col justify-between flex-1 relative overflow-hidden shadow-2xl">
              
              {/* Neon accent glowing lines */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex justify-between items-center border-b border-gray-800/80 pb-4 mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-white text-lg">{lang === 'en' ? 'Price Quotation' : 'তাৎক্ষণিক বাজেট'}</h3>
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Interactive simulation matrix v2.4</span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-pulse" />
                </div>

                {/* Estimated Budget Figures Display */}
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Estimated Budget Range</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4.5xl font-mono font-extrabold text-white">
                        ৳{priceEstimate.toLocaleString()}
                      </span>
                      <span className="text-xs text-emerald-400 font-semibold font-mono">BDT</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-sans block mt-1 leading-normal">
                      {lang === 'en' ? '*Subject to detailed specification appraisal.' : '*চূড়ান্ত ফিচার পর্যালোচনার ওপর ভিত্তি করে কিছুটা পরিবর্তনশীল হতে পারে।'}
                    </span>
                  </div>

                  {/* Development timeline projection card */}
                  <div className="p-4 bg-black/40 border border-slate-900 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-gray-500 uppercase block mb-1">Projected Delivery Timeline</span>
                      <span className="text-sm font-sans font-bold text-white flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-emerald-400" />
                        {timelineEstimate}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono bg-blue-500/10 text-cyan-400 px-2 py-1 rounded">
                      AGILE SPRINTS
                    </span>
                  </div>

                  {/* Summary receipt outline list */}
                  <div className="space-y-2 border-t border-gray-800/80 pt-4">
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Selected Parameters</span>
                    <div className="space-y-1.5 text-xs text-gray-300 font-sans font-light">
                      <div className="flex justify-between items-center">
                        <span>Deployment Format</span>
                        <span className="font-bold text-white">{platform === 'web' ? 'Web Solution' : 'Mobile Ecosystem'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Selected Feature Elements</span>
                        <span className="font-mono text-emerald-400">{selectedFeatures.length} Active modules</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Design & Animation Polish</span>
                        <span className="font-bold text-white uppercase">{complexity} Specs</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Button: Launch quoting detail */}
              <div className="mt-8">
                <button
                  onClick={() => onGetQuoteClick(assembleSummaryText())}
                  className="w-full py-4 text-xs font-bold uppercase tracking-wider text-black bg-emerald-400 hover:bg-emerald-300 transition-colors rounded-lg flex items-center justify-center gap-2 group shadow-xl shadow-emerald-400/10 cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Submit Estimated Quote' : 'কোড কোটেশন সাবমিট করুন'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
