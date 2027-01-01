import { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight, Play, X } from 'lucide-react';
import type { ProjectItem } from '../data/projectsData';
import { preloadProjectsPage } from '../lib/preload';
import { categoryLabel } from '../lib/labels';

interface AwwwardsProjectCardProps {
  project: ProjectItem;
  index: number;
  language: string;
  viewProjectLabel: string;
}

const easeAntigravity: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AwwwardsProjectCard = memo(
  ({ project, index, language, viewProjectLabel }: AwwwardsProjectCardProps) => {
    const [showVideo, setShowVideo] = useState(false);

    useEffect(() => {
      if (!showVideo) return;
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setShowVideo(false);
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }, [showVideo]);

    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.45, ease: easeAntigravity, delay: Math.min(index * 0.04, 0.28) }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0d12] transition-colors duration-300 hover:border-[#c5a059]/35"
      >
        {/* Media */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#08090c]">
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/projects/aegis-alpha-mt5-cover.svg';
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/10 to-transparent" />

          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-wide text-[#edeae4] backdrop-blur-sm">
              {project.year}
            </span>
            {project.isFlagship && (
              <span className="rounded-full bg-[#c5a059] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#17120a]">
                Flagship
              </span>
            )}
          </div>

          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 backdrop-blur-sm">
              <Star className="h-3 w-3 fill-[#e0c48f] text-[#e0c48f]" aria-hidden="true" />
              <span className="font-mono text-[10px] text-[#edeae4]">{project.antigravityScore}</span>
            </span>

            {project.videoUrl && (
              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#edeae4] px-3.5 py-1.5 font-mono text-[10px] font-medium text-[#17120a] transition-colors hover:bg-white"
              >
                <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                {language === 'fr' ? 'Démo' : 'Demo'}
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow mb-2 text-[10px] text-[#8f8d86]">{categoryLabel(project.category, language)}</p>

          <h3 className="mb-2 font-sans text-[17px] font-medium leading-snug tracking-tight text-[#edeae4] transition-colors group-hover:text-[#e0c48f]">
            {project.title}
          </h3>

          <p className="mb-4 line-clamp-2 text-[13px] font-light leading-relaxed text-[#a8a59d]">
            {language === 'fr' ? project.descriptionFr : project.descriptionEn}
          </p>

          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="inline-flex items-center px-1 font-mono text-[10px] text-[#c5a059]">
                +{project.tags.length - 3}
              </span>
            )}
          </div>

          <Link
            to={`/projects/${project.id}`}
            onMouseEnter={preloadProjectsPage}
            className="mt-auto inline-flex items-center justify-between border-t border-white/[0.07] pt-3 text-[12.5px] text-[#c3c0b8] transition-colors hover:text-[#e0c48f]"
            aria-label={`${viewProjectLabel} — ${project.title}`}
          >
            {viewProjectLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Video modal */}
        {showVideo && project.videoUrl && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={() => setShowVideo(false)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
                <span className="font-sans text-[17px] font-medium text-[#edeae4]">{project.title}</span>
                <button
                  type="button"
                  onClick={() => setShowVideo(false)}
                  aria-label="Fermer la vidéo"
                  className="rounded-full p-1.5 text-[#c3c0b8] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-video bg-black">
                <video src={project.videoUrl} controls autoPlay playsInline className="h-full w-full" />
              </div>
            </div>
          </div>
        )}
      </motion.article>
    );
  }
);

AwwwardsProjectCard.displayName = 'AwwwardsProjectCard';
