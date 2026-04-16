import { motion } from 'framer-motion';
import { ExternalLink, Code, LayoutDashboard } from 'lucide-react';

const projects = [
  {
    title: "AI Hiring Platform",
    bg: "from-blue-600/10 to-indigo-600/10",
    border: "group-hover:border-blue-500/30",
    image: "/assets/images/ai_hiring.png",
    features: ["Resume parsing", "ATS scoring", "Candidate ranking", "AI interview bot", "Skill gap analysis", "Recruiter dashboard"],
    tech: ["React", "FastAPI", "OpenAI", "PostgreSQL"],
    desc: "An intelligent platform streamlining recruitment through resume semantic search and automated AI-driven candidate interviews."
  },
  {
    title: "AI Trading + Finance App",
    bg: "from-emerald-600/10 to-teal-600/10",
    border: "group-hover:border-emerald-500/30",
    image: "/assets/images/ai_trading.png",
    features: ["Expense tracking", "Portfolio analytics", "AI recommendations", "Risk scoring", "News sentiment"],
    tech: ["React", "Python", "Recharts", "Prisma"],
    desc: "A comprehensive financial dashboard equipped with predictive ML models and live market sentiment analysis."
  },
  {
    title: "AI Health Diagnosis Assistant",
    bg: "from-rose-600/10 to-pink-600/10",
    border: "group-hover:border-rose-500/30",
    image: "/assets/images/ai_health.png",
    features: ["Symptom checker", "Disease prediction", "Doctor booking", "Diet planner", "Reports dashboard"],
    tech: ["React", "Node.js", "TensorFlow"],
    desc: "A telehealth application bridging the gap between early symptoms and certified medical professionals using predictive AI."
  },
  {
    title: "RAG AI Assistant",
    bg: "from-purple-600/10 to-violet-600/10",
    border: "group-hover:border-purple-500/30",
    image: "/assets/images/rag_chat.png",
    features: ["Upload PDFs/docs", "Semantic search", "Chat with documents", "Source citations", "Multi-file KB"],
    tech: ["React", "LangChain", "Pinecone"],
    desc: "A context-aware chat interface allowing enterprise teams to instantly query and chat with thousands of internal documents."
  },
  {
    title: "Fraud Detection System",
    bg: "from-orange-600/10 to-red-600/10",
    border: "group-hover:border-orange-500/30",
    image: "/assets/images/fraud_detection.png",
    features: ["Fraud probability score", "Real-time alerts", "Dashboard analytics", "Anomaly detection"],
    tech: ["FastAPI", "MongoDB", "Scikit-Learn"],
    desc: "High-throughput anomaly detection pipeline monitoring transaction feeds to intercept fraudulent activities instantaneously."
  }
];

const Projects = () => {
  return (
    <div className="container mx-auto px-6 py-12 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Work</span></h2>
            <p className="text-gray-400 max-w-xl text-lg">Production-grade systems, complete platforms, and AI integrations I've built to solve complex problems.</p>
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-white glass px-4 py-2 hover:bg-white/5 transition-all focus:outline-none">
            <LayoutDashboard size={16} /> View GitHub
          </button>
        </div>
        
        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`group flex flex-col lg:flex-row gap-8 lg:gap-12 glass p-6 md:p-8 rounded-3xl border border-white/5 ${project.border} transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 bg-gradient-to-br ${project.bg}`}
            >
              <div className="w-full lg:w-5/12 flex flex-col justify-between order-2 lg:order-1">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">{project.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed text-lg">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    <button className="flex items-center gap-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/10 focus:outline-none">
                      <ExternalLink size={16} /> Live Demo
                    </button>
                    <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white px-4 py-2 transition-colors focus:outline-none">
                      <Code size={16} /> Code
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 bg-black/40 text-gray-300 rounded-full border border-white/5 shadow-inner">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="w-full lg:w-7/12 flex flex-col justify-center order-1 lg:order-2">
                <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors mb-6 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 md:p-4 rounded-xl bg-black/20 border border-white/5 group-hover:border-white/10 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
                      <span className="text-xs md:text-sm font-medium text-gray-200 truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Projects;
