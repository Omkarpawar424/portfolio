import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_KEY',
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          subject: `Portfolio Contact: Message from ${form.name}`,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      } else {
        setError('Something went wrong. Please email me directly.');
      }
    } catch {
      setError('Network error. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's <span className="text-primary">Connect</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Interested in working together or have a question? Send me a message and I'll get back to you as soon as possible.</p>
        </div>
        
        <div className="grid lg:grid-cols-5 gap-6 md:gap-12 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass p-6 md:p-8 rounded-3xl border border-white/5">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Info</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 glass flex items-center justify-center rounded-2xl text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-1">Email</h4>
                    <a href="mailto:omkar.pawar_comp23@pccoer.in" className="text-white hover:text-primary transition-colors pr-2 break-all text-sm md:text-base">
                      omkar.pawar_comp23@pccoer.in
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 glass flex items-center justify-center rounded-2xl text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-1">Phone</h4>
                    <a href="tel:+917066989025" className="text-white hover:text-primary transition-colors">
                      +91 70669 89025
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 glass flex items-center justify-center rounded-2xl text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-1">Location</h4>
                    <span className="text-white">Maharashtra, India</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 pt-8 border-t border-white/10">
                <a href="https://www.linkedin.com/in/omkar-pawar-8141bb292/" target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0077b5] text-white font-medium hover:bg-[#0077b5]/90 transition-all font-semibold">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden">
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-10 glass bg-black/80 flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-6">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent! 🎉</h3>
                  <p className="text-gray-400">Thanks for reaching out, {form.name || 'there'}! I'll respond to your email shortly.</p>
                </motion.div>
              )}

              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <MessageSquare className="text-primary" /> Send a Message
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-400">Your Name</label>
                  <input required id="name" type="text" value={form.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-400">Email Address</label>
                  <input required id="email" type="email" value={form.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all" placeholder="john@company.com" />
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <label htmlFor="phone" className="text-sm font-medium text-gray-400">Phone Number (Optional)</label>
                <input id="phone" type="tel" value={form.phone} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all" placeholder="+91 98765 43210" />
              </div>
              
              <div className="space-y-2 mb-6">
                <label htmlFor="message" className="text-sm font-medium text-gray-400">Message</label>
                <textarea required id="message" rows={5} value={form.message} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all resize-none" placeholder="How can I help you?" />
              </div>

              {error && (
                <p className="text-red-400 text-sm mb-4">{error}</p>
              )}
              
              <button 
                disabled={isSubmitting}
                type="submit" 
                className="w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary-dark transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
