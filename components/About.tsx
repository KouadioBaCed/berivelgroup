'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Reveal from './ui/Reveal';
import Counter from './ui/Counter';
import { STATS } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="a-propos" className="section-padding bg-white">
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        {/* Visual */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-3xl shadow-premium">
            <Image
              src="/images/operations-navire-roro.jpg"
              alt="Opérations BERIVEL GROUP sur navire roulier au Port d’Abidjan"
              width={1200}
              height={1400}
              className="h-[30rem] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          </div>

          {/* Floating experience badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute -bottom-6 -right-2 rounded-2xl bg-accent px-7 py-5 text-white shadow-glow sm:right-6"
          >
            <p className="font-display text-4xl font-bold leading-none">12+</p>
            <p className="mt-1 text-sm font-medium text-white/90">
              {t.about.badge}
            </p>
          </motion.div>

          <div className="absolute -left-3 -top-3 hidden h-24 w-24 rounded-2xl border-2 border-ocean/30 sm:block" />
        </Reveal>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow">{t.about.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-darkgray/80">
              {t.about.paragraph}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-navy">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-ocean" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-navy-50 bg-light p-6 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.key} className="text-center sm:text-left">
                  <p className="font-display text-3xl font-bold text-navy lg:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs leading-snug text-darkgray/70">
                    {t.stats[stat.key]}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
