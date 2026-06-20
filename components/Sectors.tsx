'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Reveal, { staggerContainer, fadeUpItem } from './ui/Reveal';
import { SECTORS } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function Sectors() {
  const { t } = useLanguage();

  return (
    <section id="secteurs" className="section-padding bg-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.sectors.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.sectors.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-darkgray/75">
              {t.sectors.subtitle}
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {SECTORS.map((sector) => (
            <motion.div
              key={sector.key}
              variants={fadeUpItem}
              className="group relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-navy-50 bg-light px-6 py-10 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-navy hover:shadow-premium"
            >
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-ocean shadow-sm ring-1 ring-navy/5 transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:ring-0">
                <sector.icon className="h-8 w-8" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-base font-bold text-navy transition-colors duration-300 group-hover:text-white">
                {t.sectors.names[sector.key]}
              </h3>
            </motion.div>
          ))}

          {/* CTA tile */}
          <motion.div
            variants={fadeUpItem}
            className="relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-ocean to-navy px-6 py-10 text-center text-white shadow-premium"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20">
              <Plus className="h-8 w-8" strokeWidth={1.75} />
            </span>
            <h3 className="font-display text-base font-bold">{t.sectors.ctaTitle}</h3>
            <p className="text-xs text-white/80">{t.sectors.ctaSubtitle}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
