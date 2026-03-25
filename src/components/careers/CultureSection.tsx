import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Terminal, Command, Cpu, Zap } from "lucide-react";

const principles = [
  {
    label: "Velocity",
    title: "Urgency, Not Chaos",
    description: "Speed is our edge, but we never sacrifice engineering discipline. We ship fast because we think clearly.",
  },
  {
    label: "Logic",
    title: "First-Principles Only",
    description: "\"Because everyone does it\" is banned here. We solve for the user, not the herd. Every assumption is stress-tested.",
  },
  {
    label: "Access",
    title: "Radical Transparency",
    description: "Roadmaps, metrics, and fundraising are open-source to the team. No information asymmetry, ever.",
  },
  {
    label: "Execution",
    title: "End-to-End Ownership",
    description: "If you have an idea, you own it from day zero to production. No hand-offs. No waiting for permission.",
  },
];

const CultureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="culture" className="py-32 bg-[#020202] border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-blue-500" />
            <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-500">
              Protocol // Engineering_Culture
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-[0.9]">
            Built for <span className="text-gray-600 italic underline decoration-blue-500/30">Extreme Velocity.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Cua-style Terminal Window (Occupies 5 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
            
            <div className="relative rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#0F0F0F]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/5" />
                </div>
                <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">deployment_logs.sh</span>
                <Terminal className="w-3 h-3 text-gray-600" />
              </div>
              
              <div className="p-6 font-mono text-[11px] leading-relaxed">
                <p className="text-blue-400 mb-1">$ bachatt_deploy --target="30cr_users"</p>
                <p className="text-gray-500">Checking structural integrity...</p>
                <p className="text-green-500/80">[OK] IIT/IIM Rigor standards met.</p>
                <p className="text-green-500/80">[OK] Ownership verified (End-to-End).</p>
                <p className="text-gray-500 mt-2">-----------------------------------</p>
                <p className="text-white mt-2 font-bold animate-pulse">{`> STATUS: SHIPPING_AT_BREAKNECK_SPEED`}</p>
                <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/5">
                  <p className="text-[10px] text-gray-400 tracking-tighter italic">
                    "We don't do hierarchies. We do impact."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: High-Contrast Principles (Occupies 7 columns) */}
          <div className="lg:col-span-7 space-y-4">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative flex items-start gap-6 p-6 rounded-xl border border-white/5 bg-transparent hover:bg-white/[0.02] hover:border-white/10 transition-all duration-300"
              >
                {/* Step Indicator */}
                <div className="flex flex-col items-center gap-2">
                  <div className="text-[10px] font-mono text-blue-500 group-hover:scale-110 transition-transform">0{i + 1}</div>
                  <div className="w-[1px] h-full bg-white/10 group-hover:bg-blue-500/50 transition-colors" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-gray-600 bg-white/5 px-2 py-0.5 rounded">
                      {p.label}
                    </span>
                    <h4 className="text-xl font-bold text-white tracking-tight">{p.title}</h4>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed font-light max-w-xl">
                    {p.description}
                  </p>
                </div>
                
                <Command className="w-4 h-4 text-white/5 group-hover:text-white/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
