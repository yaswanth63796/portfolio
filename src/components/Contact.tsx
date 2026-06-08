import React, { useState } from 'react';
import { Mail, Phone, Send, MapPin, CheckCircle, Award } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setLoading(true);
    // Mock API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg/50">
      {/* Decorative glows */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-card border border-dark-border/60 text-xs font-mono text-secondary uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-mono">
            Contact <span className="gradient-text-cyan-pink">Me</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm sm:text-base">
            Feel free to reach out for internship opportunities, project collaborations, or general inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Info Column (Left 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Call card */}
            <a 
              href="tel:6379659010" 
              className="glass-panel p-6 rounded-2xl flex items-center gap-5 group hover:border-secondary/40 transition-all duration-300 block"
            >
              <div className="p-4 rounded-xl bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                <Phone className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Call Me</span>
                <span className="text-base font-bold text-white block group-hover:text-secondary transition-colors font-mono">
                  +91 6379659010
                </span>
              </div>
            </a>

            {/* Email card */}
            <a 
              href="mailto:yeshuv24@gmail.com" 
              className="glass-panel p-6 rounded-2xl flex items-center gap-5 group hover:border-primary/40 transition-all duration-300 block"
            >
              <div className="p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Email Me</span>
                <span className="text-base font-bold text-white block group-hover:text-primary transition-colors font-mono">
                  yeshuv24@gmail.com
                </span>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 group">
              <div className="p-4 rounded-xl bg-accent/10 text-accent">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Location</span>
                <span className="text-base font-bold text-white block font-sans">
                  Coimbatore, Tamil Nadu, India
                </span>
              </div>
            </div>

            {/* Achievements Card (Brief highlight) */}
            <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-dark-card to-dark-cardLight/30 border border-dark-border/40 space-y-4">
              <h4 className="text-white font-mono font-bold text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-secondary" />
                Quick Achievements
              </h4>
              <ul className="space-y-2 text-xs text-gray-400 font-mono">
                <li>• 1st Prize in MiniProject Competition @ SECE (2026)</li>
                <li>• Top 10 finalist at Technova @ CIT (2026)</li>
                <li>• Solved 900+ Problems on SkillRack (Bronze Badge)</li>
              </ul>
            </div>

          </div>

          {/* Form Column (Right 3 cols) */}
          <div className="lg:col-span-3">
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
              
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle className="w-12 h-12 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-gray-400 text-sm max-w-sm font-sans">
                      Thank you for reaching out, Yaswanth V will get back to you as soon as possible.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-lg font-bold font-mono text-white mb-2">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Your Name</label>
                      <input 
                        type="text" 
                        id="name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white text-sm focus:outline-none focus:border-secondary transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Your Email</label>
                      <input 
                        type="email" 
                        id="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white text-sm focus:outline-none focus:border-secondary transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Message</label>
                    <textarea 
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white text-sm focus:outline-none focus:border-secondary transition-all resize-none"
                      placeholder="Hi Yaswanth, I'd like to talk about..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full glow-btn flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-mono font-semibold hover:shadow-lg hover:shadow-primary/25 disabled:opacity-70 transition-all duration-300"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
