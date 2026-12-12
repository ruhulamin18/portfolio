import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PortfolioBackground from './PortfolioBackground';
import {
  BrainCircuit,
  Briefcase,
  Building2,
  Factory,
  ShieldCheck,
  Terminal,
  Globe,
  Layers,
  Github,
  ExternalLink,
  Image,
  Search,
  X,
} from 'lucide-react';

const githubProfile = 'https://github.com/ruhulamin18';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const projects = [
    {
      title: 'BhumiMitro',
      filterCategory: 'Civic & Land Tech',
      category: 'FULL STACK / LAND VERIFICATION & GIS',
      status: 'BILINGUAL PROPTECH',
      description:
        'A bilingual (Bangla & English) land record pre-verification and fraud risk assessment platform for Bangladesh, featuring a diagnostic risk scoring engine, chain-of-title genealogy, char/riverine risk radar, QR verification, and dynamic OpenStreetMap navigation.',
      tech: ['NEXT.JS 15', 'TYPESCRIPT', 'TAILWIND CSS V4', 'OPENSTREETMAP'],
      icon: <ShieldCheck size={22} />,
      image:
        '/images/projects/bhumimitro.jpg',
      github: 'https://github.com/ruhulamin18/BhumiMitro',
      live: 'https://bhumi-mitro.vercel.app',
    },
    {
      title: 'Dhaka Smart City Corporation',
      filterCategory: 'Civic & Land Tech',
      category: 'FRONTEND / SMART CITY PLATFORM',
      status: 'BILINGUAL CIVIC TECH',
      description:
        'A bilingual (Bangla & English) digital citizen service platform featuring public municipal tools, a Citizen Portal, an Admin Command Portal, QR certificate verification, holding tax calculator, and interactive GIS city mapping.',
      tech: ['NEXT.JS 15', 'REACT 19', 'TYPESCRIPT', 'TAILWIND CSS V4'],
      icon: <Building2 size={22} />,
      image:
        '/images/projects/dhaka-smart-city.jpg',
      github: 'https://github.com/ruhulamin18/dhaka-city-corporation',
      live: 'https://dhaka-city-corporation.vercel.app',
    },
    {
      title: 'Personal Portfolio Website',
      filterCategory: 'Portfolio & Creative',
      category: 'Frontend Development',
      status: 'Live-ready',
      description:
        'A modern and responsive portfolio website built using React.js and Tailwind CSS. It showcases my skills, projects, education, and contact information with smooth animations and clean user experience.',
      tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'EmailJS'],
      icon: <Layers size={22} />,
      image:
        '/images/projects/personal-portfolio.jpg',
      github: 'https://github.com/ruhulamin18/Portfolio',
      live: 'https://mdruhulamin18.vercel.app',
    },

    {
      title: 'AI GitHub Portfolio Analyzer',
      filterCategory: 'Developer & Productivity Tools',
      category: 'Full Stack / AI Web Application',
      status: 'Gemini AI powered',
      description:
        'AI-powered full-stack web application that analyzes GitHub portfolios, evaluates repository health, identifies skill gaps, and provides personalized career insights using Google Gemini AI.',
      tech: ['React', 'Full Stack', 'Google Gemini AI', 'GitHub API'],
      icon: <BrainCircuit size={22} />,
      image:
        '/images/projects/ai-github-analyzer.jpg',
      github: 'https://github.com/ruhulamin18/ai-github-portfolio-analyzer',
      live: 'https://ai-github-portfolio-analyzer.vercel.app/',
    },
    {
      title: 'Alliance Sourcing BD',
      filterCategory: 'Business Platforms',
      category: 'FULL STACK / CORPORATE & B2B WEB APP',
      status: 'B2B APPAREL SOURCING',
      description:
        'A modern, responsive B2B garment sourcing and buying house platform connecting international buyers with Bangladesh apparel manufacturers, showcasing factory capabilities, machinery, product catalogs, and end-to-end production workflows.',
      tech: ['NEXT.JS', 'REACT 19', 'TYPESCRIPT', 'TAILWIND CSS'],
      icon: <Factory size={22} />,
      image:
        '/images/projects/alliance-sourcing.jpg',
      github: 'https://github.com/ruhulamin18/Alliance-Sourcing-BD',
      live: 'https://alliance-sourcing-bd-xi.vercel.app',
    },

    {
      title: 'Purabi General Insurance Digital Portal',
      filterCategory: 'Business Platforms',
      category: 'Frontend / Insurance Platform',
      status: 'Enterprise portal',
      description:
        'Modern React-based digital insurance platform for instant quotations, health plan comparison, claim tracking, and secure payment workflows with a responsive, enterprise-focused user experience.',
      tech: ['React', 'JavaScript', 'Responsive UI', 'Payment Workflows'],
      icon: <Globe size={22} />,
      image:
        '/images/projects/purabi-insurance.jpg',
      github: 'https://github.com/ruhulamin18/purabi-insurance-portal',
      live: 'https://purabi-insurance-portal.vercel.app',
    },

    {
      title: 'GitHub Workspace',
      filterCategory: 'Developer & Productivity Tools',
      category: 'Full Stack / React Web Application',
      status: 'Mini GitHub client',
      description:
        ' Modern React-based GitHub workspace for exploring repositories, developer profiles, and GitHub data with search, favorites, collections, authentication, notifications, and personalized dashboard features.',
      tech: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'Context API',
        'GitHub REST API',
      ],
      icon: <Search size={22} />,
      image:
        '/images/projects/github-workspace.jpg',
      github: 'https://github.com/ruhulamin18/github-workspace',
      live: 'https://github-workspace-ruhulamin18.vercel.app/',
    },
    {
      title: 'AAA Future-Edge',
      filterCategory: 'Business Platforms',
      category: 'NEXT.JS 16 / CORPORATE WEB PLATFORM',
      status: 'CORPORATE CONSULTING',
      description:
        'A multi-page, responsive corporate website for AAA Future-Edge presenting HR and IT consulting strategies, career opportunities, interactive blog articles, a filterable gallery, and SEO-optimized App Router architecture.',
      tech: ['NEXT.JS 16', 'REACT 19', 'TYPESCRIPT', 'TAILWIND CSS 4'],
      icon: <Briefcase size={22} />,
      image:
        '/images/projects/aaa-future-edge.jpg',
      github: 'https://github.com/ruhulamin18/AAA-Future-Edge',
      live: 'https://aaa-future-edge-olive.vercel.app',
    },

    {
      title: 'Dhaka Metro Rail 3D Simulation',
      filterCategory: '3D & Simulation',
      category: '3D Graphics / OpenGL Simulation',
      status: 'MRT Line-6 simulation',
      description:
        'Interactive 3D Dhaka Metro Rail (MRT Line-6) simulation built with C and OpenGL, featuring a moving train, station and city environments, day/night modes, animation, lighting, and interactive camera controls.',
      tech: ['C', 'OpenGL', '3D Graphics', 'Animation'],
      icon: <Globe size={22} />,
      image:
        '/images/projects/dhaka-metro-rail.jpg',
      github: 'https://github.com/ruhulamin18/MRT-6-Metro-Simulation',
      live: 'https://www.youtube.com/watch?v=kjZAIXfnf2w',
    },

    {
      title: 'FrameCraft',
      filterCategory: 'Portfolio & Creative',
      category: 'Frontend / JavaScript Web Application',
      status: 'Photography gallery',
      description:
        'Premium photography gallery built with vanilla JavaScript, featuring responsive layouts, category filtering, search, favorites, fullscreen lightbox, slideshow mode, and EXIF-style image details.',
      tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'Responsive UI'],
      icon: <Image size={22} />,
      image:
        '/images/projects/framecraft.jpg',
      github: 'https://github.com/ruhulamin18/CodeAlpha-image-gallery',
      live: 'https://framecraft-image-gallery.vercel.app',
    },
    
    {
      title: 'Parking Management System',
      filterCategory: 'Academic Systems',
      category: 'Software Development',
      status: 'Academic',
      description:
        'Developed a parking management system to manage vehicle entry, exit, and parking records. Integrated SQLite for efficient data storage and parking record management.',
      tech: ['Python', 'SQLite'],
      icon: <Terminal size={22} />,
      image:
        '/images/projects/parking-management.jpg',
      github: 'https://github.com/ruhulamin18/ParkingManagementSystem',
      live: 'https://parkingmanagementsystem-n6wf.onrender.com/',
    },

    {
      title: 'Student Management System',
      filterCategory: 'Academic Systems',
      category: 'Web Application',
      status: 'Academic',
      description:
        'Developed a web-based student management system with CRUD functionality. Integrated MySQL for secure and efficient data management.',
      tech: ['Python', 'Flask', 'MySQL'],
      icon: <Terminal size={22} />,
      image:
        '/images/projects/student-management.jpg',
      github: 'https://github.com/ruhulamin18/Student-Management-System',
      live: null,
    },

    {
      title: 'DayList – Smart To-Do App',
      filterCategory: 'Developer & Productivity Tools',
      category: 'Frontend / React Web Application',
      status: 'Productivity app',
      description:
        'Modern and responsive React-based task management app for organizing daily tasks with categories, priorities, search, filtering, progress tracking, dark mode, and local storage persistence.',
      tech: ['React', 'JavaScript', 'Responsive UI', 'Local Storage'],
      icon: <Layers size={22} />,
      image:
        '/images/projects/daylist.jpg',
      github: 'https://github.com/ruhulamin18/To-Do-List',
      live: 'https://to-do-list-five-rust.vercel.app/',
    },

  ];

  const filterCategories = [
    'All',
    ...new Set(projects.map((project) => project.filterCategory)),
  ];
  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.filterCategory === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="page-shell relative overflow-hidden py-20 bg-slate-50 border-y border-slate-200 dark:bg-slate-950 dark:border-white/10"
    >
      <PortfolioBackground variant="projects" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block py-2 px-4 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-700 text-xs font-bold tracking-widest uppercase mb-5 dark:bg-cyan-400/10 dark:border-cyan-400/30 dark:text-cyan-200">
            My Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mb-5 text-slate-950 dark:text-white">
            Featured Projects
          </h2>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            A collection of academic, software development, machine learning,
            and web development projects that demonstrate my technical skills
            and problem-solving abilities.
          </p>
        </motion.div>

        <div
          className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="group"
          aria-label="Filter projects by category"
        >
          {filterCategories.map((category) => {
            const isActive = activeCategory === category;
            const projectCount =
              category === 'All'
                ? projects.length
                : projects.filter((project) => project.filterCategory === category)
                    .length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                aria-label={`${category}: ${projectCount} project${projectCount === 1 ? '' : 's'}`}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                  isActive
                    ? 'border-cyan-600 bg-cyan-600 text-white shadow-sm shadow-cyan-600/20 dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
                    : 'border-slate-200 bg-white/80 text-slate-600 hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-200'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300'
                  }`}
                >
                  {projectCount}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                layout: { duration: 0.3, ease: 'easeInOut' },
                opacity: { duration: 0.2 },
                y: { duration: 0.25, delay: idx * 0.04 },
              }}
              role="group"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              aria-haspopup="dialog"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-white/10 dark:shadow-black/20"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/70 bg-white/90 text-cyan-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/85 dark:text-cyan-300">
                    {project.icon}
                  </div>

                  <span className="max-w-[70%] truncate rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/85 dark:text-slate-200">
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col border-t border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent">
                <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300">
                  {project.category}
                </span>

                <h3 className="mb-1.5 text-base font-bold leading-snug text-slate-950 transition-colors group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="mb-3 w-fit text-xs font-semibold text-cyan-700 transition-colors hover:text-cyan-500 dark:text-cyan-300 dark:hover:text-cyan-200"
                >
                  View Details <span aria-hidden="true">→</span>
                </button>

                {project.features && (
                  <ul className="mb-3 space-y-2 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500 dark:bg-cyan-300" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mb-3 mt-auto flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
                  {project.github ? (
                    <a
                      href={project.github}
                      onClick={(event) => event.stopPropagation()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                      Details on request
                    </span>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      onClick={(event) => event.stopPropagation()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-cyan-500"
                    >
                      <ExternalLink size={14} />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              aria-describedby="project-dialog-description"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-slate-900 text-white shadow-2xl shadow-black/40"
            >
              <div className="relative h-44 sm:h-60">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                <span className="absolute bottom-4 left-5 block text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  {selectedProject.category}
                </span>
                <span className="absolute right-4 top-4 max-w-[70%] truncate rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-100 backdrop-blur">
                  {selectedProject.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-14 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-slate-950/75 text-white transition-colors hover:bg-cyan-600"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 sm:p-7">
                <h3 id="project-dialog-title" className="text-xl font-bold leading-snug sm:text-2xl">
                  {selectedProject.title}
                </h3>
                <p id="project-dialog-description" className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.features?.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
                    >
                      <Github size={16} />
                      GitHub Code
                    </a>
                  )}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-cyan-500"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;
