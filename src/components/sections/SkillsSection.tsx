import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Users,
  MessagesSquare,
  Brain,
  Sparkles,
  LucideIcon
} from 'lucide-react';

interface TechIconProps {
  icon: string;
  name: string;
}

interface TechnicalSkill {
  name: string;
  icon: string | LucideIcon;
  color?: string;
}

interface SoftSkill {
  name: string;
  icon: LucideIcon;
  color: string;
  isLucide: boolean;
}

interface SkillCategory {
  title: string;
  skills: TechnicalSkill[] | SoftSkill[];
}

const TechIcon = ({ icon, name }: TechIconProps) => {
  return (
    <div className="w-8 h-8 relative">
      <Image 
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}/${icon}-original.svg`}
        alt={`${name} icon`}
        width={32}
        height={32}
        className="object-contain"
        title={name}
      />
    </div>
  );
};

const SkillsSection = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', icon: 'html5' },
        { name: 'CSS', icon: 'css3' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'React', icon: 'react' },
        { name: 'Bootstrap', icon: 'bootstrap' },
        { name: 'Tailwind CSS', icon: 'tailwindcss' },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'ASP.NET', icon: 'dotnetcore' },
        { name: 'C#', icon: 'csharp' },
        { name: 'PHP', icon: 'php' },
        { name: 'Python', icon: 'python' },
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Express JS', icon: 'express' },
        { name: 'Laravel', icon: 'laravel' },
        { name: 'Livewire', icon: 'livewire' },
      ]
    },
    {
      title: 'Bases de datos',
      skills: [
        { name: 'MySQL', icon: 'mysql' },
        { name: 'SQL Server', icon: 'microsoftsqlserver' },
        { name: 'PostgreSQL', icon: 'postgresql' },
      ]
    },
    {
      title: 'Herramientas',
      skills: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'VS Code', icon: 'vscode' },
        { name: 'Postman', icon: 'postman' },
        { name: 'Figma', icon: 'figma' },
        { name: 'Docker', icon: 'docker' },
      ]
    },
    {
      title: 'CMS, móvil y nube',
      skills: [
        { name: 'WordPress', icon: 'wordpress' },
        { name: 'Flutter', icon: 'flutter' },
        { name: 'Dart', icon: 'dart' },
        { name: 'Firebase', icon: 'firebase' },
        { name: 'Gemini API', icon: Sparkles, color: '#8B5CF6' },
      ]
    },
    {
      title: 'Soft Skills',
      skills: [
        { name: 'Trabajo en equipo', icon: Users, color: '#FF6B6B', isLucide: true },
        { name: 'Comunicación', icon: MessagesSquare, color: '#4CAF50', isLucide: true },
        { name: 'Proactividad', icon: Brain, color: '#9C27B0', isLucide: true },
      ]
    }
  ];

  const isSoftSkillsCategory = (skills: TechnicalSkill[] | SoftSkill[]): skills is SoftSkill[] => {
    return 'isLucide' in (skills[0] || {});
  };

  return (
    <section id="skill" className="portfolio-section skills-section">
      <div className="section-inner">
        <h2 className="section-heading gsap-reveal">
          <span className="text-teal-500">Mis</span> Habilidades
        </h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              className="skill-card gsap-reveal"
            >
              <h3>{category.title}</h3>
              {isSoftSkillsCategory(category.skills) ? (
                <div className="soft-skills">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="soft-skill"
                      whileHover={{ x: 5 }}
                    >
                      <div className="soft-skill-icon">
                        <skill.icon 
                          className="w-6 h-6"
                          style={{ color: skill.color }}
                        />
                      </div>
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="tech-skills">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="tech-skill"
                      title={skill.name}
                      whileHover={{ scale: 1.1 }}
                    >
                      {typeof skill.icon === 'string' ? (
                        <TechIcon icon={skill.icon} name={skill.name} />
                      ) : (
                        <div className="tech-icon-fallback">
                          <skill.icon
                            aria-hidden="true"
                            style={{ color: skill.color }}
                          />
                        </div>
                      )}
                      <span className="tech-skill-name">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;