'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Zap,
  Globe2,
  Radar,
  Settings2,
  CalendarCheck,
  Users,
} from 'lucide-react';
import Reveal, { staggerContainer, fadeUpItem } from './ui/Reveal';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

const ICONS = [Award, Zap, Globe2, Radar, Settings2, CalendarCheck, Users];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="section-padding relative overflow-hidden bg-navy">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: "url('/images/manutention-bord-terre-sacherie.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] opacity-20" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-ocean/20 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.why.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.why.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-white/70">
              {t.why.subtitle}
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.why.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={item.title}
                variants={fadeUpItem}
                className="group flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
