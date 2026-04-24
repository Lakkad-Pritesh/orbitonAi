import { motion } from 'framer-motion';
import { SplineScene } from '../components/SplineScene';
import { StaticHero } from '../components/StaticHero';
import { Target, Zap, Shield, FileCode2, Brain, Cpu, Network, Bot, Layers } from 'lucide-react';

const engagementProtocol = [
    {
        step: "01",
        title: "Discovery & Scoping",
        icon: <Target className="w-8 h-8 text-agency-red" />,
        description: "We begin by embedding with your team to perform a comprehensive audit of your existing workflows, data infrastructure, and business objectives. The goal is to identify high-impact automation opportunities."
    },
    {
        step: "02",
        title: "System Design & Prototyping",
        icon: <Layers className="w-8 h-8 text-agency-red" />,
        description: "Our architects design a bespoke AI system, outlining the agent architecture, data pipelines, and security protocols. We build and test a functional prototype to validate the core mechanics."
    },
    {
        step: "03",
        title: "MVP Deployment & Iteration",
        icon: <Zap className="w-8 h-8 text-agency-red" />,
        description: "We deploy a Minimum Viable Product (MVP) into a live environment to gather real-world performance data. This data informs rapid, iterative improvements to the system's capabilities and efficiency."
    },
    {
        step: "04",
        title: "Scaling & Enterprise Integration",
        icon: <Network className="w-8 h-8 text-agency-red" />,
        description: "Once the MVP has proven its ROI, we scale the solution, hardening the infrastructure for enterprise-grade reliability and integrating it deeply with your existing software stack."
    }
];

export default function About() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="relative min-h-[70vh] pt-12 md:10 pb-25 border-b border-agency-darkred overflow-hidden">
        <div className="absolute inset-0 bg-agency-black bg-[radial-gradient(#3D0000_1px,transparent_1px)] bg-size-[32px_32px] opacity-20"></div>

        {/* Spline Full Background with Static Fallback */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-auto">
          <SplineScene 
            scene="https://prod.spline.design/i6pfmBLRjf6GrIGD/scene.splinecode"
            fallback={<StaticHero />}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-2 max-w-3xl pointer-events-none"
          >
            <div className="inline-flex items-center gap-2 border border-agency-darkred bg-agency-black/50 backdrop-blur-sm px-3 py-1 text-xs font-mono text-white/50 uppercase tracking-widest mb-2 w-fit">
              <span>ORIGIN_STORY</span>
            </div>
            <h1 className="bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5 text-4xl sm:text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-4 leading-[0.9]">
              Human <br/>
              <span className="text-gradient">Obsolete.</span>
            </h1>
            <div className="flex flex-col gap-6 sm:gap-8 mt-2 sm:mt-2">
              <p className="text-base sm:text-lg md:text-xl text-white/80 font-light leading-relaxed bg-black/20 p-3 sm:p-4 rounded-lg backdrop-blur-sm border border-white/5">
                Orbiton AI was founded on a singular premise: the era of manual digital operations is over. We exist to transition forward-thinking enterprises from human speed to AI speed.
              </p>
              <div className="space-y-4 font-mono text-sm border-l-2 border-agency-darkred pl-6 bg-black/20 p-4 rounded-r-lg backdrop-blur-sm">
                <p className="text-white/60">
                  <span className="text-agency-red font-bold">EST:</span> 2024
                </p>
                <p className="text-white/60">
                  <span className="text-agency-red font-bold">HQ:</span> Cloud Native
                </p>
                <p className="text-white/60">
                  <span className="text-agency-red font-bold">MISSION:</span> Automate everything.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Manifesto / Grid */}
      <section className="py-16 sm:py-24 relative overflow-hidden" >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/70"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" >
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-10 sm:mb-16 text-center">Core System <span className="text-agency-red">Values</span></h2>
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-agency-darkred/50 border border-agency-darkred relative z-10">
           <div className="bg-black p-6 sm:p-12 group hover:bg-agency-darkred/10 transition-all duration-300">
              <Zap className="w-6 sm:w-8 h-6 sm:h-8 text-agency-red mb-4 sm:mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-3 sm:mb-4 group-hover:text-agency-red transition-colors">Velocity &gt; Perfection</h3>
              <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed">
                 In the AI era, speed is the only defensible moat. We deploy MVP systems rapidly, using live data to guide evolutionary leaps. We don't wait; we iterate.
              </p>
           </div>
           
           <div className="bg-black p-6 sm:p-12 group hover:bg-agency-darkred/10 transition-all duration-300">
              <Target className="w-6 sm:w-8 h-6 sm:h-8 text-agency-red mb-4 sm:mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-3 sm:mb-4 group-hover:text-agency-red transition-colors">Outcome Oriented</h3>
              <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed">
                 We don't sell "AI magic" or hype. We sell reduced headcount costs, increased pipeline conversion, and mathematically provable ROI through automation.
              </p>
           </div>
           
           <div className="bg-black p-6 sm:p-12 group hover:bg-agency-darkred/10 transition-all duration-300">
              <Shield className="w-6 sm:w-8 h-6 sm:h-8 text-agency-red mb-4 sm:mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-3 sm:mb-4 group-hover:text-agency-red transition-colors">Secure Architecture</h3>
              <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed">
                 Enterprise AI requires enterprise security. Our agents and LLM wrapper architectures respect data sovereignty, PII constraints, and role-based access inherently.
              </p>
           </div>
           
           <div className="bg-black p-6 sm:p-12 group hover:bg-agency-darkred/10 transition-all duration-300">
              <FileCode2 className="w-6 sm:w-8 h-6 sm:h-8 text-agency-red mb-4 sm:mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight mb-3 sm:mb-4 group-hover:text-agency-red transition-colors">Code as Leverage</h3>
              <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed">
                 We believe a single high-quality prompt, wrapped in robust engineering, replaces a department. We build the architecture that enables that leverage.
              </p>
           </div>
        </div>
        </div>
      </section>

      {/* Stats/Image Split (Brutalist style) */}
      <section className="py-16 sm:py-24 border-t border-b border-agency-darkred bg-agency-black" style={{ backgroundImage: 'url(/neural-network.svg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-8 sm:gap-16 items-center">
              <div className="w-full lg:w-1/2 relative">
                  <div className="aspect-square bg-black border border-agency-darkred relative overflow-hidden flex flex-col p-6 gap-4">
                     {/* Subtle dot grid background */}
                     <div className="absolute inset-0 bg-[radial-gradient(#3D0000_1px,transparent_1px)] bg-size-[20px_20px] opacity-30 pointer-events-none"></div>

                     {/* Top header */}
                     <div className="relative z-10 flex items-center justify-between ">
                        <div className="flex items-center gap-2 ">
                           <Brain className="w-4 h-4 text-agency-red" />
                           <span className="font-mono text-xs text-agency-red uppercase tracking-widest">AI_ENGINE_v2.0</span>
                        </div>
                        <div className="flex items-center gap-1">
                           <motion.div animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.4, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-agency-red" />
                           <span className="font-mono text-[9px] text-agency-red/50 uppercase">LIVE</span>
                        </div>
                     </div>

                     {/* Neural network SVG */}
                     <div className="relative z-10 flex-1 flex items-center justify-center">
                        <svg viewBox="0 0 300 260" className="w-full h-full max-h-65">
                           {/* Layer labels */}
                           <text x="20" y="14" fill="#CC000066" fontSize="8" fontFamily="monospace" textAnchor="middle">INPUT</text>
                           <text x="150" y="14" fill="#CC000066" fontSize="8" fontFamily="monospace" textAnchor="middle">HIDDEN</text>
                           <text x="280" y="14" fill="#CC000066" fontSize="8" fontFamily="monospace" textAnchor="middle">OUTPUT</text>

                           {/* Connections: input -> hidden */}
                           {[50,100,150,200,230].map((hy, hi) =>
                              [60,110,160,210].map((iy, ii) => (
                                 <line key={`ih-${hi}-${ii}`} x1="20" y1={iy} x2="150" y2={hy} stroke="#CC0000" strokeWidth="0.5" opacity="0.2"/>
                              ))
                           )}
                           {/* Connections: hidden -> output */}
                           {[80,160].map((oy, oi) =>
                              [50,100,150,200,230].map((hy, hi) => (
                                 <line key={`ho-${oi}-${hi}`} x1="150" y1={hy} x2="280" y2={oy} stroke="#CC0000" strokeWidth="0.5" opacity="0.2"/>
                              ))
                           )}

                           {/* Input nodes */}
                           {[60,110,160,210].map((y, i) => (
                              <g key={`in-${i}`}>
                                 <circle cx="20" cy={y} r="9" fill="#0a0a0a" stroke="#CC0000" strokeWidth="1" opacity="0.7"/>
                                 <motion.circle cx="20" cy={y} r="9" fill="#CC0000" opacity={0} animate={{ opacity: [0, 0.3, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }} />
                              </g>
                           ))}

                           {/* Hidden nodes */}
                           {[50,100,150,200,230].map((y, i) => (
                              <g key={`hn-${i}`}>
                                 <circle cx="150" cy={y} r="10" fill="#0a0a0a" stroke="#CC0000" strokeWidth="1.2" opacity="0.8"/>
                                 <motion.circle cx="150" cy={y} r="10" fill="#CC0000" opacity={0} animate={{ opacity: [0, 0.4, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.3 + 0.2 }} />
                              </g>
                           ))}

                           {/* Output nodes */}
                           {[80,160].map((y, i) => (
                              <g key={`on-${i}`}>
                                 <circle cx="280" cy={y} r="12" fill="#0a0a0a" stroke="#CC0000" strokeWidth="1.5" opacity="0.9"/>
                                 <motion.circle cx="280" cy={y} r="12" fill="#CC0000" opacity={0} animate={{ opacity: [0, 0.5, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5 + 0.6 }} />
                              </g>
                           ))}

{/* Data flow pulses: input -> hidden */}
                            {[0,1,2,3].map(i => {
                               const inputYs = [60,110,160,210];
                               const hiddenYs = [50,100,150,200];
                               return (
                               <motion.circle key={`p1-${i}`} r="3" fill="#CC0000"
                                  cx={20}
                                  cy={inputYs[i]}
                                  animate={{ cx: [20, 150], cy: [inputYs[i], hiddenYs[i]], opacity: [0.8, 0] }}
                                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.5, ease: 'linear' }}
                               />
                            )})}
                            {/* Data flow pulses: hidden -> output */}
                            {[0,1].map(i => {
                               const hiddenYs = [100,150];
                               const outputYs = [80,160];
                               return (
                               <motion.circle key={`p2-${i}`} r="3" fill="#CC0000"
                                  cx={150}
                                  cy={hiddenYs[i]}
                                  animate={{ cx: [150, 280], cy: [hiddenYs[i], outputYs[i]], opacity: [0.8, 0] }}
                                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.6 + 0.8, ease: 'linear' }}
                               />
                            )})}
                        </svg>
                     </div>

                     {/* AI Tech stack pills */}
                     <div className="relative z-10 flex flex-col gap-2">
                        <div className="flex flex-wrap gap-1.5">
                           {[
                              { label: 'LLM', icon: <Brain className="w-2.5 h-2.5" /> },
                              { label: 'GPT-4o', icon: <Cpu className="w-2.5 h-2.5" /> },
                              { label: 'Claude', icon: <Bot className="w-2.5 h-2.5" /> },
                              { label: 'RAG', icon: <Layers className="w-2.5 h-2.5" /> },
                              { label: 'Agents', icon: <Network className="w-2.5 h-2.5" /> },
                           ].map(({ label, icon }) => (
                              <span key={label} className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono border border-agency-red/50 text-agency-red/80 uppercase tracking-wider bg-agency-red/5">
                                 {icon}{label}
                              </span>
                           ))}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                           {['Embeddings', 'Fine-Tuning', 'Vector DB', 'Inference'].map((tag) => (
                              <span key={tag} className="px-2 py-0.5 text-[9px] font-mono border border-white/10 text-white/30 uppercase tracking-wider">
                                 {tag}
                              </span>
                           ))}
                        </div>
                     </div>

                     {/* Scanning line */}
                     <motion.div
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-agency-red/30 to-transparent z-20 pointer-events-none"
                        style={{ position: 'absolute' }}
                     />


                     {/* Corner accents */}
                     <div className="absolute top-3 right-3 flex items-center gap-1 z-10">
                        <Cpu className="w-3 h-3 text-agency-red/40" />
                        <span className="font-mono text-[9px] text-agency-red/40 uppercase">NEURAL_NET</span>
                     </div>
                  </div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col gap-6">
                 <div>
                    <h2 className="text-4xl font-bold uppercase tracking-tighter mb-6 bg-black/20 p-2 sm:p-3 rounded-lg backdrop-blur-sm border border-white/5">The Orbiton <span className="text-agency-red">Advantage</span></h2>
                    <p className="text-white/60 font-light leading-relaxed bg-black/20 p-2 sm:p-3 rounded-lg backdrop-blur-sm border border-white/5 ">
                       Traditional agencies build software. We build systems that build software. Our proprietary tech stack allows us to deploy custom AI solutions 4x faster than traditional development shops, with radically lower maintenance overhead.
                    </p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6 font-mono">
                    <div className="border-l-2 border-agency-red pl-4  bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5">
                       <div className="text-4xl font-black text-white mb-2">~14<span className="text-agency-red text-xl">days</span></div>
                       <div className="text-xs uppercase text-white/50 tracking-widest">Avg. Deployment Time</div>
                    </div>
                    <div className="border-l-2 border-agency-red pl-4  bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5">
                       <div className="text-4xl font-black text-white mb-2">&gt;80<span className="text-agency-red text-xl">%</span></div>
                       <div className="text-xs uppercase text-white/50 tracking-widest">Process Automation</div>
                    </div>
                    <div className="border-l-2 border-agency-red pl-4  bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5">
                       <div className="text-4xl font-black text-white mb-2">∞</div>
                       <div className="text-xs uppercase text-white/50 tracking-widest">Scalability</div>
                    </div>
                    <div className="border-l-2 border-agency-red pl-4  bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5">
                       <div className="text-4xl font-black text-white mb-2">24<span className="text-agency-red text-xl">/7</span></div>
                       <div className="text-xs uppercase text-white/50 tracking-widest">System Operation</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}