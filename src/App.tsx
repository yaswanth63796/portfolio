import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import CodingStats from './components/CodingStats';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg selection:bg-primary selection:text-white">
      {/* Dynamic Backdrops */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.07]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Experience />
        <Skills />
        <CodingStats />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
