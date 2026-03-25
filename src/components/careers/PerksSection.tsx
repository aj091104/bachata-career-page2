import { motion } from "framer-motion";
import { Laptop, Plane, GraduationCap, HeartPulse, Coffee, Rocket, BadgeIndianRupee, Clock, Plus } from "lucide-react";

const perks = [
  { icon: BadgeIndianRupee, title: "Equity Allocation", desc: "Meaningful ESOP grants — you're an owner of the mission." },
  { icon: Laptop, title: "Hardware Stack", desc: "Top-tier MacBook setup + ergonomic standing desk infrastructure." },
  { icon: HeartPulse, title: "Full Coverage", desc: "Comprehensive health protocols for you and your dependents." },
  { icon: GraduationCap, title: "Knowledge Fund", desc: "Annual stipend for elite courses, conferences, and literature." },
  { icon: Plane, title: "Sync Offsites", desc: "Quarterly strategic retreats to recalibrate and celebrate." },
  { icon: Coffee, title: "High-Fuel Pantry", desc: "Unlimited chai, snacks, and caffeine to power the revolution." },
  { icon: Clock, title: "Async-First", desc: "We optimize for deep work and results, not hours on a clock." },
  { icon: Rocket, title: "Career Velocity", desc: "Outsized responsibility in a high-growth Series A+ environment." },
];

const PerksSection = () => {
  return (
    <section id="perks" className="py-32 bg-[#020202] relative border-t border-white/5">
      
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="container mx-auto px-6">
        {/* Header with Cua-style alignment */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-500 mb-4">
              [ resources_&_support ]
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
              Fueling the <span className="text-gray-600 italic">Core Team.</span>
            </h3>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-4 text-gray-500 font-mono text-[10px] uppercase tracking-widest border border-white/10 px-4 py-2 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Active_Benefits: 08
          </motion.div>
        </div>

        {/* Cua Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {perks.map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-2xl border border-white/5 bg-[#050505] hover:bg-white/[0.03] hover:border-white/20 transition-all duration-500 overflow-hidden"
            >
              {/* Corner Plus Decoration */}
              <Plus className="absolute top-4 right-4 w-3 h-3 text-white/5 group-hover:text-blue-500/40 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-blue-500/50 group-hover:bg-blue-500/5 transition-all duration-500">
                  <perk.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </div>
                
                <h4 className="text-white font-bold text-lg tracking-tight mb-2">
                  {perk.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed font-light">
                  {perk.desc}
                </p>
              </div>

              {/* Bottom Glow Effect */}
              <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-500/10 blur-[40px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Technical Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4"
        >
          <p className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em]">
            // All benefits subject to annual refresh cycles
          </p>
          <div className="flex gap-6">
             <span className="text-[10px] font-mono text-gray-400">MEMO: BH-2024-RESOURCES</span>
             <span className="text-[10px] font-mono text-gray-400">ENCRYPTION: AES-256-GCM</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerksSection;
