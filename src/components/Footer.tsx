import { Link } from 'react-router-dom';
import { Cpu, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-agency-darkred bg-agency-black pt-12 sm:pt-16 pb-6 sm:pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group opacity-80 hover:opacity-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-agency-darkred">
                <Cpu className="h-5 w-5 text-agency-red" />
              </div>
              <span className="text-lg font-bold tracking-tighter uppercase whitespace-nowrap">
                Orbiton <span className="text-agency-red">AI</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm max-w-sm mb-6 leading-relaxed">
              We build intelligent digital experiences. Next-generation AI websites, autonomous agents, and custom enterprise AI solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center border border-agency-darkred text-white/60 hover:text-white hover:border-agency-red hover:bg-agency-darkred transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center border border-agency-darkred text-white/60 hover:text-white hover:border-agency-red hover:bg-agency-darkred transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center border border-agency-darkred text-white/60 hover:text-white hover:border-agency-red hover:bg-agency-darkred transition-all">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6 text-sm relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-px bg-agency-red"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-mono text-white/60">
              <li><Link to="/services" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> AI Websites</Link></li>
              <li><Link to="/services" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> AI Chatbots</Link></li>
              <li><Link to="/services" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> AI Agents</Link></li>
              <li><Link to="/services" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> Automations</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6 text-sm relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-1/2 h-px bg-agency-red"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-mono text-white/60">
              <li><Link to="/about" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> About Us</Link></li>
              <li><Link to="/contact" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> Contact</Link></li>
              <li><a href="#" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> Privacy Policy</a></li>
              <li><a href="#" className="hover:text-agency-red transition-colors flex items-center gap-2"><span className="text-agency-red text-xs">&gt;</span> Terms</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-agency-darkred/50 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-mono text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Orbiton AI Agency. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Systems Online</span>
            <span className="text-agency-red flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-agency-red animate-pulse"></span>
              0ms Latency
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
