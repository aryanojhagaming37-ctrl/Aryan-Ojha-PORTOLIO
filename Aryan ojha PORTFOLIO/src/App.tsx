/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeroMarquee from './components/HeroMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Freelance from './components/Freelance';
import Stats from './components/Stats';
import Socials from './components/Socials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30">
      <CustomCursor />
      <ParticleBackground />
      <Navbar />
      
      <main>
        <Hero />
        <HeroMarquee />
        <About />
        <Stats />
        <Skills />
        <Projects />
        <Freelance />
        <Socials />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
