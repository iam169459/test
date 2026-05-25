import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, Shield, Cpu, Zap, Radio, Check, 
  Server, Database, Cloud, Layout, Smartphone, 
  Play, RefreshCw, AlertTriangle, Sparkles
} from 'lucide-react';

interface TechStackMatrixProps {
  lang: 'en' | 'bn';
}

interface TechItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'mobile' | 'devops';
  version: string;
  tagline: string;
  taglineBn: string;
  description: string;
  descriptionBn: string;
  metrics: {
    speed: number; // Percentage
    security: number; // Percentage
    scalability: number; // Percentage
  };
  pros: string[];
  prosBn: string[];
}

const TECH_STACK_DATA: TechItem[] = [
  // Frontend
  {
    id: 'react',
    name: 'React 19',
    category: 'frontend',
    version: 'v19.0.0',
    tagline: 'High-speed UI Rendering & Component Isolation',
    taglineBn: 'উচ্চগতির ইউজার ইন্টারফেস এবং কম্পোনেন্ট আইসোলেশন',
    description: 'The foundation of our interactive, animated user environments. Features lightweight virtual DOM diffs and clean component state management.',
    descriptionBn: 'আমাদের ইন্টারেক্টিভ ও অ্যানিমেটেড ইউজার এনভায়রনমেন্টের ভিত্তি। এতে রয়েছে লাইটওয়েট ভার্চুয়াল ডম এবং ক্লিন স্টেট ম্যানেজমেন্ট।',
    metrics: { speed: 96, security: 90, scalability: 95 },
    pros: ['Component level hydration', 'Concurrent Rendering', 'Huge ecosystem benefits'],
    prosBn: ['কম্পোনেন্ট লেভেল হাইড্রেশন', 'কনকারেন্ট রেন্ডারিং', 'বিশাল হাব ও লাইব্রেরি সাপোর্ট']
  },
  {
    id: 'nextjs',
    name: 'Next.js 15',
    category: 'frontend',
    version: 'v15.1.0',
    tagline: 'Production-grade Server Component Framework',
    taglineBn: 'প্রোডাকশন-গ্রেড সার্ভার কম্পোনেন্ট ফ্রেমওয়ার্ক',
    description: 'Used for search engine optimization (SEO), sub-millisecond edge delivery network loads, and pre-rendered server caching.',
    descriptionBn: 'সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO), দ্রুততম এজ ডেলিভারি এবং সার্ভার সাইড ক্যাশিংয়ের জন্য ব্যবহৃত হয়।',
    metrics: { speed: 98, security: 94, scalability: 98 },
    pros: ['React Server Components', 'Incremental Static Regeneration', 'Automated bundle splits'],
    prosBn: ['সার্ভার কম্পোনেন্টস রিঅ্যাক্ট', 'স্ট্যাটিক রি-জেনারেশন (ISR)', 'স্বয়ংক্রিয় বান্ডেল বিভাজন']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS v4',
    category: 'frontend',
    version: 'v4.0.0',
    tagline: 'Atomic Compilation Utility Engine',
    taglineBn: 'অ্যাটমিক কম্পাইলেশন স্টাইল ইঞ্জিন',
    description: 'Compiles lightning-fast atomic values, avoiding unused layout files and making mobile interfaces respond instantly.',
    descriptionBn: 'অব্যবহৃত সিএসএস দূর করে অত্যন্ত দ্রুতগতির জিরো-রানটাইম রেসপন্সিভ ইন্টারফেস তৈরি ও স্টাইলিং করার জন্য সেরা।',
    metrics: { speed: 99, security: 99, scalability: 99 },
    pros: ['Zero runtime styling overhead', 'Fully fluid custom themes', 'High safety contrast'],
    prosBn: ['স্টাইলিংয়ে জিরো রানটাইম ওভারহেড', 'সব ডিভাইসে ফ্লুইড কাস্টম ডিজাইন', 'সেরা কালার কন্ট্রাস্ট সুবিধা']
  },
  // Backend
  {
    id: 'nodejs',
    name: 'Node.js LTS',
    category: 'backend',
    version: 'v22.x LTS',
    tagline: 'Event-driven Asynchronous Service Core',
    taglineBn: 'ইভেন্ট-ড্রিভেন অ্যাসিঙ্ক সার্ভিস কোর',
    description: 'Powers real-time custom websocket APIs, server side processes, and lightweight micro-service operations scaling gracefully under request loads.',
    descriptionBn: 'রিয়েল-টাইম ওয়েবসকেট এপিআই, সার্ভার সাইড প্রসেস এবং বিশাল রিকোয়েস্ট লোড হ্যান্ডেল করার জন্য দুর্দান্ত প্ল্যাটফর্ম।',
    metrics: { speed: 92, security: 88, scalability: 94 },
    pros: ['Asynchronous non-blocking I/O', 'Largest module package library', 'Direct JSON data processing'],
    prosBn: ['অ্যাসিঙ্ক নন-ব্লকিং আই/ও রিলেশন', 'সর্ববৃহৎ এনপিএম প্যাকেজ সাপোর্ট', 'সরাসরি জেসন ডাটা প্রসেসিং']
  },
  {
    id: 'fastapi',
    name: 'FastAPI / Python',
    category: 'backend',
    version: 'v0.115',
    tagline: 'Pythonic High Performance Micro-Service API',
    taglineBn: 'পাইথনিক হাই-পারফরম্যান্স মাইক্রো-সার্ভিস গেটওয়ে',
    description: 'Engineered for machine learning, secure telemetry endpoints, and blazing-fast automatic OpenAPI-validated micro-services.',
    descriptionBn: 'মেশিন লার্নিং মডেল, সুরক্ষিত টেলিমেট্রি এপিআই এবং স্বয়ংক্রিয় ওপেন-এপিআই ডকুমেন্টেড গতিশীল সার্ভিসের জন্য নির্মিত।',
    metrics: { speed: 95, security: 92, scalability: 93 },
    pros: ['Asynchronous event routines', 'Strict auto type checking', 'Blazing speed equivalent to Go/Node'],
    prosBn: ['অ্যাসিঙ্ক ইভেন্ট রুটিনস', 'কঠোর অটো টাইপ ফিল্টারিং', 'গো এবং নোডের সমতুল্য গতি']
  },
  {
    id: 'golang',
    name: 'Golang Engine',
    category: 'backend',
    version: 'v1.22',
    tagline: 'Highly Concurrest Cloud Native Native Binaries',
    taglineBn: 'উচ্চ কনকারেন্সি সম্পন্ন ক্লাউড নেটিভ বাইনারি',
    description: 'Compiled directly to machine code for maximum scalability, serving high-throughput payment hubs, background replication pools, and telecom automation.',
    descriptionBn: 'মেমরি ব্যবহারের ক্ষেত্রে সবচেয়ে সাশ্রয়ী। হাই-থ্রুপুট পেমেন্ট গেটওয়ে এবং ব্যাকগ্রাউন্ড ডাটা নিষ্কাশনে সেরা।',
    metrics: { speed: 99, security: 96, scalability: 99 },
    pros: ['Static compiled single binaries', 'Goroutines lightweight threading', 'Unrivaled memory economy'],
    prosBn: ['স্ট্যাটিকালি কম্পাইল একক বাইনারি', 'লাইটওয়েট গো-রুটিনস থ্রেডিং', 'মেমরি ব্যবহারের সর্বোচ্চ সাশ্রয়']
  },
  // Database
  {
    id: 'postgresql',
    name: 'PostgreSQL Enterprise',
    category: 'database',
    version: 'v17.0',
    tagline: 'Advanced Relational Database with ACID Protection',
    taglineBn: 'এসিড (ACID) সুরক্ষিত রিলেশনাল ডাটাবেস',
    description: 'The secure vault of our critical records. Combines robust relational database capabilities with dynamic JSON query models.',
    descriptionBn: 'আমাদের অ্যাপ্লিকেশনের মূল সংরক্ষিত ভল্ট। এটি রিলেশনাল ডাটাবেসের পাশাপাশি ডাইনামিক জেসন কুয়েরি প্রদান করে।',
    metrics: { speed: 89, security: 98, scalability: 94 },
    pros: ['ACID compliance out-of-the-box', 'Excellent complex analytics speed', 'PostGIS GIS Spatial tracking support'],
    prosBn: ['১০০% এসিড (ACID) স্ট্যান্ডার্ড', 'জটিল অ্যানালিটিক্স কুয়েরি স্পিড', 'ম্যাপ লোকেশন ট্র্যাকিং সুবিধা']
  },
  {
    id: 'mongodb',
    name: 'MongoDB Atlas',
    category: 'database',
    version: 'v8.0',
    tagline: 'Dynamic JSON Document Engine for Rapid Iterations',
    taglineBn: 'দ্রুত প্রোটোটাইপিংয়ের জন্য ডাইনামিক ডকুমেন্ট ইঞ্জিন',
    description: 'Perfect for unstructured product catalogs, instant message logs, and highly interactive flexible payload layouts.',
    descriptionBn: 'আনস্ট্রাকচার্ড ক্যাটালগ, চ্যাট হিস্ট্রি এবং প্রতিনিয়ত পরিবর্তনশীল ডাটা ফরম্যাট সংরক্ষণের জন্য সেরা নো-এসকিউএল ইঞ্জিন।',
    metrics: { speed: 94, security: 91, scalability: 96 },
    pros: ['Dynamic BSON schema changes', 'Horizontally scalable sharding', 'Ultra-fast read index lookups'],
    prosBn: ['ডাইনামিক ডকুমেন্ট স্কিমা', 'হরাইজন্টাল স্কেলিং ও শার্ডিং', 'পড়ার গতি বাড়াতে ফার্স্ট ক্যাস্ট ইনডেক্স']
  },
  // Mobile
  {
    id: 'reactnative',
    name: 'React Native Engine',
    category: 'mobile',
    version: 'v0.76',
    tagline: 'Fluid Cross-Platform Experience with Native Performance',
    taglineBn: 'নেটিভ পারফরম্যান্সের সাথে ফ্লুইড ক্রস-প্ল্যাটফর্ম অ্যাপ',
    description: 'Enables sharing up to 95% of codebase between iOS and Android while compiling strictly to native system primitives.',
    descriptionBn: 'একটিমাত্র কোডবেস দিয়ে অ্যান্ড্রয়েড এবং আইওএস অ্যাপ তৈরি করে যা সরাসরি নেটিভ সিস্টেমে রান হয়।',
    metrics: { speed: 93, security: 90, scalability: 92 },
    pros: ['Shared core application logic', 'Near Native UI translation', 'Instant push updates capability'],
    prosBn: ['অ্যান্ড্রয়েড ও আইওএস যৌথ লজিক', 'নেটিভ ইউআই উইজেটস সিস্টেম', 'ইনস্ট্যান্ট রিমোট আপডেট সুবিধা']
  },
  {
    id: 'flutter',
    name: 'Flutter SDK',
    category: 'mobile',
    version: 'v3.24',
    tagline: 'Custom Skia GPU Compiled Pixel-Perfect Widgets',
    taglineBn: 'পিক্সেল-পারফেক্ট কাস্টম জিপিইউ রেন্ডারড উইজেটস',
    description: 'Immersive layouts compiled to native ARM binaries using Darts powerful custom UI layout trees.',
    descriptionBn: 'মুভি-লাইক স্মুথ অ্যানিমেশন এবং সম্পূর্ণ কাস্টমাইজড ডিজাইনের জন্য সরাসরি আর্ম বাইনারিতে কম্পাইলড অ্যাপ।',
    metrics: { speed: 94, security: 92, scalability: 91 },
    pros: ['60FPS liquid rendering loops', 'Own custom rendering engine (Skia)', 'Total styling predictability'],
    prosBn: ['৬০ এফপিএস লিকুইড অ্যানিমেশন', 'স্বতন্ত্র কাস্টম রেন্ডারিং ইঞ্জিন', 'শতভাগ অনুমানযোগ্য নিখুঁত লেআউট']
  },
  // DevOps
  {
    id: 'docker',
    name: 'Docker Containerization',
    category: 'devops',
    version: 'v27.x',
    tagline: 'Isolated Reproducible Application Capsules',
    taglineBn: 'পুনরুৎপাদনযোগ্য আইসোলেটেড অ্যাপ্লিকেশন ক্যাপসুল',
    description: 'Locks our code, runtimes, and exact dependencies inside lightweight containers for perfect staging and deployment symmetry.',
    descriptionBn: 'কোড, রানটাইম এবং ডিপেন্ডেন্সিসমূহ কন্টেইনারে বন্ধ করে দেয় যাতে লোকাল কম্পিউটার ও লাইভ সার্ভারে একই রেজাল্ট পাওয়া যায়।',
    metrics: { speed: 95, security: 95, scalability: 98 },
    pros: ['Stops "works only on my machine"', 'Extremely fast container startups', 'Saves resource footprint'],
    prosBn: ['"আমার কম্পিউটারে চলে" সমস্যার স্থায়ী সমাধান', 'দ্রুততম বুট এবং কন্টেইনার রিস্টার্ট', 'রিসোর্স অপচয় হ্রাস']
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes Cloud Grid',
    category: 'devops',
    version: 'v1.31',
    tagline: 'Automated Container Orchestration & Dynamic Scaling',
    taglineBn: 'স্বয়ংক্রিয় ক্লাউড কন্টেইনার অর্কেস্ট্রেশন',
    description: 'The supervisor of our micro-services. Auto-heals crashed systems and automatically clones replicas when client Web traffic surges.',
    descriptionBn: 'ডাউন হওয়া কন্টেইনার রিস্টার্ট, ট্রাফিক বাড়লে সার্ভার বড় করা এবং লোড ব্যালেন্স করার ক্লাউড নেটিভ রোবট।',
    metrics: { speed: 93, security: 97, scalability: 99 },
    pros: ['Self-healing server container recovery', 'Elastic horizontal pod auto scaling', 'Zero downtime deployment pipelines'],
    prosBn: ['স্বয়ংক্রিয় সার্ভার সেলফ-হিলিং', 'ট্রাফিক অনুযায়ী ইলাস্টিক স্কেলিং', 'জিরো ডাউনটাইম ডিপ্লয়মেন্ট']
  }
];

export default function TechStackMatrix({ lang }: TechStackMatrixProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'database' | 'mobile' | 'devops'>('all');
  const [selectedTech, setSelectedTech] = useState<TechItem>(TECH_STACK_DATA[1]); // Default to Next.js
  
  // Terminal diagnostics simulation states
  const [diagnosticState, setDiagnosticState] = useState<'idle' | 'running' | 'success'>('idle');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  
  // Handle Tech Card switch
  const handleSelectTech = (tech: TechItem) => {
    setSelectedTech(tech);
    setDiagnosticState('idle');
    setTerminalLogs([]);
  };

  // Run mock terminal connection diagnostic simulation
  const triggerConnectionTest = () => {
    if (diagnosticState === 'running') return;
    setDiagnosticState('running');
    setTerminalLogs([]);

    const steps = [
      `[SYS_DIAGNOSTIC] INIT PIPELINE TEST FOR NODE_${selectedTech.id.toUpperCase()}`,
      `[RESOLVING] Access host route: dev-router.rifah.house:3000/${selectedTech.id}`,
      `[SECURITY] Verifying SSL handshake with root certificate authority... OK`,
      `[INTEGRITY] Internal payload checksum checked against secure SHA-256 vault`,
      `[PULLING] Allocating ephemeral system workspace capsule for type: "${selectedTech.category.toUpperCase()}"`,
      `[METRICS] Active deployment baseline compiled (version: ${selectedTech.version})`,
      `[SUCCESS] LATENCY INDEX: 4.8ms | CLOUD SYNCHRONIZATION ESTABLISHED! ✓`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setTerminalLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setDiagnosticState('success');
      }
    }, 450);
  };

  // Filter tech stack lists
  const filteredTech = TECH_STACK_DATA.filter(tech => {
    if (activeCategory === 'all') return true;
    return tech.category === activeCategory;
  });

  return (
    <section id="tech-matrix" className="relative py-24 border-t border-gray-900/40 z-10 bg-[#070b12] overflow-hidden">
      
      {/* Background radial highlight glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header styling */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-950/25 border border-teal-500/20 rounded-full mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-teal-400 font-semibold">
              {lang === 'en' ? 'TECH STACK MATRIX' : 'টেক স্ট্যাক ম্যাট্রিক্স'}
            </span>
          </motion.div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            SYSTEM ENGINE LOADS
          </h2>
          
          <p className="mt-4 max-w-2xl mx-auto font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            {lang === 'en' ? (
              'Explore our production architecture components. Click on any technology badge to inspect security grades, speed indexes, or test live virtual pipeline connections instantly.'
            ) : (
              'আমাদের ব্যবহৃত প্রোডাকশন আর্কিটেকচার মেকানিজম এক্সপ্লোর করুন। প্রযুক্তিসমূহে ক্লিক করে নিরাপত্তা গ্রেড, স্পিড ইনডেক্স এবং ইনস্ট্যান্ট লাইভ কানেকশন টেস্ট সিমুলেশন রান করুন।'
            )}
          </p>
        </div>

        {/* Categories Tab selector bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Stack', labelBn: 'সব প্রযুক্তি', icon: Cpu },
            { id: 'frontend', label: 'Frontend', labelBn: 'ফ্রন্টএন্ড', icon: Layout },
            { id: 'backend', label: 'Backend Server', labelBn: 'ব্যাকএন্ড সার্ভার', icon: Server },
            { id: 'database', label: 'Data Registry', labelBn: 'ডাটাবেস ভল্ট', icon: Database },
            { id: 'mobile', label: 'Mobile Core', labelBn: 'মোবাইল কোর', icon: Smartphone },
            { id: 'devops', label: 'DevOps / Cloud', labelBn: 'ইনফ্রা / ক্লাউড', icon: Cloud }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11.5px] rounded-lg border transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-emerald-500/10 border-emerald-400/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.06)] font-bold' 
                    : 'bg-black/30 border-gray-850 text-gray-400 hover:text-white hover:border-gray-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-gray-500'}`} />
                <span>{lang === 'en' ? tab.label : tab.labelBn}</span>
              </button>
            );
          })}
        </div>

        {/* Main Double Column split: Tech badges Grid vs. Side Active Tech Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Grid mapping of tech assets */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech, index) => {
                const isCurrentSelected = selectedTech.id === tech.id;
                return (
                  <motion.div
                    key={tech.id}
                    layoutId={`tech-card-${tech.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    onClick={() => handleSelectTech(tech)}
                    className={`p-4 bg-gradient-to-br from-[#0c1220] to-[#070b13] rounded-xl border transition-all duration-300 cursor-pointer select-none relative group ${
                      isCurrentSelected 
                        ? 'border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.08)] bg-[#0d1726]' 
                        : 'border-gray-850 hover:border-gray-700 hover:shadow-[0_0_15px_rgba(255,255,255,0.02)]'
                    }`}
                  >
                    {/* Glowing active node radar point */}
                    {isCurrentSelected && (
                      <span className="absolute top-3 right-3 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}

                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg border ${
                        isCurrentSelected 
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                          : 'bg-[#03070b] border-gray-900 text-gray-400 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300'
                      }`}>
                        {tech.category === 'frontend' && <Layout className="w-5 h-5" />}
                        {tech.category === 'backend' && <Server className="w-5 h-5" />}
                        {tech.category === 'database' && <Database className="w-5 h-5" />}
                        {tech.category === 'mobile' && <Smartphone className="w-5 h-5" />}
                        {tech.category === 'devops' && <Cloud className="w-5 h-5" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-sans font-extrabold text-[15px] text-white group-hover:text-emerald-300 transition-colors">{tech.name}</span>
                          <span className="font-mono text-[9px] text-gray-500 px-1 bg-black/40 border border-gray-800 rounded">{tech.version}</span>
                        </div>
                        <p className="font-sans text-xs text-gray-400 truncate mt-1 leading-normal">
                          {lang === 'en' ? tech.tagline : tech.taglineBn}
                        </p>
                      </div>
                    </div>

                    {/* Quick percentage indicators */}
                    <div className="grid grid-cols-3 gap-1.5 mt-4 pt-3 border-t border-gray-900/40 text-[9px] font-mono text-gray-500">
                      <div>
                        <span className="block text-gray-600">SPEED</span>
                        <span className="font-bold text-gray-300 group-hover:text-emerald-400 transition-colors">{tech.metrics.speed}%</span>
                      </div>
                      <div>
                        <span className="block text-gray-600">SECURE</span>
                        <span className="font-bold text-gray-300 group-hover:text-emerald-400 transition-colors">{tech.metrics.security}%</span>
                      </div>
                      <div>
                        <span className="block text-gray-600">SCALE</span>
                        <span className="font-bold text-gray-300 group-hover:text-emerald-400 transition-colors">{tech.metrics.scalability}%</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* RIGHT: High-Tech Spec Inspector & Console Diagnostics */}
          <div className="lg:col-span-5">
            <div className="bg-[#080d15] border border-gray-850 rounded-2xl p-5 md:p-6 shadow-2xl relative overflow-hidden">
              
              {/* Card top bar with title */}
              <div className="flex justify-between items-center border-b border-gray-900 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs text-white uppercase tracking-widest font-bold">
                    {lang === 'en' ? 'ENGINE CORE INSPECTOR' : 'প্রযুক্তি পরিমাপক'}
                  </span>
                </div>
                <span className="font-mono text-[9.5px] text-teal-400 font-semibold uppercase bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded leading-none">
                  {selectedTech.category}
                </span>
              </div>

              {/* Inspector Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-sans font-black text-2xl text-white flex items-center gap-2">
                    {selectedTech.name}
                    <span className="text-[10px] font-mono font-medium text-gray-500 px-1.5 py-0.5 border border-gray-800 rounded bg-black/40">
                      {selectedTech.version}
                    </span>
                  </h3>
                  <p className="text-emerald-400 font-mono text-xs mt-1">
                    {lang === 'en' ? selectedTech.tagline : selectedTech.taglineBn}
                  </p>
                  <p className="text-gray-400 font-sans text-xs mt-2 leading-relaxed">
                    {lang === 'en' ? selectedTech.description : selectedTech.descriptionBn}
                  </p>
                </div>

                {/* Performance progress meters mapping */}
                <div className="space-y-2 pt-1">
                  {[
                    { label: 'LIGHTSPEED RESPONSIVE INDEX', labelBn: 'রেসপন্স ও কম্পাইল গতি', val: selectedTech.metrics.speed, color: 'from-emerald-500 to-emerald-400' },
                    { label: 'REPLICATION SECURITY PROTECTION', labelBn: 'সিকিউরিটি নিরাপত্তা সূচক', val: selectedTech.metrics.security, color: 'from-cyan-500 to-cyan-400' },
                    { label: 'ELASTIC CLOUD SCALABILITY GRADE', labelBn: 'ক্লাউড ধারণক্ষমতা সূচক', val: selectedTech.metrics.scalability, color: 'from-purple-500 to-purple-400' }
                  ].map((gauge, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-gray-500">{lang === 'en' ? gauge.label : gauge.labelBn}</span>
                        <span className="text-gray-300 font-bold">{gauge.val}%</span>
                      </div>
                      <div className="h-2 bg-black rounded-full overflow-hidden relative border border-gray-900">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${gauge.val}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className={`absolute top-0 bottom-0 left-0 bg-gradient-to-r ${gauge.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key architectural values & Pros */}
                <div className="pt-2">
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-2">
                    {lang === 'en' ? 'Core Deployment Advantages' : 'মূল প্রযুক্তিগত সুবিধাসমূহ'}
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {(lang === 'en' ? selectedTech.pros : selectedTech.prosBn).map((pro, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 bg-black/30 border border-gray-900 rounded-lg p-2 text-xs">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="text-gray-300 font-sans">{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated connection test terminal box */}
                <div className="pt-2 border-t border-gray-900/60">
                  <div className="bg-[#04080e] border border-gray-900 rounded-xl p-3 font-mono text-[10px] relative overflow-hidden">
                    <div className="flex justify-between items-center text-gray-500 border-b border-gray-900 pb-1.5 mb-2 select-none">
                      <div className="flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                        <span>PIPELINE_TERMINAL_SESSION</span>
                      </div>
                      {diagnosticState === 'running' && (
                        <div className="flex items-center gap-1">
                          <RefreshCw className="w-2.5 h-2.5 animate-spin text-emerald-400" />
                          <span className="text-[9px] text-emerald-400 lowercase tracking-tight">syncing...</span>
                        </div>
                      )}
                    </div>

                    <div className="h-24 overflow-y-auto space-y-1 scrollbar-thin select-text relative">
                      {terminalLogs.length === 0 && (
                        <p className="text-gray-600 italic">
                          {lang === 'en' ? 'No connection probe initialized.' : 'কোন পরীক্ষা চালু করা হয়নি।'}
                        </p>
                      )}
                      
                      {terminalLogs.map((log, lIdx) => {
                        if (!log) return null;
                        const isSuccess = log.includes('[SUCCESS]');
                        const isDiagnostic = log.includes('[SYS_DIAGNOSTIC]');
                        return (
                          <p key={lIdx} className={`leading-normal ${isSuccess ? 'text-emerald-400 font-bold' : isDiagnostic ? 'text-teal-400' : 'text-gray-400'}`}>
                            {log}
                          </p>
                        );
                      })}

                      {diagnosticState === 'success' && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-2 p-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] text-center font-bold"
                        >
                          ✓ {lang === 'en' ? 'LATENCY NODE METADATA PIPELINE MATCH OK' : 'কানেকশন টেস্ট ও নিরাপত্তা পরীক্ষা সম্পন্ন - সঠিক'}
                        </motion.div>
                      )}
                    </div>

                    {/* Trigger diagnostic button */}
                    <div className="mt-3">
                      <button
                        onClick={triggerConnectionTest}
                        disabled={diagnosticState === 'running'}
                        className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 disabled:bg-gray-900 disabled:text-gray-500 cursor-pointer transition select-none"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>
                          {diagnosticState === 'running' 
                            ? (lang === 'en' ? 'PROBING MODULE PIPELINE...' : 'কানেকশন রুট পরিমাপ করা হচ্ছে...') 
                            : (lang === 'en' ? `Run Connection Diagnostic (${selectedTech.id})` : `কানেকশন রুট টেস্ট করুন (${selectedTech.name})`)}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Dynamic call to action prompt */}
        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-slate-950 via-[#0a111a] to-slate-950 border border-gray-800/50 text-center max-w-3xl mx-auto">
          <p className="font-sans text-xs sm:text-sm text-gray-400">
            {lang === 'en' ? (
              '🛡️ All framework node deployments run standard container sandboxing under isolated cloud replica zones to secure against injection vulnerabilities.'
            ) : (
              '🛡️ ইঞ্জেকশন ত্রুটি ও সাইবার অ্যাটাক প্রতিরোধে আমাদের সকল ফ্রেমওয়ার্ক ক্লাউড পরিবেশে আইসোলেটেড স্যান্ডবক্সড কন্টেইনার আর্কিটেকচারে পরিচালনা করা হয়।'
            )}
          </p>
        </div>

      </div>
    </section>
  );
}
