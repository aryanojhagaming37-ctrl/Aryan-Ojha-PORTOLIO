import { motion } from 'motion/react';

export default function Footer() {
  const text = "ARYAN OJHA PORTFOLIO";
  
  return (
    <footer className="py-6 border-t border-purple-500/20 relative z-10 bg-black/80 backdrop-blur-md overflow-hidden flex items-center">
      <motion.div 
        className="flex whitespace-nowrap gap-8 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-3xl md:text-5xl font-black font-display uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500">
              {text}
            </span>
            <span className="text-purple-500/50 text-2xl md:text-4xl">•</span>
          </div>
        ))}
      </motion.div>
    </footer>
  );
}
