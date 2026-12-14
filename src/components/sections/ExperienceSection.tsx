'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';

interface PortfolioEntry {
  id: string;
  title: string;
  summary: string;
  description?: string[];
  skills: string[];
}

interface ProfessionalExperience extends PortfolioEntry {
  company: string;
  role: string;
  period: string;
  location?: string;
}

const professionalExperiences: ProfessionalExperience[] = [
  {
    id: 'cancun-express',
    title: 'Aplicación web de gestión de cotizaciones, ventas e inventario',
    company: 'Cancun Express Rent a Car',
    role: 'Desarrollador Web (Estadías Profesionales)',
    period: 'Mayo 2024 - Agosto 2024',
    location: 'Cancún, México',
    summary:
      'Desarrollé una aplicación web para la gestión de cotizaciones, ventas e inventario de productos de autopartes. Utilicé Laravel con Livewire para el desarrollo del frontend dinámico y MySQL para la gestión de la base de datos.',
    description: [
      'Participé en el diseño e implementación de las interfaces del frontend, asegurando una experiencia de usuario intuitiva y eficiente.',
      'Diseñé e implementé módulos funcionales para cotizaciones, ventas, clientes, productos, administradores y configuración.',
      'Participé en la estructuración de una base de datos en MySQL.',
    ],
    skills: ['Laravel', 'Livewire', 'PHP', 'Tailwind CSS', 'MySQL', 'Git'],
  },
  {
    id: 'bwe-agency',
    title: 'Plugin de recomendación inmobiliaria para MBM Investments',
    company: 'BWE Agency',
    role: 'Desarrollador Web (Estadías Profesionales)',
    period: 'Enero 2026 - Marzo 2026',
    summary:
      'Desarrollé un plugin a medida para WordPress enfocado en recomendar departamentos y casas residenciales. Permite filtrar opciones según las necesidades del usuario mediante lógica de negocio en PHP y una interfaz integrada con WordPress.',
    skills: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript'],
  },
];

const academicProjects: PortfolioEntry[] = [
  {
    id: 'carmanage',
    title: 'Aplicación web Carmanage',
    summary:
      'Desarrollé un sistema de gestión de flotillas dedicados a la renta de autos. La plataforma centraliza la administración de vehículos, reservas, contratos, mantenimientos y seguros.',
    description: [
      'Diseñé e implementé módulos de gestión para registrar y administrar vehículos, reservas, contratos y mantenimientos, lo que permitió a los usuarios gestionar sus operaciones de manera centralizada y eficiente.',
      'Apliqué una arquitectura de cebolla (Onion Architecture) en el backend para garantizar una estructura modular y flexible, promoviendo la escalabilidad y el mantenimiento del sistema.',
      'Implementé autenticación y autorización de usuarios mediante JWT (JSON Web Tokens), asegurando un acceso seguro y controlado a la plataforma, tanto para administradores como para los socios.',
    ],
    skills: ['React', 'Tailwind CSS', '.NET', 'MySQL', 'Git'],
  },
  {
    id: 'bookify',
    title: 'Bookify — Sistema de gestión de préstamos de libros',
    summary:
      'Desarrollé una aplicación web para automatizar el catálogo de libros, préstamos, devoluciones y control de usuarios. Implementé la arquitectura MVC conectada a SQL Server, con control de permisos y seguimiento en tiempo real, y vistas web responsivas para la operación de bibliotecas.',
    skills: ['C#', 'ASP.NET', 'MVC', 'SQL Server', 'HTML', 'Tailwind CSS'],
  },
  {
    id: 'dogni',
    title: 'Dogni — Aplicación móvil',
    summary:
      'Desarrollé una aplicación móvil multiplataforma para gestionar donaciones a refugios de animales rescatados. Integra Firebase para la autenticación y una funcionalidad de inteligencia artificial con la API de Gemini (Nano Banana) para transformar fotografías de mascotas en avatares animados.',
    skills: ['Flutter', 'Dart', 'Firebase', 'Gemini API'],
  },
];

interface EntryCardProps {
  entry: PortfolioEntry;
  professional?: ProfessionalExperience;
}

const EntryCard = ({ entry, professional }: EntryCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `details-${entry.id}`;

  return (
    <article className="experience-card gsap-reveal">
      <h4>{entry.title}</h4>

      {professional && (
        <div className="experience-meta">
          <span>
            <Building2 aria-hidden="true" />
            {professional.company}
          </span>
          <span>
            <Briefcase aria-hidden="true" />
            {professional.role}
          </span>
          <span>
            <Calendar aria-hidden="true" />
            {professional.period}
          </span>
          {professional.location && (
            <span>
              <MapPin aria-hidden="true" />
              {professional.location}
            </span>
          )}
        </div>
      )}

      <p className="entry-summary">{entry.summary}</p>
      <div className="experience-tags" aria-label="Tecnologías">
        {entry.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      {entry.description && (
        <>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="experience-toggle"
            aria-expanded={isExpanded}
            aria-controls={detailsId}
          >
            {isExpanded ? (
              <>Ver menos <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Ver más <ChevronDown className="w-4 h-4" /></>
            )}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                id={detailsId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="experience-details"
              >
                <ul>
                  {entry.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </article>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="portfolio-section experience-section">
      <div className="section-inner">
        <h2 className="section-heading gsap-reveal">
          <span className="text-teal-500">Mi</span> Experiencia
        </h2>

        <div className="experience-group">
          <h3 className="experience-group-heading gsap-reveal">Experiencia profesional</h3>
          <div className="experience-list">
            {professionalExperiences.map((experience) => (
              <EntryCard
                key={experience.id}
                entry={experience}
                professional={experience}
              />
            ))}
          </div>
        </div>

        <div className="experience-group">
          <h3 className="experience-group-heading gsap-reveal">Proyectos académicos</h3>
          <div className="experience-list">
            {academicProjects.map((project) => (
              <EntryCard key={project.id} entry={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
