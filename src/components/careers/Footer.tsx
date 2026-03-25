import { Terminal, Globe, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020202] pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Brand & Mission Block */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-sm rotate-45">
                <span className="text-black font-black text-[10px] -rotate-45">B</span>
              </div>
              <span className="text-white font-bold tracking-tighter uppercase italic text-sm">
                Bachatt<span className="text-blue-500">.</span>app
              </span>
            </div>
            <p className="text-gray-500 text-xs font-light leading-relaxed max-w-sm tracking-tight">
              Building the financial operating system for 30 Crore+ self-employed Indians. 
              Engineering high-trust systems for the backbone of Bharat.
            </p>
          </div>

          {/* Infrastructure Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono text-white uppercase tracking-[0.3em] mb-4">Infrastructure</h4>
            <nav className="flex flex-col gap-2">
              <a href="https://bachattapp.com" className="group flex items-center gap-2 text-[11px] font-mono text-gray-500 hover:text-white transition-colors">
                <Globe className="w-3 h-3 group-hover:text-blue-500 transition-colors" />
                // MAIN_GATEWAY
              </a>
              <a href="https://www.linkedin.com/company/bachattapp" className="group flex items-center gap-2 text-[11px] font-mono text-gray-500 hover:text-white transition-colors">
                <Linkedin className="w-3 h-3 group-hover:text-blue-500 transition-colors" />
                // NETWORK_STATUS
              </a>
            </nav>
          </div>

          {/* Support Block */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono text-white uppercase tracking-[0.3em] mb-4">Communication</h4>
            <a href="mailto:careers@bachatt.app" className="group block p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/20 transition-all">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-500" />
                <span className="text-[11px] font-mono text-gray-300">careers@bachatt.app</span>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 text-[9px] font-mono text-gray-600 uppercase tracking-widest">
            <span>© {currentYear} BACHATT_SYSTEMS</span>
            <span className="hidden md:block">LOC: 28.4595° N, 77.0266° E</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
              BUILD: V2.0.46
            </div>
          </div>
          
          <div className="text-[9px] font-mono text-gray-700 tracking-tighter">
            ENCRYPTED_CONNECTION_SECURED
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
