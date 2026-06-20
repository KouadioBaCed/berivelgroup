'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-[0_4px_30px_-12px_rgba(10,37,64,0.25)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container flex h-16 items-center justify-between md:h-20">
        <Link
          href="#accueil"
          aria-label={`${COMPANY.shortName} - Accueil`}
          className="flex items-center gap-3"
        >
          <span
            className={`relative h-10 w-10 overflow-hidden rounded-lg md:h-12 md:w-12 ${
              scrolled ? 'bg-white' : 'bg-white/95'
            } p-1 shadow-sm ring-1 ring-navy/5`}
          >
            <Image
              src="/logo/download.png"
              alt={`Logo ${COMPANY.shortName}`}
              fill
              className="object-contain p-0.5"
              priority
              sizes="48px"
            />
          </span>
          <span
            className={`hidden font-display text-base font-bold leading-tight tracking-tight sm:block ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
          >
            BERIVEL GROUP
            <span className="block text-[0.65rem] font-semibold tracking-[0.25em] text-accent">
              CÔTE D’IVOIRE
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-navy/80 hover:bg-navy-50 hover:text-navy'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {t.nav[link.key]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`}
            className={`hidden items-center gap-2 text-sm font-semibold transition-colors xl:flex ${
              scrolled ? 'text-navy hover:text-ocean' : 'text-white hover:text-accent'
            }`}
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phones[0]}
          </a>
          <LanguageSwitcher scrolled={scrolled} className="hidden sm:inline-flex" />
          <Link href="#contact" className="hidden btn-primary !px-5 !py-2.5 lg:inline-flex">
            {t.nav.quote}
          </Link>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-10 w-10 place-items-center rounded-lg transition-colors lg:hidden ${
              scrolled ? 'text-navy hover:bg-navy-50' : 'text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-16 z-40 bg-navy/95 backdrop-blur-lg lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
              }}
              className="container flex flex-col gap-1 py-8"
            >
              {NAV_LINKS.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-4 text-lg font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-accent"
                  >
                    {t.nav[link.key]}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                className="mt-4 flex flex-col gap-3"
              >
                <div className="flex justify-center pb-1">
                  <LanguageSwitcher scrolled={false} />
                </div>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  {t.nav.quote}
                </Link>
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-white/80"
                  >
                    <Phone className="h-4 w-4 text-accent" />
                    {phone}
                  </a>
                ))}
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
