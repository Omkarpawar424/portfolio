import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[90vh] flex flex-col justify-center relative overflow-hidden px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl z-10 pt-24 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-primary/20 text-primary text-xs font-medium mb-8 uppercase tracking-wider"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for Internships & Full-Time Roles
        </motion.div>
        
        <motion.h1 
          className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.15]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          I build scalable <span className="text-gradient">web platforms</span>, <br className="hidden md:block"/> AI systems, & digital products.
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Hi, I'm Omkar Sahebrao Pawar, a Full Stack Developer & AI Product Builder. 
          Focused on real-world engineering, automation, and intelligent systems.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link to="/projects" className="px-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
            View My Work <ArrowRight size={18} />
          </Link>
          <a href="https://drive.google.com/file/d/1Bq9S1YdBqX7HS6bwen9b_cnP0YL9Fy0M/view" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl glass hover:bg-white/[0.05] transition-all flex items-center justify-center gap-2 border border-white/10 font-medium transform hover:-translate-y-1">
            <Download size={18} /> Download Resume
          </a>
        </motion.div>
        
        <motion.div 
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 border-t border-white/10 pt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div>
            <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">9.29</h4>
            <p className="text-gray-500 text-sm md:text-base font-medium">CGPA (Comp Engineering)</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">5+</h4>
            <p className="text-gray-500 text-sm md:text-base font-medium">Production Projects</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">2</h4>
            <p className="text-gray-500 text-sm md:text-base font-medium">Tech Internships</p>
          </div>
          <div>
            <h4 className="text-3xl md:text-4xl font-bold text-white mb-1">2027</h4>
            <p className="text-gray-500 text-sm md:text-base font-medium">Expected Graduation</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
