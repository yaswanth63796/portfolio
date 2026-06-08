import { ExternalLink, Code2, Layers, Cpu } from 'lucide-react';
import { Github } from './Icons';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  category: string;
  icon: React.ReactNode;
}

export default function Projects() {
  const projectsData: Project[] = [
    {
      title: 'IntelCity',
      category: 'Mobile & AI/ML',
      icon: <Cpu className="w-4 h-4 text-primary" />,
      description: 'A smart civic issue reporting system. Features MobileNetV2 transfer learning for issue image classification, NDVI-based satellite analysis for green-cover tracking, and detailed regional heatmap dashboards for admins to monitor civic alerts.',
      image: '/intelcity.png',
      tags: ['Flutter', 'Express.js', 'Python Flask', 'MobileNetV2', 'NDVI Analysis'],
      github: 'https://github.com',
      demo: 'https://github.com'
    },
    {
      title: 'DRVSTORES',
      category: 'Full-Stack Web',
      icon: <Layers className="w-4 h-4 text-secondary" />,
      description: 'Provision Store Management System. Features role-based access for shopkeepers and customers, real-time inventory tracking, automated bill generation, multilingual support (including Tamil), and digital bill tracking.',
      image: '/drvstores.png',
      tags: ['React.js', 'Spring Boot (Java)', 'MongoDB', 'REST API'],
      github: 'https://github.com',
      demo: 'https://github.com'
    },
    {
      title: 'Hostel Management System',
      category: 'MERN Stack Web',
      icon: <Code2 className="w-4 h-4 text-accent" />,
      description: 'Developed during HemGuru internship. A secure hostel complaint management system with JWT authentication, role-based controls for students to lodge tickets and wardens to update resolution statuses.',
      image: '/hostel_mgmt.png',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth'],
      github: 'https://github.com',
      demo: 'https://github.com'
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-bg/30">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-card border border-dark-border/60 text-xs font-mono text-primary uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            My Creations
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-mono">
            Featured <span className="gradient-text-purple-cyan">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm sm:text-base">
            A selection of full-stack web applications, AI integrations, and mobile solutions I have built.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div 
              key={index} 
              className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-dark-border hover:shadow-2xl transition-all duration-300"
            >
              <div>
                {/* Project Image Panel */}
                <div className="relative aspect-video w-full overflow-hidden bg-dark-card">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent z-10 opacity-60" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-dark-bg/80 border border-dark-border backdrop-blur-sm text-gray-300">
                    {project.icon}
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-secondary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans min-h-[80px]">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tags & Action Links */}
              <div className="p-6 pt-0 space-y-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIndex) => (
                    <span 
                      key={tIndex} 
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-dark-card border border-dark-border/80 text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-dark-border/40" />

                {/* Actions */}
                <div className="flex items-center justify-between text-sm font-mono">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code Repository
                    </a>
                  )}
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-1.5 text-secondary hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
