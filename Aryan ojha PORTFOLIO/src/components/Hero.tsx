import { motion } from 'motion/react';
import { Youtube } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-black mb-4 font-display leading-tight uppercase tracking-tighter"
            animate={{ 
              textShadow: [
                "0 0 10px rgba(139,92,246,0.2)", 
                "0 0 30px rgba(139,92,246,0.6)", 
                "0 0 10px rgba(139,92,246,0.2)"
              ] 
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500">
              ARYAN OJHA
            </span>
          </motion.h1>
          
          <motion.h2 
            className="text-xl md:text-2xl text-purple-300 mb-6 font-medium tracking-wide"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Mathematics • Web Development • Video Editing
          </motion.h2>
          
          <motion.p 
            className="text-gray-400 text-lg mb-8 max-w-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            I am Aryan Ojha, a passionate B.Tech student specializing in Mathematics and Computing, blending analytical thinking with creative digital skills.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.a 
              href="https://youtube.com/@aaryanojha-x4w" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-[#FF0000] font-bold text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,0,0,0.4)] hover:shadow-[0_0_30px_rgba(255,0,0,0.8)] hover:bg-[#CC0000]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Youtube className="w-6 h-6" />
              Visit My YouTube
            </motion.a>
            <motion.a 
              href="#contact" 
              className="px-8 py-4 font-bold text-white transition-all duration-300 border border-white/20 hover:border-white/60 hover:bg-white/5 glass-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>
        
        <div className="relative h-[500px] w-full hidden lg:block" style={{ perspective: '1000px' }}>
          {/* Floating NFT style cards */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 glass-card rounded-2xl p-4 border border-purple-500/40 z-20"
            animate={{ 
              y: [-20, 20, -20],
              rotateY: [-5, 5, -5],
              rotateX: [5, -5, 5]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-48 rounded-xl bg-gradient-to-br from-purple-900 to-blue-900 mb-4 overflow-hidden relative">
               <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/math/400/300')] bg-cover bg-center mix-blend-overlay opacity-60"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
               <div className="absolute bottom-3 left-3 font-mono text-xs text-purple-300">#001 MATH</div>
            </div>
            <h3 className="font-bold text-lg">Analytical Core</h3>
            <p className="text-xs text-gray-400 mt-1">Mathematics & Computing</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs font-mono text-purple-400">Current Bid</span>
              <span className="text-sm font-bold">∞ ETH</span>
            </div>
          </motion.div>
          
          <motion.div
            className="absolute top-1/4 left-1/4 w-48 h-64 glass-card rounded-2xl p-3 border border-blue-500/30 z-10 opacity-60"
            animate={{ 
              y: [15, -15, 15],
              rotateZ: [-10, -5, -10]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="w-full h-32 rounded-lg bg-gradient-to-br from-blue-900 to-cyan-900 mb-3 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/code/300/200')] bg-cover bg-center mix-blend-overlay opacity-60"></div>
            </div>
            <h3 className="font-bold text-sm">Web Dev</h3>
          </motion.div>

          <motion.div
            className="absolute bottom-1/4 right-1/4 w-56 h-72 glass-card rounded-2xl p-3 border border-pink-500/30 z-30 opacity-80"
            animate={{ 
              y: [-10, 10, -10],
              rotateZ: [5, 10, 5]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <div className="w-full h-40 rounded-lg mb-3 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://i.postimg.cc/Ffz4xxFD/unnamed.jpg')] bg-cover bg-center"></div>
            </div>
            <h3 className="font-bold text-base">Video Editor</h3>
            <p className="text-xs text-gray-400 mt-1">100+ videos edited for companies / malls / authorities ..</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
