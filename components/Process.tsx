'use client';

import { motion } from 'framer-motion';
import { Search, ClipboardList, Cog, PackageCheck } from 'lucide-react';
import Reveal, { staggerContainer, fadeUpItem } from './ui/Reveal';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

const ICONS = [Search, ClipboardList, Cog, PackageCheck];

export default function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="processus"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-white to-light"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.process.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.process.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-darkgray/75">
              {t.process.subtitle}
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-ocean/30 to-transparent lg:block" />

          {t.process.steps.map((step, i) => {
            const Icon = ICONS[i];
            const stepNumber = String(i + 1).padStart(2, '0');
            return (
              <motion.div
                key={step.title}
                variants={fadeUpItem}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-accent">
                    <Icon className="h-8 w-8" />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent font-display text-xs font-bold text-white ring-4 ring-light">
                    {stepNumber}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-darkgray/75">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
