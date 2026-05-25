import { motion } from 'motion/react';

export default function CircuitBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dark modern gradient mesh background */}
      <div className="absolute inset-0 bg-[#0c1017] from-[#090d14] via-[#0c121e] to-[#0a0e16]" />

      {/* Cyberpunk grid overlay with subtle opacity */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-blue-900/10 blur-[100px] animate-pulse duration-5000" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-emerald-900/10 blur-[120px] animate-pulse duration-7000" />
      <div className="absolute top-2/3 left-1/3 w-[250px] h-[250px] rounded-full bg-indigo-950/15 blur-[80px]" />

      {/* Embedded interactive SVG circuit paths */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="blueGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="emeraldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Top left circuit cluster */}
        <path d="M -50 200 L 150 200 L 220 270 L 400 270 M 220 270 L 220 400 L 280 460" fill="none" stroke="url(#blueGlow)" strokeWidth="1.5" strokeDasharray="6,6" />
        <circle cx="150" cy="200" r="3" fill="#3b82f6" className="animate-ping" />
        <circle cx="220" cy="270" r="4" fill="#06b6d4" />
        <circle cx="400" cy="270" r="3" fill="#10b981" />
        <circle cx="280" cy="460" r="3.5" fill="#3b82f6" />

        {/* Top right cluster */}
        <path d="M 1200 100 L 1050 150 L 900 150 L 820 70 M 900 150 L 900 300 H 800" fill="none" stroke="url(#emeraldGlow)" strokeWidth="1.5" />
        <circle cx="1050" cy="150" r="3" fill="#10b981" />
        <circle cx="900" cy="150" r="4.5" fill="#059669" />
        <circle cx="820" cy="70" r="3.5" fill="#3b82f6" />
        <circle cx="800" cy="300" r="3" fill="#06b6d4" className="animate-pulse" />

        {/* Central dynamic flows */}
        <path d="M 150 700 L 250 800 L 500 800 L 550 850 M 250 800 L 250 950" fill="none" stroke="url(#blueGlow)" strokeWidth="2" />
        <circle cx="250" cy="800" r="5" fill="#2563eb" />
        <circle cx="500" cy="800" r="3.5" fill="#10b981" />

        {/* Bottom right flows */}
        <path d="M 1300 850 L 1150 850 L 1080 780 L 920 780" fill="none" stroke="url(#emeraldGlow)" strokeWidth="1.5" strokeDasharray="8,4" />
        <circle cx="1150" cy="850" r="3" fill="#10b981" />
        <circle cx="1080" cy="780" r="4" fill="#06b6d4" />
        <circle cx="920" cy="780" r="3" fill="#3b82f6" />
      </svg>

      {/* Diamond floating shapes to match user design prompt: "নীল এবং সবুজ হিরের মতো জ্যামিতিক উপাদান থাকবে" */}
      <div className="absolute inset-0">
        {[
          { top: '15%', left: '8%', size: 'w-8 h-8', rotate: 'rotate-45', border: 'border-blue-500/30', bg: 'bg-blue-500/5', delay: 0 },
          { top: '35%', left: '88%', size: 'w-12 h-12', rotate: 'rotate-12', border: 'border-emerald-500/20', bg: 'bg-emerald-500/5', delay: 2 },
          { top: '75%', left: '15%', size: 'w-10 h-10', rotate: 'rotate-45', border: 'border-teal-500/30', bg: 'bg-teal-500/5', delay: 1.5 },
          { top: '60%', left: '82%', size: 'w-7 h-7', rotate: 'rotate-[30deg]', border: 'border-blue-400/20', bg: 'bg-blue-400/5', delay: 3 },
          { top: '85%', left: '50%', size: 'w-9 h-9', rotate: 'rotate-[45deg]', border: 'border-emerald-400/30', bg: 'bg-emerald-400/10', delay: 0.8 },
        ].map((d, index) => (
          <motion.div
            key={index}
            style={{ top: d.top, left: d.left }}
            initial={{ y: 0, rotate: 0 }}
            animate={{ 
              y: [-15, 15, -15], 
              rotate: [0, 180, 360],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 8 + index * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: d.delay
            }}
            className={`absolute ${d.size} ${d.rotate} border ${d.border} ${d.bg} rounded-sm backdrop-blur-[2px] shadow-lg shadow-teal-500/2`}
          />
        ))}
      </div>
    </div>
  );
}
