import { Cpu, Layers, Database, Globe, Wrench, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  level: string; // e.g. "Advanced", "Intermediate"
  percentage: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: <Cpu className="w-5 h-5" />,
      color: 'text-primary border-primary/30 bg-primary/5',
      skills: [
        { name: 'C++', level: 'Expert (LeetCode)', percentage: 90 },
        { name: 'C', level: 'Advanced (HackerRank)', percentage: 85 },
        { name: 'Java', level: 'Advanced (Spring Boot)', percentage: 80 }
      ]
    },
    {
      title: 'Frameworks & Runtimes',
      icon: <Layers className="w-5 h-5" />,
      color: 'text-secondary border-secondary/30 bg-secondary/5',
      skills: [
        { name: 'React.js', level: 'Advanced', percentage: 85 },
        { name: 'Node.js', level: 'Intermediate', percentage: 75 },
        { name: 'Spring Boot (Java)', level: 'Advanced', percentage: 80 }
      ]
    },
    {
      title: 'Databases & Storage',
      icon: <Database className="w-5 h-5" />,
      color: 'text-accent border-accent/30 bg-accent/5',
      skills: [
        { name: 'MongoDB', level: 'Advanced', percentage: 80 },
        { name: 'MySQL', level: 'Advanced', percentage: 85 }
      ]
    },
    {
      title: 'Frontend Technologies',
      icon: <Globe className="w-5 h-5" />,
      color: 'text-purple-400 border-purple-400/30 bg-purple-400/5',
      skills: [
        { name: 'HTML5 / CSS3', level: 'Expert', percentage: 90 },
        { name: 'Tailwind CSS', level: 'Expert', percentage: 92 },
        { name: 'TypeScript', level: 'Advanced', percentage: 80 }
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench className="w-5 h-5" />,
      color: 'text-teal-400 border-teal-400/30 bg-teal-400/5',
      skills: [
        { name: 'Git / GitHub', level: 'Advanced', percentage: 88 },
        { name: 'VS Code', level: 'Expert', percentage: 95 },
        { name: 'Canva', level: 'Intermediate', percentage: 70 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-bg/50">
      {/* Glow Orbs */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-card border border-dark-border/60 text-xs font-mono text-secondary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-mono">
            Technical <span className="gradient-text-cyan-pink">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm sm:text-base">
            A breakdown of my programming proficiencies, frameworks, databases, and tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className={`glass-panel p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:border-dark-border hover:shadow-xl`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-xl border ${category.color}`}>
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold font-mono text-white">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, sIndex) => (
                    <div key={sIndex} className="space-y-2 group">
                      
                      {/* Name & Label */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-200 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-gray-400">
                          {skill.level}
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="h-1.5 w-full bg-dark-cardLight rounded-full overflow-hidden border border-dark-border/55">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out group-hover:brightness-125"
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
