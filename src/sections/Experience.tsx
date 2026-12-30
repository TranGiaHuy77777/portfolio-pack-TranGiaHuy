import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ExternalLink, X } from 'lucide-react';
import profileData from '../profile.json';

interface ExperienceImage {
  src: string;
  caption: string;
}

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  duration?: string;
  highlights: string[];
  tags?: string[];
  link?: {
    label: string;
    url: string;
  };
  images?: ExperienceImage[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = profileData.experience;
  const [selectedImage, setSelectedImage] = useState<ExperienceImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[#C5A880]/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-width-1440 mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-16 text-left">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            CAREER PIPELINE
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            Professional <span className="font-serif italic font-normal text-primary">Evolution</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        {/* Experience Timeline Asymmetrical Grid */}
        <div className="flex flex-col gap-12 max-w-4xl mx-auto text-left relative mt-16">
          {/* Thin timeline divider line */}
          <div className="absolute left-[15px] md:left-[160px] top-2 bottom-2 w-[1px] bg-primary/20" />

          {experiences.map((exp, idx) => {
            const hasRange = exp.period.includes(' - ');
            const [startPeriod, endPeriod] = hasRange
              ? exp.period.split(' - ')
              : [exp.period, ''];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col md:flex-row gap-6 md:gap-12 relative z-10"
              >
                {/* Left Side: Period indicator */}
                <div className="w-[120px] shrink-0 pl-10 md:pl-0 md:text-right pt-1 md:pt-2">
                  <span className="text-xl md:text-2xl font-serif italic text-primary block leading-none font-light">
                    {startPeriod}
                  </span>
                  {hasRange ? (
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 block mt-1 uppercase">
                      TO {endPeriod || 'PRESENT'}
                    </span>
                  ) : null}
                  {exp.duration && (
                    <span className="text-[9px] font-mono tracking-widest text-primary/70 block mt-1 uppercase">
                      {exp.duration}
                    </span>
                  )}
                </div>

                {/* Timeline Node dot */}
                <div className="absolute left-[11px] md:left-[156px] top-[7px] md:top-[11px] w-2.5 h-2.5 rounded-full bg-primary border-[3px] border-background shrink-0 z-20" />

                {/* Right Side: Details Card */}
                <div className="flex-1 bg-[#131315]/80 border border-white/[0.04] p-6 md:p-8 rounded-sm hover:border-primary/20 hover:-translate-y-1 transition-all duration-500 ml-8 md:ml-0">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 pb-4 border-b border-white/[0.04]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 shrink-0 rounded-sm bg-[#0B0B0C] border border-white/[0.04] flex items-center justify-center text-primary">
                        <Briefcase size={16} />
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg font-bold font-sora text-white">
                          {exp.company}
                        </h3>
                        <p className="text-xs text-primary font-semibold font-sora mt-0.5 tracking-widest uppercase">
                          {exp.role}
                        </p>
                      </div>
                    </div>
                    {exp.link && (
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#0B0B0C] border border-primary/25 text-primary hover:bg-primary/10 text-[10px] font-mono tracking-wider uppercase transition-colors shrink-0 self-start"
                      >
                        <ExternalLink size={11} />
                        {exp.link.label}
                      </a>
                    )}
                  </div>

                  {/* Highlights list */}
                  <ul className="flex flex-col gap-3 text-xs text-[#A0A0A5] font-sans leading-relaxed pt-5">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex gap-2.5 items-start">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Proof Gallery Images */}
                  {exp.images && exp.images.length > 0 && (
                    <div
                      className={`grid gap-2.5 pt-5 mt-5 border-t border-white/[0.04] ${
                        exp.images.length === 1
                          ? 'grid-cols-1 max-w-md'
                          : exp.images.length === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {exp.images.map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setSelectedImage(img)}
                          className={`group/img relative w-full overflow-hidden rounded-sm border border-white/[0.06] bg-[#0B0B0C] cursor-pointer focus:outline-none focus:border-primary/40 ${
                            exp.images!.length === 1 ? 'aspect-[2/1]' : 'aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.caption}
                            className={`w-full h-full object-cover ${
                              exp.images!.length === 1 ? 'object-left-top' : ''
                            } opacity-90 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500`}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 py-2 text-left">
                            <span className="text-[9px] font-mono tracking-wider text-gray-200 uppercase">
                              {img.caption}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Tags / Badges */}
                  {exp.tags && exp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-white/[0.04]">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] bg-[#0B0B0C] border border-white/[0.04] rounded-sm px-2 py-0.5 text-gray-300 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8">
            <div className="absolute inset-0" onClick={() => setSelectedImage(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-w-4xl w-full bg-[#0B0B0C] border border-white/[0.08] rounded-sm overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-20 p-1.5 bg-black/60 hover:bg-black/80 text-gray-300 hover:text-white rounded-sm border border-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <div className="px-4 py-3 border-t border-white/[0.06] text-left">
                <span className="text-[10px] font-mono tracking-widest text-primary uppercase">
                  {selectedImage.caption}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

