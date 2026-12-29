import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ExternalLink, Layers, Download, Lock, Crown, Sparkles, Clapperboard } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  techStack: string[];
  downloadPath: string;
  github: string;
  githubBE?: string;
  demo: string;
  businessGoal?: string;
  challenges?: string;
  subject?: string;
  cover?: string;
  period?: string;
  links?: { label: string; url: string }[];
  demoNote?: string;
  gallery?: { type: string; image?: string; title: string; description: string }[];
}

interface ProjectCardProps {
  project: Project;
  onOpenDetails: () => void;
}

const getShortLinkLabel = (label: string) => {
  const upper = label.toUpperCase();
  if (upper.includes('LIVE WEB')) return 'WEB';
  if (upper.includes('STUDIO')) return 'STUDIO';
  if (upper.includes('API')) return 'API';
  return label;
};

export default function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const isStockAi = project.id === 'stock-ai';
  const isParking = project.id === 'parking-building-management';
  const isMumCare = project.id === 'mumcare-platform';
  const isCapstone = project.id === 'ai-cinema';
  const isMt5 = project.id === 'mt5-trading-system';
  const isHylo = project.id === 'hylo-tech';
  const isVenture = isMt5 || isHylo;

  const hasGallery = (project.gallery?.length ?? 0) > 0;
  const maxVisibleTags = 4;
  const hasDownload = Boolean(project.downloadPath);
  const hasGithub = Boolean(project.github && project.github !== 'private');
  const externalLinks = project.links ?? [];
  const linkCount =
    (hasDownload ? 1 : 0) +
    (hasGithub ? 1 : 0) +
    (project.githubBE ? 1 : 0) +
    externalLinks.length;

  const coverBadge = isStockAi
    ? { icon: <Crown size={10} className="fill-primary" />, text: 'PREMIER' }
    : isCapstone
    ? { icon: <Sparkles size={10} className="fill-primary text-primary" />, text: 'CAPSTONE' }
    : isHylo
    ? { icon: <Sparkles size={10} className="fill-primary text-primary" />, text: 'HYLO TECH' }
    : isMt5
    ? { icon: <Sparkles size={10} className="fill-primary text-primary" />, text: 'MQL5 MARKET' }
    : isParking
    ? { icon: <Sparkles size={10} className="fill-primary text-primary" />, text: 'SYSTEM' }
    : isMumCare
    ? { icon: <Sparkles size={10} className="fill-primary text-primary" />, text: 'PLATFORM' }
    : null;

  const imagePositionClass = isMt5
    ? 'object-cover object-left-top'
    : isHylo
    ? 'object-cover object-top'
    : 'object-cover';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative h-full bg-[#131315]/85 backdrop-blur-md rounded-sm overflow-hidden flex flex-col transition-all duration-500 border text-left hover:-translate-y-1 ${
        isStockAi || isCapstone
          ? 'border-primary/20 hover:border-primary/45'
          : 'border-white/[0.06] hover:border-primary/30'
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Subtle hover radial highlight */}
      <motion.div
        className="absolute -inset-px pointer-events-none rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              360px circle at ${mouseX}px ${mouseY}px,
              rgba(197, 168, 128, 0.05),
              transparent 80%
            )
          `,
        }}
      />

      {/* Uniform Top Media Frame (16:10) */}
      <button
        type="button"
        onClick={onOpenDetails}
        className="relative z-10 w-full aspect-[16/10] overflow-hidden border-b border-white/[0.06] bg-[#0B0B0C] cursor-pointer focus:outline-none text-left block shrink-0"
      >
        {project.cover ? (
          <img
            src={project.cover}
            alt={project.title}
            className={`w-full h-full ${imagePositionClass} grayscale-[35%] opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-5 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.12),rgba(11,11,12,0.95)_70%)]">
            <div className="w-11 h-11 rounded-sm bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
              <Clapperboard size={20} />
            </div>
            <div className="text-center">
              <div className="text-sm font-bold font-sora tracking-wide text-white">
                AI CINEMA
              </div>
              <div className="text-[9px] font-mono tracking-[0.2em] text-primary/80 uppercase mt-1">
                FE · STUDIO · API
              </div>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#131315]/90 via-transparent to-transparent pointer-events-none" />

        {coverBadge && (
          <div className="absolute top-3 right-3 z-20 bg-[#0B0B0C]/90 border border-primary/25 rounded-sm px-2 py-0.5 text-primary flex items-center gap-1.5 text-[8px] font-bold font-sora uppercase tracking-wider backdrop-blur-sm">
            {coverBadge.icon}
            <span>{coverBadge.text}</span>
          </div>
        )}

        {isStockAi && (
          <div className="absolute top-3 left-3 z-20 bg-[#0B0B0C]/90 border border-secondary/35 rounded-sm px-2 py-0.5 text-secondary text-[8px] font-bold font-sora uppercase tracking-wider backdrop-blur-sm">
            PROD ACTIVE
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="relative z-10 flex flex-col flex-1 p-5 md:p-6">
        {/* Meta Row */}
        <div className="flex items-center justify-between gap-2 mb-3 min-h-[20px]">
          <span className="text-[9px] px-2 py-0.5 rounded-sm font-bold font-mono border bg-primary/5 border-primary/20 text-primary tracking-wider uppercase truncate max-w-[65%]">
            {isCapstone ? 'Capstone' : project.role.replace('Lead ', '')}
          </span>
          {(project.period || project.subject) && (
            <span className="text-[8px] font-mono tracking-wider text-gray-400 uppercase whitespace-nowrap shrink-0">
              {project.period ?? project.subject}
            </span>
          )}
        </div>

        {/* Title (aligned baseline across cards) */}
        <h3 className="text-base md:text-[17px] font-bold font-sora text-white group-hover:text-primary transition-colors leading-snug line-clamp-2 min-h-[2.75rem]">
          {project.title}
        </h3>

        {/* Concise Description */}
        <p className="text-[11px] text-[#A0A0A5] font-sans leading-relaxed line-clamp-3 mt-2.5">
          {project.subtitle}
        </p>

        {/* Bottom-Aligned Tech Stack + Actions */}
        <div className="mt-auto pt-4 flex flex-col gap-3">
          {/* Tech Stack (uniform single row feel) */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05] min-h-[34px] items-center">
            {project.techStack.slice(0, maxVisibleTags).map((tech) => (
              <span
                key={tech}
                className="text-[9px] bg-[#0B0B0C] border border-white/[0.06] rounded-sm px-2 py-0.5 text-gray-300 font-mono whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > maxVisibleTags && (
              <span className="text-[9px] bg-[#0B0B0C] border border-white/[0.06] rounded-sm px-1.5 py-0.5 text-gray-500 font-mono">
                +{project.techStack.length - maxVisibleTags}
              </span>
            )}
          </div>

          {/* Primary Action */}
          <button
            type="button"
            onClick={onOpenDetails}
            className={`w-full py-2.5 font-sora font-semibold text-[10px] tracking-widest uppercase rounded-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              isStockAi || isCapstone
                ? 'bg-primary border border-primary text-black btn-editorial'
                : 'bg-transparent text-white btn-editorial-outline'
            }`}
          >
            <Layers size={12} />
            {hasGallery && !isVenture && !isCapstone ? 'VIEW INTERACTIVE DEMO' : 'VIEW DETAILS'}
          </button>

          {/* Secondary Links Strip (uniform height slot so primary buttons stay aligned) */}
          <div className="min-h-[32px] flex items-center">
            {linkCount > 0 ? (
              <div
                className={`w-full grid gap-2 ${
                  linkCount >= 3
                    ? 'grid-cols-3'
                    : linkCount === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title={link.label}
                    className="py-1.5 bg-[#0B0B0C] hover:bg-[#1A1A1E] border border-white/[0.06] hover:border-primary/30 text-gray-300 hover:text-primary font-sora font-semibold text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink size={10} />
                    {getShortLinkLabel(link.label)}
                  </a>
                ))}
                {hasDownload && (
                  <a
                    href={project.downloadPath}
                    download={!project.downloadPath.startsWith('http')}
                    target={project.downloadPath.startsWith('http') ? '_blank' : undefined}
                    rel={project.downloadPath.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className="py-1.5 bg-[#0B0B0C] hover:bg-[#1A1A1E] border border-white/[0.06] hover:border-primary/30 text-gray-400 hover:text-white font-sora font-semibold text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <Download size={10} />
                    {isStockAi ? '.EXE' : '.RAR'}
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="py-1.5 bg-[#0B0B0C] hover:bg-[#1A1A1E] border border-white/[0.06] hover:border-primary/30 text-gray-400 hover:text-white font-sora font-semibold text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink size={10} />
                    {project.githubBE ? 'FE' : 'CODE'}
                  </a>
                )}
                {project.githubBE && (
                  <a
                    href={project.githubBE}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="py-1.5 bg-[#0B0B0C] hover:bg-[#1A1A1E] border border-white/[0.06] hover:border-primary/30 text-gray-400 hover:text-white font-sora font-semibold text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink size={10} />
                    BE
                  </a>
                )}
              </div>
            ) : (
              <div className="w-full py-1.5 border border-dashed border-white/[0.05] rounded-sm text-center text-[9px] font-mono tracking-wider text-gray-500 uppercase">
                Case Study · Click Details
              </div>
            )}
          </div>

          {/* Uniform footnote slot for exact row alignment */}
          <div className="min-h-[14px] flex items-center justify-center">
            {(project.github === 'private' || project.demoNote) && (
              <p className="text-[9px] text-gray-500 font-sans italic text-center flex items-center justify-center gap-1 truncate">
                <Lock size={9} className={project.github === 'private' ? 'text-[#E07A5F] shrink-0' : 'text-primary shrink-0'} />
                <span className="truncate">
                  {project.github === 'private'
                    ? 'Private repo · Contact for access'
                    : 'Demo accounts available on request'}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
