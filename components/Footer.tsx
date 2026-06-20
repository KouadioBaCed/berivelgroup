'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Facebook,
  Twitter,
  ArrowUp,
} from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter / X' },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-navy-700 text-white/80">
      <div className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] opacity-[0.07]" />

      <div className="container relative">
        {/* Top */}
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-lg bg-white p-1">
                <Image
                  src="/logo/download.png"
                  alt={`Logo ${COMPANY.shortName}`}
                  fill
                  className="object-contain p-0.5"
                  sizes="48px"
                />
              </span>
              <div className="font-display font-bold leading-tight text-white">
                BERIVEL GROUP
                <span className="block text-[0.65rem] font-semibold tracking-[0.25em] text-accent">
                  CÔTE D’IVOIRE SARL
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {t.footer.brandText}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/80 transition-all duration-300 hover:bg-accent hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-accent"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href="#services"
                    className="text-white/65 transition-colors hover:text-accent"
                  >
                    {t.services.items[s.slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 text-accent" />
                <span className="text-white/65">{COMPANY.address}</span>
              </li>
              {COMPANY.phones.map((phone) => (
                <li key={phone} className="flex gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="text-white/65 transition-colors hover:text-accent"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-accent" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-white/65 transition-colors hover:text-accent"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm sm:flex-row">
          <p className="text-white/55">
            © 2026 {COMPANY.name}. {t.footer.rights}
          </p>
          <a
            href="#accueil"
            className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-accent"
          >
            {t.footer.backToTop}
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
