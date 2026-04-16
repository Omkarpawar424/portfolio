import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-8">About <span className="text-primary">Me</span></h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mt-12">
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              I am currently pursuing my B.E. in Computer Engineering at Pimpri Chinchwad College Of Engineering And Research, Ravet. I have maintained a CGPA of 9.29 and my anticipated graduation year is 2027.
            </p>
            <p>
              My expertise lies in building complex, production-ready full-stack applications and integrating intelligent AI pipelines. I focus heavily on writing scalable, maintainable, and type-safe code that powers real businesses.
            </p>
            <p>
              Beyond academics, I have successfully interned at ESTMAC and EduSkills, delivering robust systems ranging from APIs to advanced dashboards, always putting product quality and end-user experience first.
            </p>
          </div>
          
          <div className="glass p-8 space-y-6">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">Why Hire Me</h3>
            <ul className="space-y-4">
              {[
                "Production-ready coding standards",
                "Deep expertise in React ecosystem & Node.js",
                "Experience with AI Integrations & RAG pipelines",
                "Focus on UX, aesthetics, and performance",
                "Self-driven, adaptable, rapid learner"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
