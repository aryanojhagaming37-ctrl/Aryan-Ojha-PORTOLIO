import { motion } from 'motion/react';
import { Play, Star, TrendingUp } from 'lucide-react';

export default function Freelance() {
  return (
    <section className="py-20 relative z-10 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-2 mt-8"
              >
                <div className="w-full h-40 rounded-xl bg-gray-800 relative overflow-hidden group">
                  <img src="https://i.pinimg.com/736x/bf/b9/76/bfb97635587901c557bb01aa8480bc90.jpg" alt="Edit 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-10 h-10 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="glass-card rounded-2xl p-2"
              >
                <div className="w-full h-48 rounded-xl bg-gray-800 relative overflow-hidden group">
                  <img src="https://i.pinimg.com/736x/12/72/b0/1272b0d8a44337e393b345d0bbab2748.jpg" alt="Edit 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-10 h-10 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Freelance <br/><span className="gradient-text">Video Editing</span></h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              With a deep passion for storytelling, I transform raw footage into captivating visual narratives. My edits are designed to maximize viewer retention and engagement.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Star, title: "High-Quality Edits", desc: "Crisp cuts, smooth transitions, and professional color grading." },
                { icon: TrendingUp, title: "Engagement-Focused", desc: "Optimized pacing for YouTube, Reels, and TikTok algorithms." },
                { icon: Play, title: "Storytelling", desc: "Crafting a compelling narrative arc in every video." }
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-purple-900/30 border border-purple-500/30 flex items-center justify-center shrink-0 mr-4">
                    <item.icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="mt-10 px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Hire Me for Editing
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
