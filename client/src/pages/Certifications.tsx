import { motion } from 'framer-motion';
import { Award, Code, Database, Terminal } from 'lucide-react';

const certs = [
  {
    title: "Python Bootcamp",
    issuer: "Udemy",
    icon: <Code size={24} className="text-primary" />,
    description: "Comprehensive Python programming, covering advanced scripting, data science fundamentals, and standard libraries."
  },
  {
    title: "SQL Certification",
    issuer: "Oracle",
    icon: <Database size={24} className="text-blue-400" />,
    description: "Advanced relational database design, query optimization, indexing, and administration."
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB",
    icon: <Database size={24} className="text-green-500" />,
    description: "NoSQL DB design patterns, aggregations, sharding, and Node.js driver integrations."
  },
  {
    title: "Programming in C++",
    issuer: "NPTEL",
    icon: <Terminal size={24} className="text-purple-400" />,
    description: "Deep dive into OOP concepts, memory management, pointers, and performance optimization."
  }
];

const Certifications = () => {
  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-12">Licenses & <span className="text-primary">Certifications</span></h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover:border-white/20 transition-all flex gap-5 group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-white/10 transition-colors">
                {cert.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{cert.title}</h3>
                <h4 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
                  <Award size={14} className="text-gray-500"/>
                  {cert.issuer}
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Certifications;
