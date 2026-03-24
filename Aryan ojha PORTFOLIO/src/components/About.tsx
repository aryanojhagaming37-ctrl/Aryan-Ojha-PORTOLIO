import { motion } from 'motion/react';
import { Brain, Code, Video } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">About <span className="gradient-text">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl border border-purple-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]"></div>
            <h3 className="text-2xl font-bold mb-6">The Mind Behind the Code</h3>
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              Aryan Ojha is a driven student with strong knowledge of calculus, linear algebra, and differential equations. 
              My academic background in Mathematics and Computing provides me with a unique perspective on problem-solving.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              I thrive at the intersection of analytical thinking and creative expression, whether it's optimizing an algorithm, designing a seamless user interface, or crafting an engaging video narrative.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: Brain, title: "Analytical Thinking", desc: "Complex problem solving & logic" },
              { icon: Code, title: "Web Development", desc: "Building interactive experiences" },
              { icon: Video, title: "Video Editing", desc: "Visual storytelling & pacing" },
              { icon: Brain, title: "Mathematics", desc: "Calculus & Linear Algebra" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center mb-4 group-hover:bg-purple-600/50 transition-colors">
                  <stat.icon className="w-6 h-6 text-purple-300" />
                </div>
                <h4 className="font-bold text-lg mb-2">{stat.title}</h4>
                <p className="text-sm text-gray-400">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
