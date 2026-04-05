
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import InfoModal from '../components/InfoModal';
import VercelStatus from '../components/VercelStatus';

const Home: React.FC = () => {
  const [modal, setModal] = useState<{isOpen: boolean; title: string; content: string; icon: string}>({
    isOpen: false,
    title: '',
    content: '',
    icon: ''
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  const showInfo = (title: string, content: string, icon: string) => {
    setModal({ isOpen: true, title, content, icon });
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Texture & Neural Background */}
      <div className="fixed inset-0 noise-bg pointer-events-none z-50"></div>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating Nodes (Static/Animated only) */}
        <div className="absolute top-20 left-[10%] w-4 h-4 rounded-full bg-indigo-500/20 blur-sm"></div>
        <div className="absolute top-[40%] right-[15%] w-8 h-8 rounded-full bg-purple-500/10 blur-md"></div>
        <div className="absolute bottom-[20%] left-[20%] w-3 h-3 rounded-full bg-emerald-500/20"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-50 blur-[120px] rounded-full opacity-60"></div>
        </div>

        <div className="container mx-auto px-8 relative z-10 text-center">
          <div className="flex flex-col items-center gap-6 mb-10 animate-fade-in">
            <VercelStatus />
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-slate-100 bg-white/80 backdrop-blur-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">TRIVIUM OS V4.0 IS LIVE</span>
            </div>
          </div>

          <div className="animate-fade-in">
            <h1 className="text-7xl md:text-[10rem] font-black leading-tight tracking-[-0.05em] mb-8 text-slate-900">
              <span className="block">Human-level</span>
              <span className="block text-indigo-600">Intelligence.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 [animation-delay:200ms]">
              Next-generation AI agents for enterprise automation. Designed for builders who demand precision, safety, and creative freedom.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in [animation-delay:400ms]">
            <Link to="/product/ai-business" className="px-10 py-4 btn-premium text-sm uppercase tracking-widest min-w-[200px]">
              Deploy Agency
            </Link>
            <button 
              onClick={() => showInfo("Architectural Audit", "Our systems analyze your data flow to create optimized neural paths. We don't just add AI; we re-engineer efficiency.", "fa-brain")}
              className="px-10 py-4 btn-premium-outline text-sm uppercase tracking-widest min-w-[200px]"
            >
              Watch Demo
            </button>
          </div>

          {/* Feature Bar */}
          <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden max-w-5xl mx-auto shadow-xl">
            {[
              { label: 'Latency', value: '< 15ms', icon: 'fa-bolt' },
              { label: 'Uptime', value: '99.99%', icon: 'fa-shield' },
              { label: 'Encryption', value: 'E2E AES', icon: 'fa-lock' },
              { label: 'Tokens/Sec', value: '500k+', icon: 'fa-microchip' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 hover:bg-slate-50 transition-colors group">
                <i className={`fa-solid ${stat.icon} text-slate-300 group-hover:text-indigo-600 transition-colors mb-4 block`}></i>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform for Scale Section */}
      <section 
        ref={sectionRef}
        className="py-40 bg-white border-t border-slate-100 relative overflow-hidden"
      >
        <div className="container mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              A Conversational AI Platform <br /> built for scale
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-px bg-slate-100 border border-slate-100 rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Left Column Features */}
            <div className="space-y-px h-full">
              <Link to="/product/ai-apps" className="bg-white p-12 h-1/2 flex flex-col justify-center hover:bg-slate-50 transition-colors">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Vision Intelligence</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Real-time image and video analysis for security, quality control, and automated content tagging.
                </p>
              </Link>
              <Link to="/product/ai-business" className="bg-white p-12 h-1/2 flex flex-col justify-center hover:bg-slate-50 transition-colors">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Custom LLM Training</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Fine-tune state-of-the-art models on your proprietary datasets for hyper-specific industry performance.
                </p>
              </Link>
            </div>

            {/* Central Animated Orb Visual (Static Layout) */}
            <div className="bg-slate-50 relative p-12 h-[500px] lg:h-full flex flex-col items-center justify-center overflow-hidden border-x border-slate-100">
               <div className="absolute inset-0 opacity-[0.4] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#E2E8F0 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
               
               <div className="relative z-10 w-80 h-80 flex items-center justify-center">
                  <div className="absolute w-40 h-40 bg-indigo-500/20 rounded-full animate-ripple"></div>
                  <div className="absolute w-40 h-40 bg-indigo-500/15 rounded-full animate-ripple [animation-delay:1s]"></div>

                  <div className="absolute w-64 h-64 bg-indigo-200/20 animate-morph blur-3xl"></div>

                  <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('trigger-tin-voice'))}
                    className="relative w-48 h-48 rounded-full border border-indigo-200 bg-white flex items-center justify-center shadow-2xl group/orb hover:scale-105 transition-transform duration-500"
                  >
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 animate-morph shadow-inner opacity-90 group-hover/orb:opacity-100 transition-opacity"></div>
                    <div className="relative z-20 w-32 h-32 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                        <i className="fa-solid fa-microphone text-white text-4xl drop-shadow-lg animate-bounce-slow group-hover/orb:scale-110 transition-transform"></i>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-white/40 border-t-transparent animate-spin-slow"></div>
                    
                    {/* Label below the orb */}
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 animate-pulse">Talk to TIN</p>
                    </div>
                  </button>
               </div>
            </div>

            {/* Right Column Features */}
            <div className="space-y-px h-full">
              <div className="bg-white p-12 h-1/2 flex flex-col justify-center hover:bg-slate-50 transition-colors cursor-default">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Voice Synthesis</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  High-fidelity text-to-speech and voice cloning for personalized customer interactions and content creation.
                </p>
              </div>
              <Link to="/product/ai-insights" className="bg-white p-12 h-1/2 flex flex-col justify-center hover:bg-slate-50 transition-colors">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Predictive Modeling</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  AI-driven forecasting engines that identify market trends and customer churn before they happen.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="py-40 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-2xl mb-24">
            <h2 className="text-5xl font-bold tracking-tight mb-6 text-slate-900">Core <span className="text-indigo-600">Capabilities.</span></h2>
            <p className="text-slate-500 text-lg">Our multi-disciplinary approach combines cutting-edge research with practical enterprise implementation.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { 
                title: "NLP Core", 
                icon: "fa-language", 
                desc: "Advanced sentiment and entity extraction.",
                info: "Our Natural Language Processing core leverages transformer-based architectures to process, understand, and generate human-like text. We specialize in multi-lingual sentiment analysis, entity recognition, and complex document summarization for enterprise scale."
              },
              { 
                title: "AI Strategy", 
                icon: "fa-chess", 
                desc: "Strategic roadmap and adoption consulting.",
                info: "We provide high-level consulting to help businesses identify where AI can provide the most ROI. From feasibility studies to long-term implementation roadmaps, our strategists ensure your AI transition is smooth and profitable."
              },
              { 
                title: "RAG Systems", 
                icon: "fa-database", 
                desc: "Retrieval-augmented generation for data.",
                info: "Retrieval-Augmented Generation (RAG) allows AI models to access your private data securely and without hallucinations. We build custom vector databases that index your documents, providing precise, context-aware answers based solely on your company's knowledge base."
              },
              { 
                title: "Edge AI", 
                icon: "fa-microchip", 
                desc: "Deploy models directly on local hardware.",
                info: "Run powerful AI models directly on local hardware or mobile devices. Our Edge AI solutions reduce latency, save bandwidth, and enhance privacy by processing data where it's generated, without relying on constant cloud connectivity."
              },
              { 
                title: "Ethics & Safety", 
                icon: "fa-user-shield", 
                desc: "Ensuring responsible and safe AI use.",
                info: "We implement rigorous safety guardrails and ethical monitoring systems. Our framework ensures your AI remains unbiased, compliant with global regulations (GDPR, SOC2), and protected against adversarial attacks."
              },
              { 
                title: "Custom Training", 
                icon: "fa-brain-circuit", 
                desc: "Model fine-tuning on private data.",
                info: "Generic models aren't enough for specialized industries. We fine-tune state-of-the-art LLMs on your proprietary datasets, creating a private brain that understands your unique terminology, brand voice, and business logic."
              },
              { 
                title: "Voice AI", 
                icon: "fa-microphone-lines", 
                desc: "Natural speech synthesis and cloning.",
                info: "Experience the next generation of human-computer interaction. Our Voice AI provides ultra-low latency speech-to-text and high-fidelity, emotionally expressive text-to-speech, including custom voice cloning for brand consistency."
              },
              { 
                title: "Vision AI", 
                icon: "fa-eye", 
                desc: "Image and video analysis at scale.",
                info: "Automate visual inspection and analysis. Our computer vision models handle real-time object detection, facial recognition, and spatial reasoning, powering everything from security systems to automated quality control."
              }
            ].map((cap, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
                onClick={() => showInfo(cap.title, cap.info, cap.icon)}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-6">
                  <i className={`fa-solid ${cap.icon}`}></i>
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{cap.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-6">How It <span className="text-indigo-600">Works.</span></h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Our approach combines AI technology, modern engineering, and business strategy to deliver intelligent digital solutions.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discover & Understand", desc: "We analyze your business technology needs to identify opportunities for AI-driven transformation." },
              { step: "02", title: "Design & Build", desc: "Our team designs and develops AI-powered platforms, websites, CRM systems, and automation tools." },
              { step: "03", title: "Integrate & Deploy", desc: "We integrate and deploy AI-powered solutions into your existing business systems and high-performance platforms." },
              { step: "04", title: "Optimize & Scale", desc: "Through continuous monitoring and optimization, we help businesses scale their AI-powered solutions to drive growth." }
            ].map((item, i) => (
              <div key={i} className="relative p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                <span className="text-5xl font-black text-slate-200 group-hover:text-indigo-100 transition-colors mb-8 block">{item.step}</span>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-40 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-3xl mb-24">
            <h2 className="text-5xl font-black mb-6 tracking-tight">Industries We <span className="text-indigo-400">Serve.</span></h2>
            <p className="text-slate-400 text-lg">Our solutions support businesses across multiple industries looking to leverage AI and digital innovation to innovate, branch, grow, and move faster.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: "Technology & Startups", icon: "fa-rocket" },
              { title: "Financial Services", icon: "fa-landmark" },
              { title: "Healthcare & Life Sciences", icon: "fa-dna" },
              { title: "Retail & E-commerce", icon: "fa-cart-shopping" },
              { title: "Professional Services", icon: "fa-briefcase" }
            ].map((industry, i) => (
              <div key={i} className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all text-center">
                <i className={`fa-solid ${industry.icon} text-3xl text-indigo-400 mb-6`}></i>
                <h4 className="font-bold text-sm uppercase tracking-widest">{industry.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-40 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-6">Key <span className="text-indigo-600">Features.</span></h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Our technology solutions are built to help organizations operate smarter and move faster.</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: "AI-Powered Intelligence", icon: "fa-brain-circuit", desc: "Advanced machine learning and AI algorithms to gain actionable insights." },
              { title: "Automation & Efficiency", icon: "fa-gears", desc: "Automate repetitive processes and workflows with intelligent tools." },
              { title: "Scalable Cloud Architecture", icon: "fa-cloud", desc: "Cloud infrastructure designed for reliability and growth." },
              { title: "Secure & Reliable Systems", icon: "fa-shield-check", desc: "Enterprise-grade security to ensure your systems remain protected." },
              { title: "Customizable Platforms", icon: "fa-sliders", desc: "Solutions tailored to your business needs and growth strategy." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all group text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-6 mx-auto">
                  <i className={`fa-solid ${feature.icon} text-2xl`}></i>
                </div>
                <h4 className="font-bold text-slate-900 mb-4 text-sm leading-tight">{feature.title}</h4>
                <p className="text-slate-400 text-[10px] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Impact Section */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-8">Business <span className="text-indigo-600">Impact.</span></h2>
              <p className="text-slate-500 text-lg mb-12">Our mission is to deliver technology that drives measurable business value. We help organizations stay competitive in a rapidly evolving digital landscape.</p>
              
              <div className="space-y-6">
                {[
                  "Faster business operations through automation",
                  "Improved customer engagement and retention",
                  "Data-driven decision making with AI insights",
                  "Scalable digital platforms that grow with your business",
                  "Reduced operational costs and improved efficiency"
                ].map((impact, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <i className="fa-solid fa-check text-[10px]"></i>
                    </div>
                    <span className="text-slate-700 font-medium">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full"></div>
              <div className="relative bg-slate-900 p-12 rounded-[3rem] shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-8">Our Vision</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-12 italic">"Our vision is bold but simple: to build intelligent platforms that become the digital backbone of modern businesses."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-black">T</div>
                  <div>
                    <p className="text-white font-bold">Trivium Intelligence</p>
                    <p className="text-slate-500 text-xs uppercase tracking-widest">Neural Systems Architect</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-40 bg-white border-t border-slate-100 relative">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="text-5xl font-bold tracking-tight mb-6 text-slate-900">Designed for <br/><span className="text-slate-400">Precision.</span></h2>
              <p className="text-slate-500 text-lg">Integrated infrastructure that powers the world's most intelligent products.</p>
            </div>
            <Link to="/services" className="text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-2 group">
              Explore Products <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Agent Forge", 
                desc: "Low-latency autonomous agents that execute multi-step workflows with human-like reasoning.", 
                icon: "fa-robot",
                tag: "BETA",
                path: "/product/ai-automation"
              },
              { 
                title: "Neural Canvas", 
                desc: "Ultra-high performance web interfaces designed dynamically based on user intent.", 
                icon: "fa-wand-magic-sparkles",
                tag: "NEW",
                path: "/product/ai-websites"
              },
              { 
                title: "Insights API", 
                desc: "Deep analytical snapshots of your business performance, delivered via structured endpoints.", 
                icon: "fa-chart-network",
                tag: "V4.2",
                path: "/product/ai-insights"
              }
            ].map((product, i) => (
              <Link to={product.path} key={i} className="premium-card p-10 rounded-3xl flex flex-col h-full group">
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 group-hover:scale-110">
                    <i className={`fa-solid ${product.icon} text-xl`}></i>
                  </div>
                  <span className="text-[8px] font-black tracking-[0.3em] text-indigo-600 border border-indigo-100 bg-indigo-50 px-2 py-1 rounded-md">{product.tag}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-indigo-600 transition-colors">{product.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-10 flex-1">{product.desc}</p>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-2 group">
                  Learn more <i className="fa-solid fa-chevron-right text-[8px] group-hover:translate-x-0.5 transition-transform"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <InfoModal 
        isOpen={modal.isOpen} 
        onClose={() => setModal({...modal, isOpen: false})} 
        title={modal.title} 
        content={modal.content}
        icon={modal.icon}
      />
    </div>
  );
};

export default Home;
