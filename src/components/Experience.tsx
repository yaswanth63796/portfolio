import { Briefcase, GraduationCap, Calendar, Award } from 'lucide-react';

interface TimelineItem {
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  period: string;
  description: string[];
  color: string;
  badge?: string;
}

export default function Experience() {
  const timelineData: TimelineItem[] = [
    {
      type: 'work',
      title: 'MERN Stack Developer Intern',
      subtitle: 'HemGuru',
      period: '2025',
      description: [
        'Developed a full-stack Hostel Management System using MongoDB, Express.js, React.js, and Node.js.',
        'Implemented secure user registration and login workflows using JSON Web Tokens (JWT).',
        'Designed role-based access controls allowing wardens to manage and resolve student complaints.',
        'Collaborated with a team of 5 to structure RESTful APIs and integrate frontend panels with the backend.'
      ],
      color: 'border-primary text-primary bg-primary/10',
      badge: 'Internship'
    },
    {
      type: 'education',
      title: 'Bachelor of Engineering in Computer Science',
      subtitle: 'Sri Eshwar College of Engineering',
      period: '2024 - 2028',
      description: [
        'Currently pursuing a B.E. in CSE, maintaining an 8.2 CGPA through the 5th semester.',
        'Actively participating in coding contests, hackathons, and technical projects.',
        'Secured First Prize in the college-level MiniProject Competition (2026).'
      ],
      color: 'border-secondary text-secondary bg-secondary/10',
      badge: 'CGPA: 8.2 (5th Sem)'
    },
    {
      type: 'education',
      title: 'Higher Secondary Certificate (HSC)',
      subtitle: 'Holy Cross Matric Hr Sec School',
      period: '2022 - 2023',
      description: [
        'Completed higher secondary schooling with an aggregate of 90%.',
        'Specialized in Mathematics, Physics, Chemistry, and Computer Science.'
      ],
      color: 'border-accent text-accent bg-accent/10',
      badge: '90%'
    },
    {
      type: 'education',
      title: 'Secondary School Leaving Certificate (SSLC)',
      subtitle: 'Holy Cross Matric Hr Sec School',
      period: '2021 - 2022',
      description: [
        'Completed general secondary education with full credits.'
      ],
      color: 'border-gray-500 text-gray-400 bg-gray-500/10',
      badge: 'First Class'
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-card border border-dark-border/60 text-xs font-mono text-primary uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            Path & Timeline
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-mono">
            Education & <span className="gradient-text-purple-cyan">Experience</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm sm:text-base">
            A chronological timeline of my academic background and professional full-stack development experience.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-dark-border/80 ml-4 sm:ml-6 md:ml-32 space-y-12">
          {timelineData.map((item, index) => (
            <div key={index} className="relative pl-8 sm:pl-10">
              
              {/* Timeline Icon Node */}
              <div className={`absolute -left-5 top-0 w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg ${item.color}`}>
                {item.type === 'work' ? (
                  <Briefcase className="w-4 h-4" />
                ) : (
                  <GraduationCap className="w-5 h-5" />
                )}
              </div>

              {/* Date Indicator (Left Side for Desktop) */}
              <div className="hidden md:block absolute -left-[140px] top-2 w-28 text-right font-mono text-sm text-gray-400">
                <div className="flex items-center justify-end gap-1.5 font-bold">
                  <Calendar className="w-3.5 h-3.5 text-secondary" />
                  {item.period}
                </div>
              </div>

              {/* Timeline Card */}
              <div className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden group">
                {/* Neon Glow Hover Effect */}
                <div className={`absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-current ${
                  item.type === 'work' ? 'text-primary' : 'text-secondary'
                }`} />

                {/* Header details */}
                <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                  <div>
                    <span className="md:hidden inline-flex items-center gap-1 text-xs text-secondary font-mono mb-1 font-bold">
                      <Calendar className="w-3 h-3" /> {item.period}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-wide">{item.title}</h3>
                    <h4 className="text-sm font-semibold text-gray-400 font-mono mt-0.5">{item.subtitle}</h4>
                  </div>
                  {item.badge && (
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-dark-card border border-dark-border ${
                      item.type === 'work' ? 'text-primary border-primary/30' : 'text-secondary border-secondary/30'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Point details */}
                <ul className="space-y-2 text-gray-300 text-sm sm:text-base font-sans list-disc list-inside">
                  {item.description.map((point, pIdx) => (
                    <li key={pIdx} className="leading-relaxed hover:text-white transition-colors duration-200">
                      <span className="text-gray-300 font-normal">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
