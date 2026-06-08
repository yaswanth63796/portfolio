import { Mail, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary/20 blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/15 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <div className="flex flex-col items-center justify-center space-y-8">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-card border border-dark-border/60 text-xs text-gray-300 font-mono backdrop-blur-sm animate-pulse-glow shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-spin" style={{ animationDuration: '3s' }} />
            <span>Open for SDE Internships 2026/2027</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4 max-w-4xl">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
              Crafting Digital Experiences <br />
              <span className="gradient-text">Through Code</span>
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto font-sans leading-relaxed">
              Hi, I'm <span className="text-white font-semibold">Yaswanth V</span>, a passionate Full-Stack Developer and Competitive Programmer, pursuing Computer Science engineering.
            </p>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
            <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group hover:border-primary/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-3xl font-bold font-mono text-white group-hover:scale-105 transition-transform duration-300">210+</span>
              <span className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-wider">LeetCode Solved</span>
            </div>
            
            <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group hover:border-secondary/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-3xl font-bold font-mono text-white group-hover:scale-105 transition-transform duration-300">900+</span>
              <span className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-wider">SkillRack Solved</span>
            </div>

            <div className="glass-panel col-span-2 md:col-span-1 p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group hover:border-accent/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-3xl font-bold font-mono text-white group-hover:scale-105 transition-transform duration-300">8.2</span>
              <span className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-wider">CGPA (5th Sem BE-CSE)</span>
            </div>
          </div>

          {/* Call-to-actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
            <a
              href="#projects"
              className="w-full sm:w-auto glow-btn flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-mono font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              View My Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            
            <a
              href="#contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-dark-card border border-dark-border hover:bg-dark-cardLight hover:border-gray-500 text-white font-mono font-semibold transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

          {/* Contact Details & Socials Quick Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-6 text-sm text-gray-400 font-mono border-t border-dark-border/40 w-full max-w-2xl">
            <a href="mailto:yeshuv24@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4 text-primary" />
              yeshuv24@gmail.com
            </a>
            <a href="tel:6379659010" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="w-4 h-4 text-secondary" />
              +91 6379659010
            </a>
            <div className="flex items-center gap-4 border-l border-dark-border pl-6">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1 rounded-lg bg-dark-card border border-dark-border/60 hover:text-white hover:bg-dark-cardLight hover:border-primary/50 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1 rounded-lg bg-dark-card border border-dark-border/60 hover:text-white hover:bg-dark-cardLight hover:border-secondary/50 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Wave at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dark-bg to-transparent pointer-events-none" />
    </section>
  );
}
