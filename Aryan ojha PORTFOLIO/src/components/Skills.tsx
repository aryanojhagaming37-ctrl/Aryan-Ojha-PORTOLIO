import { motion } from 'motion/react';

const skills = [
  { category: "Mathematics", items: ["Calculus", "Linear Algebra", "Differential Equations", "Probability"], color: "from-blue-600 to-cyan-600" },
  { category: "Frontend Dev", items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"], color: "from-purple-600 to-pink-600" },
  { category: "Video Editing", items: ["Premiere Pro", "After Effects", "Color Grading", "Motion Graphics"], color: "from-orange-600 to-red-600" },
  { category: "Design", items: ["UI/UX Creativity", "Figma", "Wireframing", "Prototyping"], color: "from-emerald-600 to-teal-600" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Technical <span className="gradient-text">Arsenal</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-1 overflow-hidden group"
            >
              <div className="h-full w-full bg-[#0a0a0f] rounded-[22px] p-6 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${skillGroup.color}`}></div>
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${skillGroup.color} opacity-10 rounded-full blur-3xl group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                <h3 className="text-xl font-bold mb-6">{skillGroup.category}</h3>
                <ul className="space-y-3">
                  {skillGroup.items.map((item, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${skillGroup.color} mr-3`}></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
