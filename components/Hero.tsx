'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Ship, ShieldCheck, Clock, Globe2 } from 'lucide-react';
import { COMPANY } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function Hero() {
  const { t } = useLanguage();

  const trustPoints = [
    { icon: Globe2, label: t.hero.trust.international },
    { icon: Clock, label: t.hero.trust.reactivity },
    { icon: ShieldCheck, label: t.hero.trust.security },
  ];

  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/port-abidjan.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
        <div className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] opacity-40" />
      </div>

      {/* Floating accents */}
      <div className="pointer-events-none absolute right-[-6rem] top-24 h-72 w-72 rounded-full bg-ocean/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-[-4rem] h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative z-10 grid items-center gap-12 pt-28 pb-20 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm"
          >
            <Ship className="h-4 w-4 text-accent" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl text-balance"
          >
            BERIVEL GROUP{' '}
            <span className="bg-gradient-to-r from-accent to-accent-300 bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>{' '}
            SARL
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 text-balance"
          >
            {t.hero.tagline} {t.hero.taglineExtra}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Link href="#contact" className="btn-primary group">
              {t.hero.ctaQuote}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#contact" className="btn-secondary">
              {t.hero.ctaContact}
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4"
          >
            {trustPoints.map((point) => (
              <li
                key={point.label}
                className="flex items-center gap-2.5 text-sm font-medium text-white/80"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <point.icon className="h-4 w-4 text-accent" />
                </span>
                {point.label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Floating stat card */}
        <div className="hidden lg:col-span-5 lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative ml-auto max-w-sm"
          >
            <div className="animate-float rounded-3xl border border-white/15 bg-white/10 p-7 shadow-premium backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                {t.hero.cardTitle}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-6">
                {t.hero.cardStats.map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-3xl font-bold text-white">{s.v}</p>
                    <p className="mt-1 text-xs text-white/70">{s.l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 h-px bg-white/15" />
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                {t.hero.cardNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
