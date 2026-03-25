import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ArrowRight, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Mission", href: "#mission" },
    { label: "Engineering", href: "#culture" },
    { label: "Benefits", href: "#perks" },
    { label: "Openings", href: "#roles" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center p-6 pointer-events-none font-sans">
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="pointer-events-auto">
        <div className={`flex items-center gap-8 h-12 px-6 rounded-full border transition-all duration-500 ${
          isScrolled ? "bg-black/80 border-white/10 backdrop-blur-md shadow-2xl" : "bg-transparent border-transparent"
        }`}>
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-5 h-5 bg-blue-600 rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500" />
            <span className="font-bold text-white text-[14px] tracking-tighter uppercase italic">Bachatt<span className="text-blue-500">.</span>app</span>
          </a>

          <div className="hidden md:flex items-center gap-2">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#roles" className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-tight hover:scale-105 transition-transform">
              Join the Crew <ArrowRight className="w-3 h-3" />
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;


