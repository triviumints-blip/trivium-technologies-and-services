
import React, { useState, useEffect } from 'react';
// Added Link to imports from react-router-dom
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import InfoModal from '../components/InfoModal';

const Services: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [modal, setModal] = useState({ isOpen: false, title: '', content: '', icon: '' });

  const allServices = [
    {
      title: "AI Product Development",
      desc: "We design and build AI-powered products that solve business problems, improve customer experiences, and drive growth.",
      icon: "fa-microchip-ai",
      info: "Custom AI models and product architectures tailored to your specific market needs.",
      path: "/product/ai-apps",
      category: "creative"
    },
    {
      title: "Website & Web Apps",
      desc: "We build high-performance websites and web applications that are designed to be fast, scalable, and conversion-focused.",
      icon: "fa-browser",
      info: "Modern tech stacks combined with AI-driven user experience optimization.",
      path: "/product/ai-websites",
      category: "creative"
    },
    {
      title: "CRM Development",
      desc: "Our CRM systems help businesses manage customer relationships more effectively, improve sales and marketing performance, and drive growth.",
      icon: "fa-users-gear",
      info: "Intelligent CRM solutions with predictive lead scoring and automated follow-ups.",
      path: "/product/ai-business",
      category: "enterprise"
    },
    {
      title: "Managed IT Services",
      desc: "We provide end-to-end managed IT services that help businesses keep their infrastructure running smoothly, securely, and efficiently.",
      icon: "fa-server",
      info: "24/7 monitoring, security patching, and proactive infrastructure management.",
      path: "/product/ai-business",
      category: "enterprise"
    },
    {
      title: "Cloud & DevOps",
      desc: "We help businesses leverage the power of the cloud and DevOps to build and deploy applications faster, more reliably, and at scale.",
      icon: "fa-cloud-arrow-up",
      info: "Infrastructure as Code (IaC), CI/CD pipelines, and scalable cloud architectures.",
      path: "/product/ai-apps",
      category: "developers"
    },
    {
      title: "AI Automation Solutions",
      desc: "We build AI-powered automation solutions that help businesses reduce operational costs, improve efficiency, and drive growth.",
      icon: "fa-robot",
      info: "Autonomous workflows that handle repetitive tasks with human-level reasoning.",
      path: "/product/ai-automation",
      category: "agents"
    },
    {
      title: "Vortex Data",
      desc: "Massive-scale data processing engine that turns unorganized logs into hyper-structured vector databases.",
      icon: "fa-hurricane",
      info: "Vortex handles millions of events per second with automatic metadata tagging and semantic search optimization.",
      path: "/insights",
      category: "developers"
    },
    {
      title: "Sentinel Security",
      desc: "Enterprise-grade red teaming and safety monitoring for all your deployed AI systems and model weights.",
      icon: "fa-shield-halved",
      info: "Sentinel provides real-time injection attack detection and automated compliance reporting for SOC2 and GDPR.",
      path: "/product/ai-business",
      category: "developers"
    },
    {
      title: "Pulse Analytics",
      desc: "Minimalist observability for AI performance. Track token usage, model drift, and agent success rates.",
      icon: "fa-chart-network",
      info: "Pulse integrates directly into Slack and Datadog to keep your team informed of your agency's health.",
      path: "/insights",
      category: "agents"
    }
  ];

  const filteredServices = categoryFilter 
    ? allServices.filter(s => s.category === categoryFilter)
    : allServices;

  const getTitle = () => {
    switch(categoryFilter) {
      case 'creative': return 'Creative Solutions';
      case 'agents': return 'Agent Frameworks';
      case 'developers': return 'Developer Tools';
      case 'enterprise': return 'Enterprise Systems';
      default: return 'The Infrastructure of Intelligence';
    }
  };

  return (
    <div className="pt-40 pb-32 bg-white relative">
      <div className="fixed inset-0 noise-bg pointer-events-none z-50"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-3xl mb-32 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight leading-[0.9]">
            {categoryFilter ? getTitle() : <>The <span className="text-slate-300">Infrastructure</span> <br/> of Intelligence.</>}
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-xl">
            {categoryFilter 
              ? `Specialized ${categoryFilter} services designed to accelerate your workflow and deployment.`
              : "Every component you need to deploy enterprise-grade AI at the speed of thought."
            }
          </p>
          {categoryFilter && (
            <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-indigo-600 font-bold text-sm hover:gap-4 transition-all">
              View All Infrastructure <i className="fa-solid fa-arrow-right"></i>
            </Link>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <div 
              key={idx} 
              className="premium-card p-12 rounded-[2.5rem] flex flex-col h-full group cursor-pointer"
              onClick={() => navigate(service.path)}
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-12 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                <i className={`fa-solid ${service.icon} text-xl`}></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-12 flex-1">{service.desc}</p>
              <button 
                className="w-full py-4 btn-premium-outline text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white"
              >
                Inspect Documentation
              </button>
            </div>
          ))}
        </div>

        {/* Core Capabilities Section */}
        <div className="mt-40">
          <div className="max-w-2xl mb-24">
            <h2 className="text-5xl font-black tracking-tight mb-6 text-slate-900">Core <span className="text-slate-300">Capabilities.</span></h2>
            <p className="text-slate-500 text-lg">The specialized neural abilities that power our entire ecosystem.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { 
                title: "NLP Core", 
                icon: "fa-language", 
                desc: "Advanced sentiment and entity extraction.",
                info: "Our Natural Language Processing core leverages transformer-based architectures to process, understand, and generate human-like text. We specialize in multi-lingual sentiment analysis, entity recognition, and complex document summarization for enterprise scale.",
                category: "creative"
              },
              { 
                title: "AI Strategy", 
                icon: "fa-chess", 
                desc: "Strategic roadmap and adoption consulting.",
                info: "We provide high-level consulting to help businesses identify where AI can provide the most ROI. From feasibility studies to long-term implementation roadmaps, our strategists ensure your AI transition is smooth and profitable.",
                category: "enterprise"
              },
              { 
                title: "RAG Systems", 
                icon: "fa-database", 
                desc: "Retrieval-augmented generation for data.",
                info: "Retrieval-Augmented Generation (RAG) allows AI models to access your private data securely and without hallucinations. We build custom vector databases that index your documents, providing precise, context-aware answers based solely on your company's knowledge base.",
                category: "developers"
              },
              { 
                title: "Edge AI", 
                icon: "fa-microchip", 
                desc: "Deploy models directly on local hardware.",
                info: "Run powerful AI models directly on local hardware or mobile devices. Our Edge AI solutions reduce latency, save bandwidth, and enhance privacy by processing data where it's generated, without relying on constant cloud connectivity.",
                category: "developers"
              },
              { 
                title: "Ethics & Safety", 
                icon: "fa-user-shield", 
                desc: "Ensuring responsible and safe AI use.",
                info: "We implement rigorous safety guardrails and ethical monitoring systems. Our framework ensures your AI remains unbiased, compliant with global regulations (GDPR, SOC2), and protected against adversarial attacks.",
                category: "enterprise"
              },
              { 
                title: "Custom Training", 
                icon: "fa-brain-circuit", 
                desc: "Model fine-tuning on private data.",
                info: "Generic models aren't enough for specialized industries. We fine-tune state-of-the-art LLMs on your proprietary datasets, creating a private brain that understands your unique terminology, brand voice, and business logic.",
                category: "developers"
              },
              { 
                title: "Voice AI", 
                icon: "fa-microphone-lines", 
                desc: "Natural speech synthesis and cloning.",
                info: "Experience the next generation of human-computer interaction. Our Voice AI provides ultra-low latency speech-to-text and high-fidelity, emotionally expressive text-to-speech, including custom voice cloning for brand consistency.",
                category: "agents"
              },
              { 
                title: "Vision AI", 
                icon: "fa-eye", 
                desc: "Image and video analysis at scale.",
                info: "Automate visual inspection and analysis. Our computer vision models handle real-time object detection, facial recognition, and spatial reasoning, powering everything from security systems to automated quality control.",
                category: "creative"
              }
            ].filter(cap => !categoryFilter || cap.category === categoryFilter).map((cap, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
                onClick={() => setModal({ isOpen: true, title: cap.title, content: cap.info, icon: cap.icon })}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all mb-6">
                  <i className={`fa-solid ${cap.icon}`}></i>
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{cap.title}</h4>
                <p className="text-slate-400 text-[10px] leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-40 p-16 bg-slate-900 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-5xl font-black mb-6 tracking-tight">Ready to deploy?</h2>
            <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg font-medium">Connect your first agent in less than 5 minutes. No credit card required to start building.</p>
            <div className="flex gap-4">
               <button className="px-12 py-5 bg-white text-slate-900 rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-all">Get API Key</button>
               <Link to="/pricing" className="px-12 py-5 border border-white/10 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all">Explore Pricing</Link>
            </div>
          </div>
        </div>
      </div>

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

export default Services;
