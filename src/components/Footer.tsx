import { ArrowUp, Code2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-dark-border/40 bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand/Logo */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-dark-card border border-dark-border text-secondary">
            <Code2 className="w-4 h-4" />
          </div>
          <span className="font-mono text-sm font-bold text-white tracking-wide">
            YASWANTH V <span className="text-secondary">© 2026</span>
          </span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 rounded-xl bg-dark-card border border-dark-border/80 text-gray-400 hover:text-white hover:border-primary/50 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 rounded-xl bg-dark-card border border-dark-border/80 text-gray-400 hover:text-white hover:border-secondary/50 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-dark-card border border-dark-border/80 text-gray-400 hover:text-white hover:border-secondary/50 transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
