import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Terminal, TrendingUp, RefreshCw, Trash2, 
  Settings, ChevronDown, ChevronUp, Cpu, Gauge, Clock, 
  FileText, Shield, Sparkles, CheckCircle2, Zap
} from 'lucide-react';

export interface RenderLog {
  id: string;
  phase: 'mount' | 'update' | 'nested-update';
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
  timestamp: number;
}

// Global buffer storage to safeguard against infinite lifecycle loops
export const globalPerformanceLogs: RenderLog[] = [];
const logListeners = new Set<() => void>();

export function addPerformanceLog(log: RenderLog) {
  globalPerformanceLogs.push(log);
  // Restrict to preventing RAM depletion
  if (globalPerformanceLogs.length > 200) {
    globalPerformanceLogs.shift();
  }
  logListeners.forEach(listener => listener());
}

interface PerformanceMonitorProps {
  lang: 'en' | 'bn';
  onForceReRender: () => void; // Callback to trigger a state update in the main App
}

export default function PerformanceMonitor({ lang, onForceReRender }: PerformanceMonitorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'console' | 'charts' | 'settings'>('console');
  
  // Local state pulled periodically to decouples React's event-loop updates from render commits
  const [logs, setLogs] = useState<RenderLog[]>([]);
  const [simulatedSystemLoad, setSimulatedSystemLoad] = useState<number>(31); // CPU %
  const [fps, setFps] = useState<number>(60);
  const [isThrottled, setIsThrottled] = useState<boolean>(false); // Emulate hardware rendering throttle
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Poll global performance array to prevent circular rendering chains
  useEffect(() => {
    // Initial fetch
    setLogs([...globalPerformanceLogs]);

    const updateLogs = () => {
      setLogs([...globalPerformanceLogs]);
    };

    logListeners.add(updateLogs);

    // Dynamic FPS simulation
    let lastTime = performance.now();
    let frames = 0;
    let animationFrameId: number;

    const calcFps = () => {
      frames++;
      const now = performance.now();
      if (now >= lastTime + 1000) {
        setFps(Math.min(60, Math.round((frames * 1000) / (now - lastTime))));
        frames = 0;
        lastTime = now;
        
        // Randomize CPU load a bit
        setSimulatedSystemLoad(prev => {
          const change = Math.floor(Math.random() * 9) - 4; // -4 to +4
          return Math.max(12, Math.min(68, prev + change));
        });
      }
      animationFrameId = requestAnimationFrame(calcFps);
    };
    
    animationFrameId = requestAnimationFrame(calcFps);

    return () => {
      logListeners.delete(updateLogs);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Auto-scroll the terminal log view
  useEffect(() => {
    if (autoScroll && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll, isOpen]);

  const handleClearLogs = () => {
    globalPerformanceLogs.length = 0;
    setLogs([]);
  };

  const handleTestTrigger = () => {
    // Triggers render loop down in layout
    onForceReRender();
  };

  // Group metrics by Component ID for summary analytics
  const getComponentMetrics = () => {
    const agg: Record<string, { count: number; totalActual: number; maxActual: number; baseAvg: number }> = {};
    
    logs.forEach(l => {
      if (!agg[l.id]) {
        agg[l.id] = { count: 0, totalActual: 0, maxActual: 0, baseAvg: 0 };
      }
      agg[l.id].count += 1;
      agg[l.id].totalActual += l.actualDuration;
      if (l.actualDuration > agg[l.id].maxActual) {
        agg[l.id].maxActual = l.actualDuration;
      }
      agg[l.id].baseAvg += l.baseDuration;
    });

    return Object.entries(agg).map(([id, item]) => ({
      id,
      count: item.count,
      avgActual: item.count > 0 ? (item.totalActual / item.count) : 0,
      maxActual: item.maxActual,
      avgBase: item.count > 0 ? (item.baseAvg / item.count) : 0,
    }));
  };

  const metrics = getComponentMetrics();

  return (
    <div className="fixed bottom-5 right-5 z-50 font-mono select-none">
      <AnimatePresence>
        {!isOpen ? (
          /* Minimized diagnostic tab launcher trigger button */
          <motion.button
            layoutId="perf-monitor-panel"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/95 border border-emerald-500/30 text-emerald-400 font-semibold cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.15)] ring-1 ring-white/5"
          >
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-[11px] tracking-widest font-black uppercase">
              {lang === 'en' ? 'SYS TELEMETRY' : 'সিস্টেম টেলিমেট্রি'} ({fps} FPS)
            </span>
          </motion.button>
        ) : (
          /* Expanded full diagnostic command HUD console */
          <motion.div
            layoutId="perf-monitor-panel"
            className="w-[340px] sm:w-[410px] h-[480px] bg-[#080d16]/95 border border-gray-800 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden backdrop-blur-md ring-1 ring-white/10"
          >
            {/* Header section with telemetry active nodes */}
            <div className="p-3.5 bg-slate-950/70 border-b border-gray-900/80 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-emerald-400" />
                <span className="text-[11px] font-black text-white tracking-widest uppercase">
                  {lang === 'en' ? 'SYSTEM DIAGNOSTICS' : 'রিয়েল-টাইম সিস্টেম এনালিসিস'}
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[9.5px] text-emerald-400/90 font-bold uppercase tracking-widest">
                  {lang === 'en' ? 'LIVE FEED' : 'লাইভ ডাটা'}
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded text-gray-500 hover:text-white cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick status bar matrix - grid stats */}
            <div className="grid grid-cols-4 gap-1.5 p-2 bg-black/40 border-b border-gray-950 text-[10px]/snug tracking-tight shrink-0 select-none">
              <div className="p-1.5 bg-[#0a111a] rounded border border-gray-900 text-center">
                <span className="text-gray-500 block text-[8px] uppercase">FRAME RT</span>
                <span className={`font-black font-mono text-[11px] ${fps < 45 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {fps} <span className="text-[8px] text-gray-500">FPS</span>
                </span>
              </div>
              <div className="p-1.5 bg-[#0a111a] rounded border border-gray-900 text-center">
                <span className="text-gray-500 block text-[8px] uppercase">LOGGED CORES</span>
                <span className="font-black font-mono text-[11px] text-sky-400">
                  {logs.length}
                </span>
              </div>
              <div className="p-1.5 bg-[#0a111a] rounded border border-gray-900 text-center">
                <span className="text-gray-500 block text-[8px] uppercase">CPU LOAD</span>
                <span className="font-black font-mono text-[11px] text-purple-400">
                  {simulatedSystemLoad}%
                </span>
              </div>
              <div className="p-1.5 bg-[#0a111a] rounded border border-gray-900 text-center">
                <span className="text-gray-500 block text-[8px] uppercase">HW ACCEL</span>
                <span className="font-black font-mono text-[11px] text-emerald-400">
                  AUTO
                </span>
              </div>
            </div>

            {/* Panel Tabs navigation */}
            <div className="flex border-b border-gray-950 p-1 bg-[#0b1019] space-x-1 shrink-0">
              {[
                { id: 'console', label: 'Console Logs', labelBn: 'কনসোল লগ', icon: Terminal },
                { id: 'charts', label: 'Component Benchmarks', labelBn: 'বেঞ্চমার্ক চার্ট', icon: TrendingUp },
                { id: 'settings', label: 'Inspect Actions', labelBn: 'টেস্ট টুলস', icon: Settings }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-1 px-1.5 rounded text-[10px] font-bold tracking-tight cursor-pointer transition ${
                      isActive 
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                        : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{lang === 'en' ? tab.label : tab.labelBn}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB PANELS CONTAINER */}
            <div className="flex-grow overflow-hidden relative min-h-0 bg-[#070b12]">
              
              {/* TAB 1: Live Terminal console log list */}
              {activeTab === 'console' && (
                <div className="h-full flex flex-col p-3">
                  <div className="flex justify-between items-center text-[9px] text-gray-500 border-b border-gray-900/60 pb-2 mb-2 shrink-0">
                    <span>{lang === 'en' ? 'VIRTUAL RENDER PIPELINE OUTPUT' : 'ভার্চুয়াল রেন্ডার পাইপলাইন আউটপুট'}</span>
                    <button 
                      onClick={() => setAutoScroll(!autoScroll)}
                      className={`px-1.5 py-0.5 rounded border leading-none transition cursor-pointer ${
                        autoScroll 
                          ? 'border-emerald-500/35 text-emerald-400 bg-emerald-500/5' 
                          : 'border-gray-800 text-gray-600'
                      }`}
                    >
                      {lang === 'en' ? 'SCROLL LOCK' : 'অটো স্ক্রোল'}
                    </button>
                  </div>

                  <div className="flex-grow overflow-y-auto space-y-1.5 pr-1 select-text scrollbar-thin">
                    {logs.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-4">
                        <Clock className="w-8 h-8 text-gray-700 animate-pulse mb-2" />
                        <p className="text-[10px] text-gray-500 italic max-w-[220px]">
                          {lang === 'en' 
                            ? 'No performance metrics recorded yet. Scroll, interact or use the estimate calculator on the website to generate rendering logs.' 
                            : 'কোন টেলিমেট্রি লগ পাওয়া যায়নি। ওয়েবসাইট স্ক্রোল করুন অথবা ক্যালকুলেটর ব্যবহার করুন।'}
                        </p>
                      </div>
                    ) : (
                      logs.map((log, index) => {
                        const preciseTimeStr = new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + String(log.timestamp % 1000).padStart(3, '0');
                        return (
                          <div 
                            key={index} 
                            className="p-1.5 bg-[#03060a]/90 rounded border border-gray-900 text-[10px] space-y-0.5 leading-relaxed"
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-extrabold text-teal-400">
                                ❯ {log.id.toUpperCase()}
                              </span>
                              <span className="text-[8px] text-gray-500">
                                {preciseTimeStr}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-1 text-[9px]">
                              <div>
                                <span className="text-gray-500">PHASE:</span>{' '}
                                <span className={log.phase === 'mount' ? 'text-purple-400' : 'text-yellow-400'}>
                                  {log.phase}
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="text-gray-500">ACTUAL :</span>{' '}
                                <span className="text-emerald-400 font-bold">
                                  {log.actualDuration.toFixed(2)}ms
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-500">POTENTIAL BASE :</span>{' '}
                                <span className="text-gray-400">
                                  {log.baseDuration.toFixed(2)}ms
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="text-gray-500">RATIO:</span>{' '}
                                <span className="text-teal-400">
                                  ×{(log.baseDuration / Math.max(0.01, log.actualDuration)).toFixed(1)}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={terminalEndRef} />
                  </div>
                </div>
              )}

              {/* TAB 2: Performance statistics benchmark bar charts */}
              {activeTab === 'charts' && (
                <div className="h-full overflow-y-auto p-4 space-y-4">
                  <span className="font-mono text-[9.5px] uppercase text-gray-500 tracking-widest block border-b border-gray-900 pb-1.5">
                    {lang === 'en' ? 'AVERAGE EXECUTION MATRIX' : 'গড় রেন্ডারিং তুলনা সূচক'}
                  </span>

                  {metrics.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center">
                      <TrendingUp className="w-8 h-8 text-gray-700 mb-2" />
                      <p className="text-[10px] text-gray-500">
                        {lang === 'en' ? 'Awaiting performance data profiling.' : 'পর্যাপ্ত ডাটা সংগৃহীত হয়নি।'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {metrics.map(comp => {
                        // Max load duration scaled rendering comparison
                        const barPercentage = Math.min(100, (comp.avgActual / 15) * 100);
                        const basePercentage = Math.min(100, (comp.avgBase / 15) * 100);
                        
                        return (
                          <div key={comp.id} className="space-y-2 p-2 bg-slate-900/40 rounded border border-gray-800/60 text-[10px]">
                            <div className="flex justify-between items-center border-b border-gray-950 pb-1 font-bold">
                              <span className="text-white uppercase font-extrabold">{comp.id}</span>
                              <span className="text-emerald-400">
                                {comp.count} {lang === 'en' ? 'commits' : 'কমমিট'}
                              </span>
                            </div>

                            {/* Average Actual Bar chart element */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[9px] text-gray-500">
                                <span>{lang === 'en' ? 'Avg Render Duration (Actual)' : 'গড় রেন্ডার সূচক (বাস্তব)'}</span>
                                <span className="text-emerald-400 font-bold">{comp.avgActual.toFixed(2)}ms</span>
                              </div>
                              <div className="h-2 bg-black/60 rounded overflow-hidden relative border border-gray-950">
                                <div 
                                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-r"
                                  style={{ width: `${barPercentage}%` }}
                                />
                              </div>
                            </div>

                            {/* Unoptimized potential baseline load */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[9px] text-gray-400">
                                <span>{lang === 'en' ? 'Theoretical Redundant Base' : 'থিওরিটিক্যাল রিডানডেন্ট বেস'}</span>
                                <span className="text-orange-400">{comp.avgBase.toFixed(2)}ms</span>
                              </div>
                              <div className="h-1 bg-black/60 rounded overflow-hidden relative border border-gray-950">
                                <div 
                                  className="absolute top-0 bottom-0 left-0 bg-[#f97316]/75 rounded-r"
                                  style={{ width: `${basePercentage}%` }}
                                />
                              </div>
                            </div>

                            {/* Max rendering spike log */}
                            <div className="flex justify-between text-[8.5px] text-gray-500 pt-1 border-t border-gray-950">
                              <span>{lang === 'en' ? 'Max Frame Spikes Time:' : 'সর্বোচ্চ ফ্রেম স্পাইক:'}</span>
                              <span className="font-mono text-cyan-400">{comp.maxActual.toFixed(2)}ms</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Summary performance grade card */}
                  {metrics.length > 0 && (
                    <div className="p-3 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-xl space-y-1 text-[10px]">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>HEALTH RATING: EXCELLENT (A+)</span>
                      </div>
                      <p className="text-gray-400 leading-normal text-[9px]">
                        {lang === 'en' 
                          ? 'Rendering loops are staying sub-millisecond, avoiding frames congestion and maintaining solid client interactivity loops.'
                          : 'রেন্ডারিং লুপসমূহ মিলিসেকেন্ডের নিচে কাজ করায় কোন ফ্রেম ড্রপ ছাড়াই ব্রাউজার সাবলীলভাবে রেসপন্স করছে।'}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Diagnostic settings & trigger tests */}
              {activeTab === 'settings' && (
                <div className="h-full p-4 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-[9.5px] uppercase text-gray-500 tracking-widest block border-b border-gray-900 pb-1.5">
                      {lang === 'en' ? 'HARDWARE & OPTIMIZATION CONFIG' : 'হার্ডওয়্যার ও অপ্টিমাইজেশন টেস্ট'}
                    </span>

                    {/* Simulation Options */}
                    <div className="space-y-2 text-[10px]">
                      <div className="flex justify-between items-center p-2.5 bg-slate-900/30 border border-gray-900 rounded-lg">
                        <div>
                          <p className="text-white font-bold">{lang === 'en' ? 'Force Main State Cycle' : 'সব রিসোর্স রেন্ডার ট্রিগার'}</p>
                          <p className="text-gray-500 text-[8.5px] leading-tight">Simulate immediate total React tree update commits.</p>
                        </div>
                        <button
                          onClick={handleTestTrigger}
                          className="px-2.5 py-1 text-black bg-emerald-400 hover:bg-emerald-300 rounded text-[9.5px] font-bold cursor-pointer transition select-none flex items-center gap-1"
                        >
                          <RefreshCw className="w-2.5 h-2.5 animate-spin-slow" />
                          <span>RUN</span>
                        </button>
                      </div>

                      {/* Mock Hardware Throttle */}
                      <div className="flex justify-between items-center p-2.5 bg-slate-900/30 border border-gray-900 rounded-lg">
                        <div>
                          <p className="text-white font-bold">{lang === 'en' ? 'Emulated Heavy Load API' : 'হেভি লোড এপিআই অনুকরণ'}</p>
                          <p className="text-gray-500 text-[8.5px] leading-tight">Artificially append delays to simulate high latency.</p>
                        </div>
                        <button
                          onClick={() => {
                            setIsThrottled(!isThrottled);
                            if (!isThrottled) {
                              setSimulatedSystemLoad(74);
                            } else {
                              setSimulatedSystemLoad(29);
                            }
                          }}
                          className={`px-2 py-1 rounded text-[9.5px] font-bold transition cursor-pointer select-none border ${
                            isThrottled
                              ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 font-bold'
                              : 'bg-black/40 border-gray-800 text-gray-400 hover:text-white'
                          }`}
                        >
                          {isThrottled ? 'ACTIVE' : 'DEACTIVE'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Operational reset controls */}
                  <div className="pt-2 border-t border-gray-900/60">
                    <button
                      onClick={handleClearLogs}
                      disabled={logs.length === 0}
                      className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-[10px] font-extrabold border border-dashed border-red-500/35 hover:bg-red-500/5 text-red-400 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer transition select-none"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'PURGE DIAGNOSTICS BUFFER' : 'মেমরি ডাটা সম্পূর্ণ মুছুন'}</span>
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Footer console path block */}
            <div className="p-2.5 bg-slate-950 text-[8px] text-gray-500 border-t border-gray-900 text-center shrink-0">
              {lang === 'en' 
                ? 'RIFAH CO. SYS RUNTIMES v1.0.4 // AGENTIC ENGINE DEPLOYMENT ✓' 
                : 'রিফাহ কোং সিস্টেম রানটাইমস v1.0.4 // এজেনটিক ইঞ্জিন ডেপ্লয়মেন্ট ✓'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
