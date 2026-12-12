import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = ({ isDark, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'education',
      'skills',
      'experience',
      'certificates',
      'projects',
      'contact',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: [0.15, 0.3, 0.5, 0.7],
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', sectionId: 'home' },
    { name: 'Education', href: '#education', sectionId: 'education' },
    { name: 'Skills', href: '#skills', sectionId: 'skills' },
    { name: 'Experience', href: '#experience', sectionId: 'experience' },
    { name: 'Certificates', href: '#certificates', sectionId: 'certificates' },
    { name: 'Projects', href: '#projects', sectionId: 'projects' },
    { name: 'Contact', href: '#contact', sectionId: 'contact' },
  ];

  const cvLink = '/Ruhul_Amin_CV.pdf';

  return (
    <nav
      className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'top-4 w-[92%] max-w-6xl rounded-full border border-slate-200/80 bg-white/95 py-0 shadow-lg shadow-slate-900/10 backdrop-blur-md dark:border-white/10 dark:bg-[#0d1526]/90 dark:shadow-black/30'
          : 'top-0 w-full max-w-none bg-transparent py-6'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between ${
          isScrolled ? 'px-4 py-2.5 lg:px-6' : 'px-6'
        }`}
      >

        {/* Logo */}
        <a href="#home" aria-label="Md. Ruhul Amin home">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group flex items-center"
          >
            <div className="flex h-12 w-20 items-center justify-center overflow-hidden transition-transform duration-300 group-hover:-translate-y-0.5">
              <img
                src={logo}
                alt="Ruhul Amin logo"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </a>

        {/* Desktop Menu */}
        <div
          className={`hidden items-center md:flex ${
            isScrolled ? 'gap-2 lg:gap-4 xl:gap-6' : 'gap-5 lg:gap-7'
          }`}
        >
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <a
                href={link.href}
                className={`${isScrolled ? 'text-xs lg:text-sm' : 'text-sm'} font-medium transition-colors ${
                  activeSection === link.sectionId
                    ? 'text-cyan-600 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300'
                }`}
              >
                {link.name}
              </a>
            </motion.div>
          ))}

          <a
            href={cvLink}
            target="_blank"
            rel="noopener noreferrer"
            type="application/pdf"
            className={`rounded-full border border-cyan-500/40 bg-cyan-500/10 font-semibold text-cyan-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-500 hover:text-white dark:text-cyan-200 ${
              isScrolled
                ? 'px-3 py-1.5 text-xs lg:px-4 lg:py-2 lg:text-sm'
                : 'px-4 py-2 text-sm'
            }`}
          >
            View My CV
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            <span className={`inline-flex transition-transform duration-300 ease-out ${isDark ? 'rotate-90 scale-110' : 'rotate-0 scale-100'}`}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
          >
            <span className={`inline-flex transition-transform duration-300 ease-out ${isDark ? 'rotate-90 scale-110' : 'rotate-0 scale-100'}`}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </span>
          </button>

          {/* Mobile Toggle */}
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-900 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`overflow-hidden backdrop-blur-xl md:hidden ${
              isScrolled
                ? 'absolute left-0 right-0 top-full mt-2 rounded-2xl border border-slate-200/80 bg-white/95 shadow-lg dark:border-white/10 dark:bg-[#0d1526]/95'
                : 'border-b border-slate-200 bg-white/95 dark:border-white/10 dark:bg-slate-950/95'
            }`}
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    const el = document.getElementById(link.sectionId);
                    if (el) {
                      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120);
                    } else {
                      setTimeout(() => (window.location.hash = link.href), 120);
                    }
                  }}
                  className={`text-lg font-medium transition-colors ${
                    activeSection === link.sectionId
                      ? 'text-cyan-600 dark:text-cyan-300'
                      : 'text-slate-700 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300'
                  }`}
                >
                  {link.name}
                </a>
              ))}

              <a
                href={cvLink}
                target="_blank"
                rel="noopener noreferrer"
                type="application/pdf"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 transition-colors hover:bg-cyan-500 hover:text-white dark:text-cyan-200"
              >
                View My CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
