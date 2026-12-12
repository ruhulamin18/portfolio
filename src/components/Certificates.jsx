import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PortfolioBackground from './PortfolioBackground';
import {
  Award,
  Download,
  Expand,
  Minus,
  Plus,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';

const certificates = [
  {
    title: 'Python Programming Certificate',
    organization: 'UniAthena',
    year: '2026',
    description:
      'Completed Python programming training covering fundamentals, problem solving, and programming concepts.',
    image: '/certificates/previews/python-programming.jpg',
    link: '/certificates/python-programming.pdf',
  },
  {
    title: 'SPA Development with React.js',
    organization: 'National Cyber Security Agency (NCSA)',
    year: '2026',
    description:
      'Successfully completed a 7-day training program on SPA Development with React.js, organized by the National Cyber Security Agency, achieving a perfect score of 100.',
    image: '/certificates/previews/spa-development-react.jpg',
    link: '/certificates/SPA%20Development%20with%20React.Js.pdf',
  },
  {
    title: 'PKI Training',
    organization: 'Public Key Infrastructure (PKI)',
    year: '2026',
    description:
      'Completed training on Public Key Infrastructure (PKI), focusing on digital certificates, encryption, authentication, and secure communication.',
    image: '/certificates/previews/pki-training.jpg',
  },
  {
    title: 'IEEE ICADHI 2026 – Idea Competition Participant',
    organization: 'IEEE ICADHI 2026',
    year: '2026',
    description:
      'Presented "NeuroGuard AI", an AI-powered predictive healthcare solution for early detection of life-threatening medical emergencies at the IEEE ICADHI 2026 Idea Competition.',
    image: '/certificates/previews/ieee-icadhi-2026.jpg',
    link: '/certificates/ICADHI.pdf',
  },
  {
    title: 'IEEE WIE Day 2026 – National Idea Presentation Competition',
    organization: 'IEEE WIE Day 2026',
    year: '2026',
    description:
      'Presented "EcoMesh 2.0", an innovative coastal protection solution at the IEEE WIE Day 2026 National Idea Presentation Competition.',
    image: '/certificates/previews/ieee-wie-day-2026.jpg',
    link: '/certificates/IEEE%20SEU%20idea%20presentation.pdf',
  },
  {
    title: 'Leadership Competition Participation Certificate',
    organization: 'Leadership Development Program',
    year: '2025',
    description:
      'Demonstrated leadership, communication, and teamwork skills through competitive activities.',
    image: '/certificates/previews/leadership-competition.jpg',
    link: '/certificates/Leadership Competition Participation Certificate.pdf',
  },
  {
    title: 'Art of Living for Students’ Growth',
    organization: 'GOEDU',
    year: '2025',
    description:
      'Completed GOEDU training focused on personal growth and student development.',
    image: '/certificates/previews/goedu-art-of-living.jpg',
    link: '/certificates/goedu/Art%20of%20Living%20for%20Students%E2%80%99%20Growth.pdf',
  },
  {
    title: 'Google Sheets',
    organization: 'GOEDU',
    year: '2025',
    description:
      'Completed an online GOEDU certification program focused on Google Sheets.',
    image: '/certificates/previews/goedu-google-sheets.jpg',
    link: '/certificates/goedu/Google%20Sheets.pdf',
  },
  {
    title: 'Public Speaking for Success',
    organization: 'GOEDU',
    year: '2025',
    description:
      'Completed GOEDU training focused on public speaking and communication skills.',
    image: '/certificates/previews/goedu-public-speaking.jpg',
    link: '/certificates/goedu/Public%20Speaking%20for%20Success.pdf',
  },
  {
    title: 'Soft Skill and Hard Skill',
    organization: 'GOEDU',
    year: '2025',
    description:
      'Completed GOEDU training focused on developing soft skills and hard skills.',
    image: '/certificates/previews/goedu-soft-hard-skills.jpg',
    link: '/certificates/goedu/Soft%20Skill%20and%20Hard%20Skill.pdf',
  },
  {
    title: 'Take-off Contest Participation Certificate',
    organization: 'Daffodil International University',
    year: '2023',
    description:
      'Participated in innovation and competition activities that enhanced creativity, teamwork, and problem-solving abilities.',
    image: '/certificates/previews/take-off-contest.jpg',
    link: '/certificates/Take-off Contest Participation Certificate.pdf',
  },
  {
    title: 'National Skill Standard Basic Course Certificate',
    organization: 'Skills Development Program',
    year: '2021',
    description:
      'Successfully completed a 360-hour skill development training program and gained practical industry-relevant technical skills.',
    image: '/certificates/previews/national-skill-standard.jpg',
    link: '/certificates/National Skill Standard Basic Course Certificate.pdf',
  },
];

const summaryItems = [
  '11+ Certifications',
  'Leadership & Communication',
  'Programming & Machine Learning',
  'Continuous Learner',
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
      duration: 0.55,
      ease: 'easeOut',
    },
  }),
};

const CertificatePreview = ({ certificate }) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-slate-100 p-6 text-center dark:from-slate-800 dark:via-slate-900 dark:to-cyan-950">
        <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl border border-cyan-200 bg-white/80 text-cyan-600 shadow-sm dark:border-cyan-400/20 dark:bg-white/5 dark:text-cyan-300">
          <Award size={22} />
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
          Certificate Preview
        </span>
        <p className="mt-2 line-clamp-2 max-w-sm text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100">
          {certificate.title}
        </p>
        <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {certificate.organization}
        </span>
        <span className="mt-4 h-px w-20 bg-cyan-300/70 dark:bg-cyan-400/40" />
      </div>

      {imageUnavailable ? (
        certificate.link && (
          <iframe
            src={`${certificate.link}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
            title={`${certificate.title} preview`}
            aria-hidden="true"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
          />
        )
      ) : (
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate`}
          onError={() => setImageUnavailable(true)}
          className="absolute inset-0 h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="flex scale-95 items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-950/30 transition-all duration-300 group-hover:scale-100 group-hover:bg-cyan-500 group-focus-visible:scale-100">
          <ZoomIn size={17} />
          View Full Certificate
        </span>
      </div>
    </div>
  );
};

const CertificateModalPreview = ({
  certificate,
  zoom,
  position,
  isDragging,
  onZoomChange,
  onPositionChange,
  onDraggingChange,
  onImageLoad,
}) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const imageContainerRef = useRef(null);
  const dragStartRef = useRef(null);

  useEffect(() => {
    const imageContainer = imageContainerRef.current;
    if (!imageContainer) return undefined;

    const handleWheel = (event) => {
      if (event.target.closest('[data-zoom-controls]')) return;

      event.preventDefault();
      event.stopPropagation();

      if (event.deltaY !== 0) {
        onZoomChange(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
      }
    };

    imageContainer.addEventListener('wheel', handleWheel, { passive: false });

    return () => imageContainer.removeEventListener('wheel', handleWheel);
  }, [onZoomChange, zoom]);

  const startDragging = (event) => {
    if (zoom <= 1 || event.button !== 0 || event.target.closest('[data-zoom-controls]')) {
      return;
    }

    dragStartRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      x: position.x,
      y: position.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    onDraggingChange(true);
  };

  const panImage = (event) => {
    const dragStart = dragStartRef.current;
    const imageContainer = imageContainerRef.current;
    if (!dragStart || !imageContainer) return;

    const maxX = (imageContainer.clientWidth * (zoom - 1)) / 2;
    const maxY = (imageContainer.clientHeight * (zoom - 1)) / 2;
    const nextX = dragStart.x + event.clientX - dragStart.clientX;
    const nextY = dragStart.y + event.clientY - dragStart.clientY;

    onPositionChange({
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    });
  };

  const stopDragging = (event) => {
    if (!dragStartRef.current) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragStartRef.current = null;
    onDraggingChange(false);
  };

  const previewStyle = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${zoom})`,
    transformOrigin: 'center center',
    transition: isDragging ? 'none' : 'transform 180ms ease-out',
  };

  return (
    <div
      ref={imageContainerRef}
      onPointerDown={startDragging}
      onPointerMove={panImage}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onDoubleClick={(event) => {
        event.preventDefault();
        onZoomChange(zoom === 1 ? 2 : 1);
      }}
      className={`relative flex h-[55vh] max-h-[55vh] min-h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 select-none touch-none dark:border-white/10 dark:bg-slate-950 ${
        zoom === 1 ? 'cursor-zoom-in' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {imageUnavailable ? (
        certificate.link ? (
          <iframe
            src={`${certificate.link}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
            title={`${certificate.title} full certificate preview`}
            className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
            style={previewStyle}
          />
        ) : (
          <CertificatePlaceholder certificate={certificate} />
        )
      ) : (
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate`}
          onLoad={onImageLoad}
          onError={() => setImageUnavailable(true)}
          draggable="false"
          className="pointer-events-none h-full w-full object-contain"
          style={previewStyle}
        />
      )}

      <div
        data-zoom-controls
        onPointerDown={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/85 px-1.5 py-1 text-slate-700 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/85 dark:text-slate-100"
      >
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoom <= 1}
          onClick={() => onZoomChange(zoom - 0.25)}
          className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-white/10"
        >
          <Minus size={14} />
        </button>
        <span className="min-w-11 text-center text-xs font-semibold tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoom >= 3.5}
          onClick={() => onZoomChange(zoom + 0.25)}
          className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-white/10"
        >
          <Plus size={14} />
        </button>
        {zoom > 1 && (
          <button
            type="button"
            onClick={() => onZoomChange(1)}
            className="rounded-full px-2 py-1 text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-400/10"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

const CertificatePlaceholder = ({ certificate }) => (
  <div className="flex min-h-56 w-full flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-slate-100 p-8 text-center dark:from-slate-800 dark:via-slate-900 dark:to-cyan-950">
    <span className="mb-3 grid h-12 w-12 place-items-center rounded-xl border border-cyan-200 bg-white/80 text-cyan-600 shadow-sm dark:border-cyan-400/20 dark:bg-white/5 dark:text-cyan-300">
      <Award size={24} />
    </span>
    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
      Certificate preview
    </span>
    <p className="mt-2 text-base font-semibold leading-snug text-slate-800 dark:text-slate-100">
      {certificate.title}
    </p>
    <span className="mt-1 text-sm text-slate-500 dark:text-slate-400">
      {certificate.organization}
    </span>
  </div>
);

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [previewImageAvailable, setPreviewImageAvailable] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  const updateZoom = useCallback((nextZoom) => {
    const boundedZoom = Math.min(3.5, Math.max(1, Math.round(nextZoom * 100) / 100));
    setZoom(boundedZoom);

    if (boundedZoom === 1) {
      setPosition({ x: 0, y: 0 });
      setIsDragging(false);
    }
  }, []);

  const openCertificate = useCallback((certificate) => {
    resetZoom();
    setPreviewImageAvailable(false);
    setSelectedCertificate(certificate);
  }, [resetZoom]);

  const closeCertificate = useCallback(() => {
    resetZoom();
    setPreviewImageAvailable(false);
    setSelectedCertificate(null);
  }, [resetZoom]);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeCertificate();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeCertificate, selectedCertificate]);

  const downloadHref = selectedCertificate
    ? selectedCertificate.link ||
      (previewImageAvailable ? selectedCertificate.image : null)
    : null;
  const downloadFilename = selectedCertificate
    ? `${selectedCertificate.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}.${selectedCertificate.link ? 'pdf' : 'jpg'}`
    : '';

  return (
    <section
      id="certificates"
      className="page-shell relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950"
    >
      <PortfolioBackground variant="certificates" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200">
            <Award size={14} />
            Certifications
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-950 dark:text-white md:text-5xl">
            Certifications & Achievements
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
            Professional certifications, training programs, competitions, and
            achievements that demonstrate my commitment to continuous learning,
            technical excellence, and leadership development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => {
            return (
              <motion.article
                key={certificate.title}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`Preview ${certificate.title}`}
                onClick={() => openCertificate(certificate)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openCertificate(certificate);
                  }
                }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-white/10 dark:shadow-black/20"
              >
                <div className="p-3.5 pb-0">
                  <CertificatePreview certificate={certificate} />
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-800 transition-colors group-hover:text-cyan-700 dark:text-slate-100 dark:group-hover:text-cyan-300">
                    {certificate.title} - {certificate.organization}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-cyan-400 group-hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:group-hover:text-cyan-300"
                  >
                    <Expand size={17} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/10 dark:shadow-black/20"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summaryItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                  <Sparkles size={16} />
                </span>

                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedCertificate && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCertificate}
              role="presentation"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-dialog-title"
                aria-describedby="certificate-dialog-description"
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(event) => event.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-black/30 sm:p-6 dark:border-white/10 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={closeCertificate}
                  aria-label="Close certificate preview"
                  autoFocus
                  className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-600 shadow-sm transition-colors hover:border-cyan-400 hover:text-cyan-700 dark:border-white/10 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  <X size={19} />
                </button>

                <CertificateModalPreview
                  key={selectedCertificate.title}
                  certificate={selectedCertificate}
                  zoom={zoom}
                  position={position}
                  isDragging={isDragging}
                  onZoomChange={updateZoom}
                  onPositionChange={setPosition}
                  onDraggingChange={setIsDragging}
                  onImageLoad={() => setPreviewImageAvailable(true)}
                />

                <div className="mt-5 pr-2">
                  <h3
                    id="certificate-dialog-title"
                    className="text-xl font-bold leading-snug text-slate-950 dark:text-white sm:text-2xl"
                  >
                    {selectedCertificate.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    {selectedCertificate.organization} · {selectedCertificate.year}
                  </p>
                  <p
                    id="certificate-dialog-description"
                    className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
                  >
                    {selectedCertificate.description}
                  </p>
                </div>

                <div className="mt-6 flex justify-end border-t border-slate-200 pt-4 dark:border-white/10">
                  {downloadHref ? (
                    <a
                      href={downloadHref}
                      download={downloadFilename}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-cyan-600/20 transition-colors hover:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                    >
                      <Download size={17} />
                      Download Certificate
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Certificate file is not available yet"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white opacity-50"
                    >
                      <Download size={17} />
                      Download Certificate
                    </button>
                  )}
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

export default Certificates;
