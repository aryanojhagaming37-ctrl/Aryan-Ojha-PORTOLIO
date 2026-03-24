import { motion } from 'motion/react';
import { Send, Mail, Instagram, Github } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Let's Build <span className="gradient-text">Something Amazing</span></h2>
          <p className="text-gray-400">Open for freelance opportunities and collaborations.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold mb-2">Contact Information</h3>
            <p className="text-gray-400 mb-4">Feel free to reach out to me through any of these platforms. I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
            
            <a href="mailto:aryanojhagaming37@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-purple-500/20 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all group">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-purple-300" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-medium text-gray-200 truncate">aryanojhagaming37@gmail.com</p>
              </div>
            </a>

            <a href="https://instagram.com/aryanojhagaming37" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-pink-500/20 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all group">
              <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Instagram className="w-6 h-6 text-pink-300" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm text-gray-400">Instagram</p>
                <p className="font-medium text-gray-200 truncate">@aryanojhagaming37</p>
              </div>
            </a>

            <a href="https://github.com/aryanojhagaming37-ctrl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl glass-card border border-gray-500/20 hover:border-gray-500/50 hover:bg-gray-500/10 transition-all group">
              <div className="w-12 h-12 rounded-full bg-gray-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6 text-gray-300" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm text-gray-400">GitHub</p>
                <p className="font-medium text-gray-200 truncate">aryanojhagaming37-ctrl</p>
              </div>
            </a>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass-card p-8 md:p-10 rounded-3xl border border-purple-500/20"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black/50 border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-black/50 border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-black/50 border border-purple-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-bold text-white flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all">
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
