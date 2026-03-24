import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const videos = [
  {
    title: "most popular video , and helped thousand of studens ,",
    link: "https://youtu.be/fhEwbi7Z6-8?si=jciLf9-dtpm9UdqZ",
    thumbnail: "https://img.youtube.com/vi/fhEwbi7Z6-8/maxresdefault.jpg"
  },
  {
    title: "full hackathon vlog , our first hackathon",
    link: "https://youtu.be/zqJ4ztpy7Dc?si=hm93em07G9931nxN",
    thumbnail: "https://img.youtube.com/vi/zqJ4ztpy7Dc/maxresdefault.jpg"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">My <span className="gradient-text">YouTube Videos</span></h2>
            <p className="text-gray-400">Check out my latest content and vlogs</p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {videos.map((video, idx) => (
            <motion.a
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-2xl p-4 border border-purple-500/20 group cursor-pointer block"
            >
              <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#FF0000] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,0,0.5)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
              
              <div className="px-2 pb-2">
                <h3 className="font-bold text-lg md:text-xl line-clamp-2 text-gray-100 group-hover:text-purple-300 transition-colors">
                  {video.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
