import React from 'react';
import { motion } from 'motion/react';
import { SplineScene } from '../components/SplineScene';
import { StaticHero } from '../components/StaticHero';
import { ArrowRight, Terminal, Bot, Globe, Cpu, Brain, Zap, Network, MessageSquare, BarChart3, Lock, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[98vh] flex flex-col justify-center pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-agency-black bg-[radial-gradient(#3D0000_1px,transparent_1px)] bg-size-[32px_32px] opacity-30"></div>
        
        {/* Spline Full Background with Static Fallback */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden pointer-events-auto">
          <SplineScene 
            scene="https://prod.spline.design/i6pfmBLRjf6GrIGD/scene.splinecode"
            fallback={<StaticHero />}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 max-w-3xl pointer-events-none"
          >
            <div className="inline-flex items-center gap-2 border border-agency-red/50 bg-agency-darkred/50 backdrop-blur-sm px-3 py-1 text-xs font-mono text-agency-red uppercase tracking-widest w-fit shadow-lg shadow-agency-red/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-agency-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-agency-red"></span>
              </span>
              INITIATING AI TRANSFORMATION
            </div>
            
            <h1 className=" bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5 text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold uppercase tracking-tighter leading-[0.85] drop-shadow-xl text-white">
              Future <br />
              <p className="text-gradient ">Engineered.</p>
            </h1>
            
            <p className=" text-base sm:text-lg md:text-xl text-white/90 max-w-2xl font-light leading-relaxed bg-black/30 p-3 sm:p-4 rounded-xl border border-white/5 backdrop-blur-sm shadow-xl">
              We design, build, and deploy autonomous AI systems, intelligent websites, and specialized chatbots that scale your business operations to superhuman levels.
            </p>
            
            <div className="mt-4 sm:mt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-fit pointer-events-auto">
              <Link to="/contact" className="px-6 sm:px-8 py-3 sm:py-4 bg-agency-red text-black font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-colors flex items-center justify-center gap-2 group shadow-lg shadow-agency-red/20">
                Deploy Solutions
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="px-6 sm:px-8 py-3 sm:py-4 border border-agency-red bg-agency-black/60 backdrop-blur-md text-white font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-agency-darkred transition-colors flex items-center justify-center">
                Explore Tech Stack
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Marquee (Tailwind arbitrary value for keyframes won't work perfectly without defining it in tailwind config, so applying standard inline animation or we will define it) */}
        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 20s linear infinite;
            }
          `}
        </style>
        <div className="absolute bottom-0 w-full overflow-hidden border-t border-b border-agency-darkred bg-agency-black py-5">
          <div className="flex whitespace-nowrap animate-marquee w-fit">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-8 px-4 items-center shrink-0">
                <span className="text-agency-red/80 font-mono text-sm uppercase">&lt;AI.WEBSITES/&gt;</span>
                <span className="text-agency-darkred">•</span>
                <span className="text-agency-red/80 font-mono text-sm uppercase">&lt;AUTONOMOUS.AGENTS/&gt;</span>
                <span className="text-agency-darkred">•</span>
                <span className="text-agency-red/80 font-mono text-sm uppercase">&lt;SMART.BOTS/&gt;</span>
                <span className="text-agency-darkred">•</span>
                <span className="text-agency-red/80 font-mono text-sm uppercase">&lt;WORKFLOW.AUTOMATION/&gt;</span>
                <span className="text-agency-darkred">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Logo Section (Brutalist) */}
      <section className="py-20 border-b border-agency-darkred bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
             <div className="flex flex-col">
               <span className="text-3xl sm:text-5xl font-bold tracking-tighter">99.9%</span>
               <span className="text-xs uppercase tracking-widest text-white/50 font-mono mt-2">Uptime Guaranteed</span>
             </div>
             <div className="flex flex-col relative">
               <span className="text-3xl sm:text-5xl font-bold tracking-tighter text-agency-red">10x</span>
               <span className="text-xs uppercase tracking-widest text-white/50 font-mono mt-2">Efficiency Boost</span>
             </div>
             <div className="flex flex-col">
               <span className="text-3xl sm:text-5xl font-bold tracking-tighter">24/7</span>
               <span className="text-xs uppercase tracking-widest text-white/50 font-mono mt-2">Autonomous Ops</span>
             </div>
             <div className="flex flex-col">
               <span className="text-3xl sm:text-5xl font-bold tracking-tighter">0</span>
               <span className="text-xs uppercase tracking-widest text-white/50 font-mono mt-2">Human Error</span>
             </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-10 relative bg-agency-black overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-grid-pattern opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 md:mb-16 gap-6">
            <div>
              <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter">Core<br/><span className="text-agency-red">Protocols</span></h2>
            </div>
            <Link to="/services" className="text-sm uppercase tracking-widest font-mono border-b border-agency-red pb-1 hover:text-white text-agency-red transition-colors flex items-center gap-2">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Globe className="w-8 h-8 text-agency-red" />}
              number="01"
              title="AI-Native Websites"
              desc="Next-generation web properties equipped with built-in intelligence, dynamic personalization, and generative UI tailored to every visitor."
              isActive
            />            
            <ServiceCard 
              icon={<Bot className="w-8 h-8 text-agency-red" />}
              number="02" 
              title="Cognitive Chatbots"
              desc="Not your standard decision tree. Our bots understand deep context, manage multi-turn sentiment, and resolve complex queries autonomously."
              
            />
            <ServiceCard 
              icon={<Globe className="w-8 h-8 text-agency-red" />}
              number="03"
              title="AI-Native Websites"
              desc="Next-generation web properties equipped with built-in intelligence, dynamic personalization, and generative UI tailored to every visitor."
            />
            <ServiceCard 
              icon={<Cpu className="w-8 h-8 text-agency-red" />}
              number="04"
              title="Autonomous Agents"
              desc="Deploy autonomous AI workers that execute deep research, handle outbound sales, or manage complex multi-step workflows 24/7."
            />
            <ServiceCard 
              icon={<Globe className="w-8 h-8 text-agency-red" />}
              number="05"
              title="AI-Native Websites"
              desc="Next-generation web properties equipped with built-in intelligence, dynamic personalization, and generative UI tailored to every visitor."
            />      
            <ServiceCard 
              icon={<Bot className="w-8 h-8 text-agency-red" />}
              number="06" 
              title="Cognitive Chatbots"
              desc="Not your standard decision tree. Our bots understand deep context, manage multi-turn sentiment, and resolve complex queries autonomously."
            />
          </div>
        </div>
      </section>

      {/* Process / Tech Stack (Brutalist dark luxury) */}
      <section className="py-24 border-t border-b border-agency-darkred bg-black">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 ">
              <div className="transition-all duration-300 group-hover:opacity-90 ">
                 <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tighter mb-6 sm:mb-8">Deployment <br/>Architecture</h2>
                 <p className="text-white/60 font-light leading-relaxed mb-6 sm:mb-8 text-sm sm:text-lg">
                   We don't just use APIs; we orchestrate cognitive engines. Our architecture is built on robust, production-ready frameworks designed for low-latency, high-reliability autonomous operations.
                 </p>
                 <div className="space-y-6 font-mono text-sm">
                   <div className="flex border-b group border-agency-darkred pb-4 group cursor-pointer transition-all duration-300 hover:pl-4 hover:border-agency-red hover:text-agency-red">
                     <span className="text-agency-red w-24 shrink-0 group-hover:text-white transition-colors">STEP_01</span>
                     <span className="text-white/80 hover:text-white transition-colors">Cognitive Mapping & Architecture Design</span>
                   </div>
                   <div className="flex border-b border-agency-darkred pb-4 group cursor-pointer transition-all duration-300 hover:pl-4 hover:border-agency-red hover:text-agency-red">
                     <span className="text-agency-red w-24 shrink-0 group-hover:text-white transition-colors">STEP_02</span>
                     <span className="text-white/80 group-hover:text-white transition-colors">Model Fine-tuning & RAG Integration</span>
                   </div>
                   <div className="flex border-b border-agency-darkred pb-4 group cursor-pointer transition-all duration-300 hover:pl-4 hover:border-agency-red hover:text-agency-red">
                     <span className="text-agency-red w-24 shrink-0 group-hover:text-white transition-colors">STEP_03</span>
                     <span className="text-white/80 group-hover:text-white transition-colors">Frontend/Backend Symbiosis & Integration</span>
                   </div>
                   <div className="flex border-b border-agency-darkred pb-4 group cursor-pointer transition-all duration-300 hover:pl-4 hover:border-agency-red hover:text-agency-red">
                     <span className="text-agency-red w-24 shrink-0 group-hover:text-white transition-colors">STEP_04</span>
                     <span className="text-white/80 group-hover:text-white transition-colors">Autonomous Deployment & Monitoring</span>
                   </div>
                 </div>
              </div>
              <div className=" bg-agency-darkred/10 border border-agency-darkred p-4 sm:p-8 flex flex-col justify-center relative overflow-hidden backdrop-blur-sm  transition-all duration-300 hover:bg-agency-darkred/20 hover:border-agency-red hover:shadow-2xl hover:shadow-agency-red/10">
                <div className="absolute -right-20 -top-20 text-agency-darkred opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                  <Cpu className="w-64 sm:w-96 h-64 sm:h-96" />
                </div>
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                   <div className=" border border-agency-crimson/50 bg-black/50 p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:border-agency-red hover:bg-agency-darkred/30 hover:shadow-lg hover:shadow-agency-red/20 hover:-translate-y-1">
                     <span className="text-[10px] sm:text-xs text-agency-red font-mono group-hover:text-white transition-colors">LLM Core</span>
                     <span className="text-sm sm:text-base font-bold tracking-wider group-hover:text-agency-red transition-colors">GPT-4o / Claude 3.5</span>
                   </div>
                   <div className="border border-agency-crimson/50 bg-black/50 p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:border-agency-red hover:bg-agency-darkred/30 hover:shadow-lg hover:shadow-agency-red/20 hover:-translate-y-1">
                     <span className="text-xs text-agency-red font-mono group-hover:text-white transition-colors">Vector DB</span>
                     <span className="font-bold tracking-wider group-hover:text-agency-red transition-colors">Pinecone / Qdrant</span>
                   </div>
                   <div className="border border-agency-crimson/50 bg-black/50 p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:border-agency-red hover:bg-agency-darkred/30 hover:shadow-lg hover:shadow-agency-red/20 hover:-translate-y-1">
                     <span className="text-xs text-agency-red font-mono group-hover:text-white transition-colors">Framework</span>
                     <span className="font-bold tracking-wider group-hover:text-agency-red transition-colors">LangChain / LlamaIndex</span>
                   </div>
                   <div className="border border-agency-crimson/50 bg-black/50 p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:border-agency-red hover:bg-agency-darkred/30 hover:shadow-lg hover:shadow-agency-red/20 hover:-translate-y-1">
                     <span className="text-xs text-agency-red font-mono group-hover:text-white transition-colors">Frontend</span>
                     <span className="font-bold tracking-wider group-hover:text-agency-red transition-colors">React / Next.js</span>
                   </div>
                </div>
              </div>
            </div>
         </div>
      </section>

      {/* AI Capabilities Section */}
      <section className="py-32 bg-agency-black border-t border-agency-darkred relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3D0000_1px,transparent_1px)] bg-size-[28px_28px] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-agency-red/40 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
            <div className="inline-flex items-center gap-2 border border-agency-red/40 bg-agency-darkred/30 px-3 py-1 text-xs font-mono text-agency-red uppercase tracking-widest mb-4 sm:mb-6">
              <Brain className="w-3 h-3" /> // AI_CAPABILITIES
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-4 sm:mb-6">
              What Our <span className="text-agency-red">AI</span> Can Do
            </h2>
            <p className="text-white/50 font-light max-w-2xl text-sm sm:text-base md:text-lg">
              Purpose-built intelligence modules that integrate directly into your business operations — no fluff, no hype, just autonomous execution.
            </p>
          </div>

          {/* Capability Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-agency-darkred/40 border border-agency-darkred">

            {[
              {
                icon: <MessageSquare className="w-6 h-6 text-agency-red" />,
                tag: 'NLP_MODULE',
                title: 'Natural Language Processing',
                desc: 'Extract intent, entities, and sentiment from any unstructured text at scale. Power chatbots, email triage, and document analysis with human-level comprehension.',
                metric: '98.4%', metricLabel: 'Intent Accuracy',
              },
              {
                icon: <BarChart3 className="w-6 h-6 text-agency-red" />,
                tag: 'PREDICT_ENGINE',
                title: 'Predictive Analytics',
                desc: 'Train custom models on your historical data to forecast demand, churn, revenue, and operational bottlenecks — weeks before they happen.',
                metric: '4.2x', metricLabel: 'Forecast Precision',
              },
              {
                icon: <Zap className="w-6 h-6 text-agency-red" />,
                tag: 'AUTO_WORKFLOW',
                title: 'Workflow Automation',
                desc: 'Replace repetitive human tasks with AI agents that handle multi-step processes end-to-end — from lead qualification to invoice generation.',
                metric: '>80%', metricLabel: 'Time Saved',
              },
              {
                icon: <Network className="w-6 h-6 text-agency-red" />,
                tag: 'AGENT_MESH',
                title: 'Multi-Agent Orchestration',
                desc: 'Deploy coordinated swarms of specialized AI agents that communicate, delegate, and self-correct across complex enterprise workflows in real time.',
                metric: '24/7', metricLabel: 'Autonomous Ops',
              },
              {
                icon: <Layers className="w-6 h-6 text-agency-red" />,
                tag: 'RAG_CORE',
                title: 'RAG Knowledge Systems',
                desc: 'Ground your LLMs in your private knowledge base with retrieval-augmented generation. Accurate, sourced, and hallucination-resistant responses every time.',
                metric: '0', metricLabel: 'Hallucination Rate',
              },
              {
                icon: <Lock className="w-6 h-6 text-agency-red" />,
                tag: 'SECURE_AI',
                title: 'Enterprise-Grade Security',
                desc: 'Data sovereignty, role-based access, PII masking, and full audit trails baked into every AI pipeline. SOC 2 compliant architecture by default.',
                metric: '100%', metricLabel: 'Data Sovereignty',
              },
            ].map(({ icon, tag, title, desc, metric, metricLabel }) => (
              <motion.div
                key={tag}
                whileHover={{ backgroundColor: 'rgba(61,0,0,0.15)' }}
                className="bg-black p-4 sm:p-8 flex flex-col gap-4 sm:gap-5 group transition-colors duration-50"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 border border-agency-darkred bg-agency-black group-hover:border-agency-red transition-colors">
                    {icon}
                  </div>
                  <span className="font-mono text-[8px] sm:text-[9px] text-agency-red/40 uppercase tracking-widest">{tag}</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight mb-2 group-hover:text-agency-red transition-colors duration-50">{title}</h3>
                  <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed">{desc}</p>
                </div>
                <div className="border-t border-agency-darkred pt-3 sm:pt-4 mt-auto flex items-end gap-2">
                  <span className="text-xl sm:text-2xl font-black text-white">{metric}</span>
                  <span className="text-[10px] sm:text-xs font-mono uppercase text-white/30 tracking-widest mb-1">{metricLabel}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA strip */}
          <div className="mt-12 sm:mt-16 border border-agency-darkred bg-black flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 p-4 sm:p-8">
            <div className="flex flex-col gap-1 text-center md:text-left w-full md:w-auto">
              <span className="font-mono text-xs text-agency-red uppercase tracking-widest">// NEXT_STEP</span>
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tighter">Ready to deploy intelligence?</h3>
              <p className="text-white/40 font-light text-xs sm:text-sm">Get a custom AI audit of your business in 48 hours.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 shrink-0 w-full md:w-auto">
              <Link to="/contact" className="px-6 sm:px-8 py-3 sm:py-4 bg-agency-red text-black font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-colors flex items-center justify-center gap-2 group">
                Initialize Project <Terminal className="w-4 h-4 group-hover:text-agency-red" />
              </Link>
              <Link to="/services" className="px-6 sm:px-8 py-3 sm:py-4 border border-agency-red text-white font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-agency-darkred transition-colors flex items-center justify-center gap-2">
                View Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, number, title, desc, isActive = false }: { icon: React.ReactNode, number: string, title: string, desc: string, isActive?: boolean }) {
  return (
    <div className={`p-4 sm:p-8 border ${isActive ? 'border-agency-red bg-agency-darkred/10' : 'border-agency-darkred bg-black'} flex flex-col group hover:border-agency-red transition-all duration-100 relative overflow-hidden h-full z-10`}>
      <div className="absolute top-0 right-0 p-2 sm:p-4 font-mono text-3xl sm:text-5xl font-black text-agency-darkred/20 group-hover:text-agency-red/10 transition-colors pointer-events-none">
        {number}
      </div>
      
      {/* Hover glow effect */}
      <div className="absolute -inset-4 bg-linear-to-r from-agency-red/0 via-agency-red/5 to-agency-red/0 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10 group-hover:translate-x-full" style={{ transform: 'translateX(-100%)' }}></div>

      <div className="mb-4 sm:mb-8 p-3 sm:p-4 bg-agency-black inline-block w-fit border border-agency-darkred group-hover:border-agency-red transition-colors shadow-lg duration-75">
        {icon}
      </div>
      <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight mb-3 sm:mb-4">{title}</h3>
      <p className="text-white/60 text-sm sm:text-base font-light leading-relaxed mb-4 sm:mb-8 grow">{desc}</p>
      
      <Link to="/services" className="font-mono text-xs uppercase tracking-widest text-agency-red flex items-center gap-2 mt-auto w-fit">
        Access Details <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
      </Link>
    </div>
  );
}
