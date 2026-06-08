import { Trophy, Medal, Star, Terminal, BarChart3 } from 'lucide-react';

export default function CodingStats() {
  return (
    <section id="stats" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Background Decorative Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-card border border-dark-border/60 text-xs font-mono text-accent uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            Competitive Profiles
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-mono">
            Coding <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm sm:text-base">
            My problem-solving accomplishments across popular competitive programming platforms.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* LeetCode Card */}
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-[#FFA116]/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#FFA116]/5 blur-2xl group-hover:bg-[#FFA116]/10 transition-colors" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-2xl bg-[#FFA116]/15 text-[#FFA116] border border-[#FFA116]/25">
                <Terminal className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#FFA116] bg-[#FFA116]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                LeetCode
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Problems Solved</span>
                <h3 className="text-4xl font-extrabold font-mono text-white">210+</h3>
              </div>

              <div className="h-px bg-dark-border/60" />

              <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div>
                  <span className="text-gray-500 text-xs block">Max Rating</span>
                  <span className="text-white font-bold text-base flex items-center gap-1 mt-0.5">
                    <Star className="w-4 h-4 text-[#FFA116] fill-[#FFA116]" />
                    1429
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-xs block">Contests</span>
                  <span className="text-white font-bold text-base block mt-0.5">10 Attended</span>
                </div>
              </div>
              
              <div className="pt-4">
                <a 
                  href="https://leetcode.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-[#FFA116] hover:text-white font-mono transition-colors"
                >
                  View LeetCode Profile
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* SkillRack Card */}
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-[#B57C59]/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#B57C59]/5 blur-2xl group-hover:bg-[#B57C59]/10 transition-colors" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-2xl bg-[#B57C59]/15 text-[#CD7F32] border border-[#B57C59]/25">
                <Medal className="w-6 h-6 animate-bounce" style={{ animationDuration: '3s' }} />
              </div>
              <span className="text-xs font-mono font-bold text-[#CD7F32] bg-[#B57C59]/15 px-2.5 py-1 rounded-full uppercase tracking-wider">
                SkillRack
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Problems Solved</span>
                <h3 className="text-4xl font-extrabold font-mono text-white">900+</h3>
              </div>

              <div className="h-px bg-dark-border/60" />

              <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div>
                  <span className="text-gray-500 text-xs block">Rank/Badge</span>
                  <span className="text-white font-bold text-base flex items-center gap-1 mt-0.5">
                    190-Bronze
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-xs block">Certificates</span>
                  <span className="text-white font-bold text-base block mt-0.5">5 Completed</span>
                </div>
              </div>

              <div className="pt-4">
                <a 
                  href="https://skillrack.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-[#CD7F32] hover:text-white font-mono transition-colors"
                >
                  View SkillRack Progress
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* HackerRank Card */}
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-[#2EC866]/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#2EC866]/5 blur-2xl group-hover:bg-[#2EC866]/10 transition-colors" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-2xl bg-[#2EC866]/15 text-[#2EC866] border border-[#2EC866]/25">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#2EC866] bg-[#2EC866]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                HackerRank
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">C++ Badge</span>
                <h3 className="text-4xl font-extrabold font-mono text-white flex items-center gap-1">
                  Star C++
                </h3>
              </div>

              <div className="h-px bg-dark-border/60" />

              <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div>
                  <span className="text-gray-500 text-xs block">C Language</span>
                  <span className="text-[#2EC866] font-bold text-base block mt-0.5">
                    2 Star
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-xs block">Focus Areas</span>
                  <span className="text-white font-bold text-base block mt-0.5">DSA & C++</span>
                </div>
              </div>

              <div className="pt-4">
                <a 
                  href="https://hackerrank.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-[#2EC866] hover:text-white font-mono transition-colors"
                >
                  View HackerRank Badges
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
