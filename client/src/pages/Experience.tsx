import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const experiences = [
  {
    role: "Software Engineering Intern",
    company: "ESTMAC",
    duration: "2023 - Present",
    location: "On-site / Hybrid",
    description: "Developed modern APIs and full-stack solutions. Optimized data handling and improved overall API response times. Acted as a core contributor to main product lines.",
    achievements: [
      "Engineered real-time features using WebSockets and Node.js",
      "Architected clean React component structures and reusable logic",
      "Collaborated heavily with design teams to enforce premium UX flows"
    ]
  },
  {
    role: "Web Development Intern",
    company: "EduSkills",
    duration: "2022 - 2023",
    location: "Remote",
    description: "Worked on responsive frontend web development, mastering agile workflows and modern frontend ecosystems.",
    achievements: [
      "Designed mobile-first responsive interfaces and landing pages",
      "Improved Lighthouse performance scores by over 15%",
      "Integrated complex RESTful APIs smoothly into React states"
    ]
  }
];

const Experience = () => {
  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-16 text-center md:text-left">Professional <span className="text-primary">Experience</span></h2>
        
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#050505] bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase size={16} />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass p-6 md:p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all hover:-translate-y-1"
              >
                <div className="flex flex-col gap-1 mb-5">
                  <h3 className="font-bold text-xl md:text-2xl text-white">{exp.role}</h3>
                  <h4 className="text-primary font-semibold text-lg">{exp.company}</h4>
                  <div className="flex flex-wrap gap-4 text-xs md:text-sm text-gray-500 mt-3 font-medium">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {exp.duration}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> {exp.location}</span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm md:text-base mb-5 leading-relaxed">{exp.description}</p>
                <ul className="space-y-2.5">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm md:text-base text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Experience;
