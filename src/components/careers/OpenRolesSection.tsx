import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, MapPin, Clock, Briefcase, Search, Terminal } from "lucide-react";

const departments = ["All", "Engineering", "Product & Design", "Business & Growth", "Partnerships"];

const roles = [
  { title: "Senior Backend Engineer", dept: "Engineering", location: "Gurgaon", type: "Full-time", experience: "3-6y", id: "BE-01" },
  { title: "Senior Frontend Engineer", dept: "Engineering", location: "Gurgaon", type: "Full-time", experience: "3-6y", id: "FE-02" },
  { title: "Mobile Engineer (React Native)", dept: "Engineering", location: "Gurgaon", type: "Full-time", experience: "2-5y", id: "ME-03" },
  { title: "Product Designer", dept: "Product & Design", location: "Gurgaon", type: "Full-time", experience: "2-5y", id: "PD-01" },
  { title: "Product Manager", dept: "Product & Design", location: "Gurgaon", type: "Full-time", experience: "3-6y", id: "PM-01" },
  { title: "Growth Lead", dept: "Business & Growth", location: "Gurgaon", type: "Full-time", experience: "4-7y", id: "GL-01" },
  { title: "Partnerships Manager", dept: "Partnerships", location: "Gurgaon", type: "Full-time", experience: "3-5y", id: "PA-01" },
];

const OpenRolesSection = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" ? roles : roles.filter((r) => r.dept === activeTab);

  return (
    <section id="roles" className="py-32 bg-[#020202] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6"
          >
            <Terminal className="w-3 h-3 text-blue-500" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400">
              Directory // Active_Recruitment
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tighter leading-none mb-6">
            Join the <span className="text-gray-600 italic">Founding Crew.</span>
          </h2>
          <p className="text-gray-500 max-w-lg font-light text-sm tracking-tight leading-relaxed">
            We are looking for operators who thrive in high-rigor, high-velocity environments. 
            Build the financial backbone for 300M+ users.
          </p>
        </div>

        {/* Cua-style Command Bar / Tabs */}
        <div className="relative z-20 flex flex-wrap justify-center gap-1 mb-12 p-1 rounded-2xl border border-white/5 bg-white/[0.02] max-w-fit mx-auto">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveTab(dept)}
              className={`px-5 py-2 rounded-xl text-[11px] font-mono uppercase tracking-widest transition-all duration-300 ${
                activeTab === dept
                  ? "bg-white text-black font-bold shadow-xl shadow-white/10"
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* The "Repository" List */}
        <div className="border border-white/10 rounded-3xl bg-[#050505] overflow-hidden shadow-2xl">
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 border-b border-white/5 bg-white/[0.02] text-[10px] font-mono uppercase tracking-[0.2em] text-gray-600">
            <div className="col-span-5">Position / ID</div>
            <div className="col-span-3 text-center">Department</div>
            <div className="col-span-2 text-center">Exp</div>
            <div className="col-span-2 text-right">Status</div>
          </div>

          <div className="divide-y divide-white/5">
            <AnimatePresence mode="popLayout">
              {filtered.map((role, i) => (
                <motion.a
                  key={role.id}
                  href={`mailto:careers@bachatt.app?subject=Application: ${role.title}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-8 py-7 hover:bg-white/[0.03] transition-all cursor-pointer relative overflow-hidden"
                >
                  {/* Hover Accent Line */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />

                  {/* Title & ID */}
                  <div className="col-span-5">
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-lg tracking-tight group-hover:text-blue-400 transition-colors">
                        {role.title}
                      </span>
                      <span className="text-[9px] font-mono text-gray-600 group-hover:text-gray-400 transition-colors">
                        UID: {role.id} // GURGAON, IN
                      </span>
                    </div>
                  </div>

                  {/* Dept (Desktop) */}
                  <div className="hidden md:flex col-span-3 justify-center">
                    <span className="px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[10px] font-mono text-gray-400 uppercase tracking-tighter">
                      {role.dept}
                    </span>
                  </div>

                  {/* Exp (Desktop) */}
                  <div className="hidden md:block col-span-2 text-center text-sm font-mono text-gray-500">
                    {role.experience}
                  </div>

                  {/* CTA */}
                  <div className="col-span-12 md:col-span-2 flex justify-end items-center gap-3">
                    <span className="text-[10px] font-mono text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                      APPLY_NOW
                    </span>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-mono text-[11px] text-gray-600 uppercase tracking-widest">
                [ No active nodes in this sector ]
              </p>
            </div>
          )}
        </div>

        {/* Footer Memo */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            Don't see a fit? Reach out to our founders.
          </p>
          <a href="mailto:careers@bachatt.app" className="text-white font-bold border-b border-white/20 hover:border-blue-500 transition-all pb-1">
            careers@bachatt.app
          </a>
        </div>
      </div>
    </section>
  );
};

export default OpenRolesSection;
