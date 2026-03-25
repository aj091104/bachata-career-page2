import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, Sparkles, Terminal } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 md:py-48 relative overflow-hidden bg-[#020202]">
      {/* Cua-style Ambient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full opacity-50" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="container mx-auto px-6 relative z-10"
      >
        <div className="max-w-4xl mx-auto border border-white/10 bg-[#050505] rounded-[2.5rem] p-8 md:p-20 text-center relative overflow-hidden group shadow-2xl">
          {/* Subtle Grid Overlay inside the box */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity" 
               style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 0)`, backgroundSize: '24px 24px' }} />

          {/* Top Decorative Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-8 group-hover:border-blue-500/50 transition-colors duration-500">
            <Sparkles className="w-8 h-8 text-blue-500" />
          </div>

          <h2 className="text-4xl md:text-7xl font-bold text-white tracking-[ -0.04em] leading-[0.9] mb-6">
            We prioritize <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">outliers over roles.</span>
          </h2>
          
          <p className="text-gray-500 max-w-lg mx-auto text-lg font-light leading-relaxed mb-12 tracking-tight">
            If you're an engineer, designer, or operator building for the next 300 million, 
            reach out even if you don't see a "slot."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#roles"
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-white text-black font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Browse Open Nodes
            </a>
            <a
              href="mailto:careers@bachatt.app"
              className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/10 bg-white/5 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3 group"
            >
              <Mail className="w-4 h-4 group-hover:text-blue-400" />
              Direct_Line
            </a>
          </div>

          {/* Footer Metadata */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-x-8 gap-y-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Terminal className="w-3 h-3" />
              bachatt_hq: gurgaon_india
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              status: actively_scaling
            </div>
          </div>
        </div>
      </motion.div>

      {/* Final Logo Seal */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 text-center opacity-20"
      >
        <span className="text-sm font-bold tracking-[0.5em] text-white uppercase italic">Bachatt.Core</span>
      </motion.div>
    </section>
  );
};

export default CTASection;
