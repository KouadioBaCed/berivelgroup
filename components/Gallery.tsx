'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal, { staggerContainer, fadeUpItem } from './ui/Reveal';
import { GALLERY } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function Gallery() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;

  const close = useCallback(() => setActive(null), []);
  const go = useCallback(
    (dir: number) =>
      setActive((cur) =>
        cur === null ? cur : (cur + dir + GALLERY.length) % GALLERY.length,
      ),
    [],
  );

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close, go]);

  const activeImg = active !== null ? GALLERY[active] : null;
  const activeMeta = activeImg ? t.gallery.items[activeImg.key] : null;

  return (
    <section id="galerie" className="section-padding bg-light">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.gallery.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.gallery.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-darkgray/75">
              {t.gallery.subtitle}
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid auto-rows-[14rem] grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {GALLERY.map((img, i) => {
            const meta = t.gallery.items[img.key];
            const featured = i === 0;
            return (
              <motion.figure
                key={img.key}
                variants={fadeUpItem}
                className={`group relative overflow-hidden rounded-2xl shadow-card ${
                  featured ? 'col-span-2 row-span-2 lg:col-span-1 lg:row-span-2' : ''
                } ${i === 3 ? 'lg:row-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${t.gallery.view} — ${meta.label}`}
                  className="absolute inset-0 z-10 cursor-zoom-in rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/60"
                >
                  <span className="sr-only">{t.gallery.view}</span>
                </button>

                <Image
                  src={img.src}
                  alt={meta.alt}
                  fill
                  priority={featured}
                  sizes={
                    featured
                      ? '(max-width: 768px) 100vw, 33vw'
                      : '(max-width: 768px) 50vw, 33vw'
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Permanent legibility gradient — captions are always shown */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                {/* "Enlarge" hint — appears on hover/focus */}
                <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                  {t.gallery.view}
                </span>

                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white shadow-sm">
                    {meta.label}
                  </span>
                  <p
                    className={`mt-2.5 font-display font-semibold leading-snug text-white text-balance ${
                      featured ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                    }`}
                  >
                    {meta.caption}
                  </p>
                  {/* Accent underline grows on hover */}
                  <span className="mt-3 block h-0.5 w-10 origin-left scale-x-100 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-[2.2]" />
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isOpen && activeImg && activeMeta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={activeMeta.label}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy/95 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label={t.gallery.close}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label={t.gallery.prev}
              className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label={t.gallery.next}
              className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image + caption (click inside doesn't close) */}
            <motion.figure
              key={activeImg.key}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
            >
              <div className="relative h-[70vh] w-full">
                <Image
                  src={activeImg.src}
                  alt={activeMeta.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-5 max-w-2xl text-center">
                <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white">
                  {activeMeta.label}
                </span>
                <p className="mt-3 text-base font-medium text-white/90 text-balance">
                  {activeMeta.caption}
                </p>
                <p className="mt-2 text-xs text-white/50">
                  {active + 1} / {GALLERY.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
