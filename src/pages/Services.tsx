import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SplineScene } from '../components/SplineScene';
import { StaticHero } from '../components/StaticHero';
import { Bot, Cpu, Globe, Database, Network, Code, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: "01",
      title: "AI-Native Websites",
      icon: <Globe className="w-10 h-10 text-agency-red" />,
      description: "We don't build flat pages. We construct dynamic, intelligent web properties that adapt to user behavior, generate personalized content on the fly, and optimize their own conversion rates.",
      features: ["Generative UI Components", "Real-time Personalization", "Predictive Navigation", "Autonomous SEO Optimization"]
    },
    {
      id: "02",
      title: "Cognitive Chatbots",
      icon: <Bot className="w-10 h-10 text-agency-red" />,
      description: "Beyond simple QA bots. We deploy conversational interfaces equipped with long-term memory, semantic search, and the ability to execute complex API transactions on behalf of the user.",
      features: ["RAG (Retrieval-Augmented Gen)", "Multi-agent Orchestration", "Voice/Text Multimodality", "Sentiment Response Adaptation"]
    },
    {
      id: "03",
      title: "Autonomous Agents",
      icon: <Cpu className="w-10 h-10 text-agency-red" />,
      description: "AI 'employees' that operate 24/7. From intelligent web scraping and competitor analysis to full-funnel outbound sales automation, our agents handle repetitive intellectual labor.",
      features: ["Workflow Automation", "Browser/Action Agents", "Multi-step Reasoning", "API Swarm Integration"]
    },
    {
      id: "04",
      title: "Custom LLM Solutions",
      icon: <Database className="w-10 h-10 text-agency-red" />,
      description: "Fine-tuned models trained on your proprietary enterprise data. Secure, private AI infrastructure designed to provide competitive advantages that off-the-shelf models cannot match.",
      features: ["Proprietary Data Ingestion", "Secure Vector Databases", "On-Prem / Private Cloud", "Role-based Access Control"]
    }
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="relative min-h-[90vh] pt-24 pb-2 border-b border-agency-darkred overflow-hidden">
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6 max-w-3xl pointer-events-none"
          >
            <div className="inline-flex items-center gap-2 border border-agency-darkred bg-agency-black/50 backdrop-blur-sm px-3 py-1 text-xs font-mono text-white/50 uppercase tracking-widest mb-2 w-fit">
              <span>CAPABILITIES_OVERVIEW</span>
            </div>
            <h1 className=" bg-black/5 p-2 sm:p-3 rounded-lg backdrop-blur-[5px] border border-white/5 text-4xl sm:text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-4 leading-[0.9]">
              Systems <br/>
              <span className="text-agency-red">Deployed.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-light leading-relaxed max-w-2xl bg-black/30 p-3 sm:p-4 rounded-xl backdrop-blur-sm border border-white/5">
              Our technical services map the bleeding edge of artificial intelligence directly to your business challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:gap-12">
          {services.map((service, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              key={service.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 border border-agency-darkred bg-black p-4 sm:p-8 group hover:border-agency-red hover:bg-agency-darkred/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Massive background number */}
              <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-[120px] sm:text-[200px] font-black text-agency-darkred/10 group-hover:text-agency-red/20 transition-colors pointer-events-none select-none z-0">
                {service.id}
              </div>

              <div className="lg:col-span-1 border-r border-agency-darkred pr-8 flex items-center justify-center lg:justify-start z-10">
                 <div className="p-4 bg-agency-black border border-agency-darkred group-hover:border-agency-red group-hover:scale-110 transition-all duration-300 shadow-lg shadow-agency-crimson/5">
                   {service.icon}
                 </div>
              </div>
              
              <div className="lg:col-span-7 flex flex-col justify-center z-10">
                 <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-6 group-hover:text-agency-red transition-colors">{service.title}</h2>
                 <p className="text-white/60 font-light leading-relaxed text-lg mb-8 max-w-3xl">
                   {service.description}
                 </p>
              </div>

              <div className="lg:col-span-4 lg:pl-8 lg:border-l border-agency-darkred flex flex-col justify-center z-10">
                 <h3 className="text-xs uppercase font-mono tracking-widest text-agency-red mb-6 border-b border-agency-darkred pb-2">Technical Specs</h3>
                 <ul className="space-y-4 font-mono text-sm text-white/80">
                   {service.features.map((feature, i) => (
                     <li key={i} className="flex items-start gap-3">
                       <span className="text-agency-red mt-0.5">_</span>
                       {feature}
                     </li>
                   ))}
                 </ul>
                 <Link to="/contact" className="mt-8 text-xs font-bold uppercase tracking-widest text-white hover:text-agency-red flex items-center gap-2 group-hover:gap-3 transition-all border border-agency-darkred hover:border-agency-red p-3 w-fit">
                   Deploy Mode <ArrowRight className="w-3 h-3" />
                 </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="py-20 border-t border-agency-darkred bg-agency-darkred/10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-sm font-mono uppercase tracking-widest text-agency-red mb-12">Core Integrations & Stack</h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50">
               {/* Simulating logos with text for now */}
               <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-widest"><Network className="w-6 h-6"/> OpenAI</div>
               <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-widest"><Code className="w-6 h-6"/> Anthropic</div>
               <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-widest"><Database className="w-6 h-6"/> Pinecone</div>
               <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-widest"><Bot className="w-6 h-6"/> Langchain</div>
               <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-widest"><Cpu className="w-6 h-6"/> Vercel</div>
            </div>
         </div>
      </section>
    </div>
  );
}