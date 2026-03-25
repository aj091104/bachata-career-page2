import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Globe, Cpu } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#020202] overflow-hidden pt-20">
      {/* Background: Cua-style Faded Grid */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-[0.1]" style={{ 
          backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
          backgroundSize: '45px 45px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Notch Badge */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 px-4 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 mb-10">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-blue-400">Series A+ · Backed by Lightspeed & Accel</span>
        </motion.div>

        {/* Aggressive Headlines from Bachatt Content */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-bold tracking-[ -0.05em] text-white leading-[0.8] mb-8"
        >
          REIMAGINE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">SAVINGS.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mt-4 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed tracking-tight"
        >
          Building the financial OS for <span className="text-white">30 Crore+ self-employed Indians</span>. 
          We are a team of IIT/IIM founders shipping at breakneck speed. Join the mission.
        </motion.p>

        {/* Action Blocks */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="h-14 px-10 rounded-xl bg-white text-black font-bold text-sm hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            Explore Open Roles
          </button>
          <button className="h-14 px-10 rounded-xl border border-white/10 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
            $ Read_Our_Story
          </button>
        </motion.div>

        {/* Cua-style "System Specs" (Bento Stats) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden max-w-6xl mx-auto"
        >
          {[
            { label: "Market Size", val: "300M+", sub: "Self-employed users", icon: <Globe className="w-4 h-4" /> },
            { label: "Capital", val: "Series A+", sub: "Tier 1 VC Backed", icon: <Zap className="w-4 h-4" /> },
            { label: "Culture", val: "High Rigor", sub: "IIT/IIM DNA", icon: <Cpu className="w-4 h-4" /> },
            { label: "Location", val: "Gurgaon", sub: "In-person / Hybrid", icon: <ShieldCheck className="w-4 h-4" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-[#050505] p-8 text-left hover:bg-white/[0.02] transition-colors group">
              <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
              <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white tracking-tighter">{stat.val}</h3>
              <p className="text-sm text-gray-500 mt-1 font-light">{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

