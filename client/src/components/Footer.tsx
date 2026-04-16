import { Globe, Code, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-border py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Omkar Sahebrao Pawar. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="https://github.com/Omkarpawar424" target="_blank" rel="noreferrer" className="p-2 glass text-gray-400 hover:text-white hover:border-white/20 transition-all rounded-lg">
            <Code size={18} />
          </a>
          <a href="https://www.linkedin.com/in/omkar-pawar-8141bb292/" target="_blank" rel="noreferrer" className="p-2 glass text-gray-400 hover:text-white hover:border-white/20 transition-all rounded-lg">
            <Globe size={18} />
          </a>
          <a href="mailto:omkar.pawar_comp23@pccoer.in" className="p-2 glass text-gray-400 hover:text-white hover:border-white/20 transition-all rounded-lg">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
