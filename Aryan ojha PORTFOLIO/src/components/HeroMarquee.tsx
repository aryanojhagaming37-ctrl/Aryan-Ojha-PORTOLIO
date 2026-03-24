import { motion } from 'motion/react';

export default function HeroMarquee() {
  const text = "ARYAN OJHA PORTFOLIO";
  
  return (
    <div className="py-4 border-y border-purple-500/20 relative z-10 bg-black/80 backdrop-blur-md overflow-hidden flex items-center">
      <motion.div 
        className="flex whitespace-nowrap gap-8 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
      >
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-2xl md:text-4xl font-black font-display uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500">
              {text}
            </span>
            <span className="text-purple-500/50 text-xl md:text-3xl">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
