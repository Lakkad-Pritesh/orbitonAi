import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Cpu, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-agency-darkred/30 bg-agency-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="relative flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-xl bg-agency-darkred group-hover:bg-agency-crimson transition-colors">
              <Cpu className="h-5 sm:h-6 w-5 sm:w-6 text-agency-red" />
              <div className="absolute inset-0 rounded-xl border border-agency-red/50 scale-110 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all"></div>
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tighter uppercase whitespace-nowrap">
              Orbiton <span className="text-agency-red">AI</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wider font-semibold">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative py-2 text-white/70 hover:text-white transition-colors"
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-agency-red"
                  />
                )}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-0 sm:ml-4 px-4 sm:px-6 py-2 sm:py-2.5 bg-agency-darkred hover:bg-agency-crimson transition-colors uppercase text-xs font-bold tracking-widest relative group overflow-hidden border border-agency-red/30 hover:border-agency-red"
            >
              <span className="relative z-10 text-white">Get Started</span>
              <div className="absolute inset-0 bg-agency-red transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out z-0"></div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-agency-black border-b border-agency-darkred p-4 shadow-xl shadow-agency-crimson/10"
        >
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`p-3 text-sm uppercase tracking-wider font-semibold border-l-2 ${
                  location.pathname === link.path ? 'border-agency-red text-agency-red bg-agency-darkred/20' : 'border-transparent text-white/70 hover:bg-white/5'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
               to="/contact"
               className="mt-4 w-full p-4 text-center bg-agency-darkred border border-agency-red text-white uppercase text-xs font-bold tracking-widest"
               onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
