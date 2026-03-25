import { motion } from "framer-motion";
import { Zap, Shield, Users, TrendingUp, Target, Heart, ChevronRight } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Massive TAM",
    code: "market_cap: 30Cr+",
    description: "India's self-employed earn daily but face huge cash flow gaps. We're the first to solve this at scale.",
  },
  {
    icon: Zap,
    title: "0 → 1 Energy",
    code: "velocity: high",
    description: "Series A+ backing. Every line of code ships to production. Every architectural decision matters.",
  },
  {
    icon: Shield,
    title: "World-Class DNA",
    code: "pedigree: IIT/IIM",
    description: "Learn from ex-BCG partners and unicorn leaders who've built and scaled systems from scratch.",
  },
  {
    icon: TrendingUp,
    title: "Rocket-Ship Growth",
    code: "growth: compounding",
    description: "Backed by Lightspeed, Accel & Infoedge. We aren't just growing; we are defining a category.",
  },
  {
    icon: Users,
    title: "Real Impact",
    code: "reach: bharat",
    description: "Build features that directly improve the financial health of the people who power India's economy.",
  },
  {
    icon: Heart,
    title: "Radical Candor",
    code: "culture: open_source",
    description: "Flat hierarchy. Product roadmaps and metrics are open-source to every single team member.",
  },
];

const WhyBachattSection = () => {
  return (
    <section id="why" className="py-32 bg-[#020202] relative overflow-hidden">
      {/* Decorative side glow */}
      <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-500 mb-4">
              [ system_advantages ]
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none">
              Not another fintech. <br />
              <span className="text-gray-500 italic">The financial OS.</span>
            </h3>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-sm text-sm font-light leading-relaxed border-l border-white/10 pl-6"
          >
            We're building the infrastructure for Bharat's self-employed. 
            High-performance engineering meets real-world impact.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group relative p-10 bg-[#050505] hover:bg-[#0A0A0A] transition-all duration-500"
            >
              {/* Top Row: Icon & Status */}
              <div className="flex justify-between items-start mb-12">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-all duration-500">
                  <feature.icon className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest pt-1">
                  {feature.code}
                </span>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  {feature.title}
                  <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500" />
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>

        {/* Cua-style Footer Link */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 flex justify-center"
        >
          <div className="px-6 py-3 rounded-full border border-white/5 bg-white/[0.02] flex items-center gap-4">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Interested in our stack?</span>
            <div className="h-4 w-[1px] bg-white/10" />
            <button className="text-[10px] font-mono text-white uppercase tracking-widest hover:text-blue-400 transition-colors">
              View_Tech_Manifesto →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyBachattSection;
