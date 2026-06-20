'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-light pb-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-ocean-gradient px-8 py-14 text-center shadow-premium sm:px-14"
        >
          <div className="absolute inset-0 bg-hero-grid bg-[size:40px_40px] opacity-20" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl text-balance">
              {t.ctaBanner.title}
            </h2>
            <p className="mt-4 text-base text-white/85">
              {t.ctaBanner.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="#contact" className="btn-primary group">
                {t.ctaBanner.quote}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`}
                className="btn-secondary"
              >
                <Phone className="h-4 w-4" />
                {COMPANY.phones[0]}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
