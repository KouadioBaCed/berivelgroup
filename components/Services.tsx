'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal, { staggerContainer, fadeUpItem } from './ui/Reveal';
import { SERVICES } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-light">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-ocean/5 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.services.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.services.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-darkgray/75">
              {t.services.subtitle}
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const copy = t.services.items[service.slug];
            return (
              <motion.article
                key={service.slug}
                variants={fadeUpItem}
                className="group relative overflow-hidden rounded-2xl border border-navy-50 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-ocean/30 hover:shadow-premium"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-ocean to-accent transition-transform duration-300 group-hover:scale-x-100" />

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white transition-colors duration-300 group-hover:bg-accent">
                  <service.icon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-navy">
                  {copy.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-darkgray/75">
                  {copy.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean opacity-0 transition-all duration-300 group-hover:opacity-100"
                  aria-label={`${t.services.learnMore} — ${copy.title}`}
                >
                  {t.services.learnMore}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <Link href="#contact" className="btn-primary">
            {t.services.cta}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
