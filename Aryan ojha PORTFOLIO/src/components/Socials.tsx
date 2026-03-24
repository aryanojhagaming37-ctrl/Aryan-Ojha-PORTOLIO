import { motion } from 'motion/react';
import { Youtube, Instagram, ArrowRight } from 'lucide-react';

export default function Socials() {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Connect & <span className="gradient-text">Follow</span></h2>
          <p className="text-gray-400">Join my journey across platforms</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.a
            href="https://youtube.com/@aaryanojha-x4w"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 rounded-3xl border border-red-500/20 hover:border-red-500/50 transition-all group relative overflow-hidden block"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-500/20 blur-3xl rounded-full group-hover:bg-red-500/30 transition-colors pointer-events-none"></div>
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                <Youtube className="w-8 h-8 text-red-500" />
              </div>
              <ArrowRight className="w-6 h-6 text-gray-500 group-hover:text-red-400 transition-colors transform group-hover:translate-x-2" />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">YouTube Channel</h3>
              <p className="text-gray-400 mb-4">@aaryanojha-x4w</p>
              <div className="flex items-center gap-4 text-sm font-mono">
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400">Tech</span>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400">Vlogs</span>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400">Edits</span>
              </div>
            </div>
          </motion.a>

          <motion.a
            href="https://www.instagram.com/aaryan919187/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 rounded-3xl border border-pink-500/20 hover:border-pink-500/50 transition-all group relative overflow-hidden block"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-tr from-yellow-500/20 via-pink-500/20 to-purple-500/20 blur-3xl rounded-full group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
                <Instagram className="w-8 h-8 text-pink-500" />
              </div>
              <ArrowRight className="w-6 h-6 text-gray-500 group-hover:text-pink-400 transition-colors transform group-hover:translate-x-2" />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Instagram</h3>
              <p className="text-gray-400 mb-4">@aaryan919187</p>
              <div className="flex items-center gap-4 text-sm font-mono">
                <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400">Life</span>
                <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400">BTS</span>
                <span className="px-3 py-1 rounded-full bg-pink-500/10 text-pink-400">Art</span>
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
