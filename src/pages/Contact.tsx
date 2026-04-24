import { motion } from 'motion/react';
import { Terminal, Copy, Mail, MapPin, Send } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    requirements: ''
  });

  const handleCopy = () => {
    navigator.clipboard.writeText('hello@orbitonai.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    alert('System initiated. Transmission sent.');
    setFormData({ name: '', email: '', company: '', requirements: '' });
  };

  return (
    <div className="w-full relative min-h-screen">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16">
          
          {/* Left Column: Heading and Info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col relative"
          >
            <div className="inline-flex items-center gap-2 border border-agency-red/50 bg-agency-darkred/30 px-3 py-1 text-xs font-mono text-agency-red uppercase tracking-widest w-fit mb-4 sm:mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agency-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-agency-red"></span>
              </span>
              COMMUNICATION_LINK_ESTABLISHED
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4 sm:mb-6 leading-[0.9]">
              Establish <br />
              <span className="text-agency-red">Connection.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed mb-8 sm:mb-12 max-w-md">
              Initiate a transmission. Describe your system requirements and our orchestration team will design a deployment architecture within 24 hours.
            </p>

            {/* Brutalist Info Cards */}
            <div className="grid gap-3 sm:gap-4 font-mono text-xs sm:text-sm">
              <div className="border border-agency-darkred bg-black p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-agency-red transition-colors">
                 <div className="flex items-center gap-3 sm:gap-4">
                    <Mail className="w-4 sm:w-5 h-4 sm:h-5 text-agency-red flex-shrink-0" />
                    <div>
                      <div className="text-white/40 uppercase tracking-widest text-[10px] sm:text-xs mb-1">Direct Comms</div>
                      <div className="text-white text-sm sm:text-base">hello@orbitonai.com</div>
                    </div>
                 </div>
                 <button 
                  onClick={handleCopy}
                  className="p-2 border border-agency-darkred hover:border-agency-red hover:bg-agency-darkred/30 transition-colors flex items-center gap-2 whitespace-nowrap flex-shrink-0"
                 >
                   <Copy className="w-3 sm:w-4 h-3 sm:h-4" />
                   <span className="uppercase text-[10px] sm:text-xs">{copied ? 'Copied' : 'Copy'}</span>
                 </button>
              </div>

              <div className="border border-agency-darkred bg-black p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 hover:border-agency-red">
                 <div className="flex items-center gap-3 sm:gap-4">
                    <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-agency-red flex-shrink-0" />
                    <div>
                      <div className="text-white/40 uppercase tracking-widest text-[10px] sm:text-xs mb-1">Server Location</div>
                      <div className="text-white text-sm sm:text-base">US-East-1 (Global Edge)</div>
                    </div>
                 </div>
              </div>

              <div className="border border-agency-darkred bg-black p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 hover:border-agency-red">
                 <div className="flex items-center gap-3 sm:gap-4">
                    <Terminal className="w-4 sm:w-5 h-4 sm:h-5 text-agency-red flex-shrink-0" />
                    <div>
                      <div className="text-white/40 uppercase tracking-widest text-[10px] sm:text-xs mb-1">Status</div>
                      <div className="text-agency-red font-bold animate-pulse text-sm sm:text-base">Accepting Inputs</div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border bg-black border-agency-darkred p-6 sm:p-8 md:p-12 relative shadow-2xl"
          >
             {/* Decorative corners */}
             <div className="absolute top-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-l-2 border-agency-red pointer-events-none"></div>
             <div className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-agency-red pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-agency-red pointer-events-none"></div>
             <div className="absolute bottom-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-r-2 border-agency-red pointer-events-none"></div>

             <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-6 sm:mb-8 flex items-center gap-3">
               <span className="text-agency-red">&gt;</span> Initialize Request
             </h2>

             <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6">
                <div className="flex flex-col gap-2">
                   <label htmlFor="name" className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/50">Operator Name *</label>
                   <input 
                     type="text" 
                     id="name" 
                     name="name" 
                     required
                     value={formData.name}
                     onChange={handleChange}
                     className="bg-agency-black border border-agency-darkred focus:border-agency-red outline-none p-3 sm:p-4 text-white text-sm sm:text-base font-mono placeholder-white/20 transition-colors"
                     placeholder="John Doe"
                   />
                </div>

                <div className="flex flex-col gap-2">
                   <label htmlFor="email" className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/50">Transmission Terminal (Email) *</label>
                   <input 
                     type="email" 
                     id="email" 
                     name="email" 
                     required
                     value={formData.email}
                     onChange={handleChange}
                     className="bg-agency-black border border-agency-darkred focus:border-agency-red outline-none p-3 sm:p-4 text-white text-sm sm:text-base font-mono placeholder-white/20 transition-colors"
                     placeholder="john@enterprise.com"
                   />
                </div>

                <div className="flex flex-col gap-2">
                   <label htmlFor="company" className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/50">Organization Entity</label>
                   <input 
                     type="text" 
                     id="company" 
                     name="company" 
                     value={formData.company}
                     onChange={handleChange}
                     className="bg-agency-black border border-agency-darkred focus:border-agency-red outline-none p-3 sm:p-4 text-white text-sm sm:text-base font-mono placeholder-white/20 transition-colors"
                     placeholder="Global Corp Inc."
                   />
                </div>

                <div className="flex flex-col gap-2">
                   <label htmlFor="requirements" className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/50">System Requirements *</label>
                   <textarea 
                     id="requirements" 
                     name="requirements" 
                     required
                     value={formData.requirements}
                     onChange={handleChange}
                     rows={5}
                     className="bg-agency-black border border-agency-darkred focus:border-agency-red outline-none p-3 sm:p-4 text-white text-sm sm:text-base font-mono placeholder-white/20 transition-colors resize-none"
                     placeholder="Describe the workflows, agents, or architecture required..."
                   ></textarea>
                </div>

                <button 
                  type="submit"
                  className="mt-2 sm:mt-4 px-6 sm:px-8 py-4 sm:py-5 bg-agency-red text-black font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-colors flex items-center justify-center gap-2 sm:gap-3 w-full group"
                >
                  <Send className="w-3 sm:w-4 h-3 sm:h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Execute Transmission
                </button>
             </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
