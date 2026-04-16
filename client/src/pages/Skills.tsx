import { motion } from 'framer-motion';

const skillsData = [
  { category: "Frontend", items: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Axios"] },
  { category: "Database & ORM", items: ["PostgreSQL", "MongoDB", "Prisma ORM"] },
  { category: "AI Layer", items: ["Python", "FastAPI", "OpenAI API", "LangChain", "Vector DB"] },
  { category: "Tools & Deployment", items: ["Git", "GitHub Actions", "Vercel", "Render", "Neon DB"] },
];

const Skills = () => {
  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-12">Technical <span className="text-primary">Arsenal</span></h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-bold mb-6 text-white">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-sm text-gray-300 hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
