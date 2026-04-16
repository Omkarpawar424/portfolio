import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certifications', path: '/certifications' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 m-3 md:m-4 rounded-xl px-4 md:px-6 py-3 md:py-4 flex justify-between items-center bg-[#0a0a0a]/90 shadow-2xl backdrop-blur-xl border border-white/[0.06]">
        {/* Logo */}
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-tighter text-white flex items-center gap-1 hover:opacity-80 transition-opacity">
          Omkar<span className="text-primary">.dev</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-6 lg:gap-8">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-medium transition-colors hover:text-white ${location.pathname === link.path ? 'text-white' : 'text-gray-400'}`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-2 left-0 right-0 h-[2px] bg-primary rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="px-5 py-2 rounded-md bg-white text-black font-semibold hover:bg-gray-200 transition-all text-sm hidden md:block"
        >
          Contact Me
        </Link>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg glass text-white hover:bg-white/10 transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Slide-in Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0d0d0f]/95 backdrop-blur-2xl border-l border-white/[0.08] flex flex-col md:hidden shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
                <span className="text-lg font-bold text-white">
                  Omkar<span className="text-primary">.dev</span>
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg glass text-gray-400 hover:text-white transition-colors focus:outline-none"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {links.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                        location.pathname === link.path
                          ? 'bg-primary/15 text-primary border border-primary/20'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.name}
                      {location.pathname === link.path && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Drawer Footer CTA */}
              <div className="px-4 pb-8 pt-4 border-t border-white/[0.07]">
                <Link
                  to="/contact"
                  className="block w-full text-center py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all text-sm"
                >
                  Contact Me
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
