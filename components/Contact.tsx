'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, Clock } from 'lucide-react';
import Reveal from './ui/Reveal';
import { COMPANY, SERVICES } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();
  const f = t.contact.form;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const company = String(data.get('company') ?? '');
    const phone = String(data.get('phone') ?? '');
    const email = String(data.get('email') ?? '');
    const service = String(data.get('service') ?? '');
    const message = String(data.get('message') ?? '');

    const m = f.mailLabels;
    const body = encodeURIComponent(
      `${m.name}: ${name}\n${m.company}: ${company}\n${m.phone}: ${phone}\n${m.email}: ${email}\n${m.service}: ${service}\n\n${m.message}:\n${message}`,
    );
    const subject = encodeURIComponent(
      `${f.mailSubject} — ${service || COMPANY.shortName} (${name})`,
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.contact.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-display mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] text-balance">
              {t.contact.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base text-darkgray/75">
              {t.contact.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Info + map */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-navy text-white shadow-premium">
              <div className="space-y-6 p-8">
                <h3 className="font-display text-xl font-bold">
                  {t.contact.coordsTitle}
                </h3>

                <ContactItem icon={<MapPin className="h-5 w-5" />} label={t.contact.labels.address}>
                  {COMPANY.address}
                </ContactItem>

                <ContactItem icon={<Phone className="h-5 w-5" />} label={t.contact.labels.phone}>
                  <div className="flex flex-col gap-1">
                    {COMPANY.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="transition-colors hover:text-accent"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </ContactItem>

                <ContactItem icon={<Mail className="h-5 w-5" />} label={t.contact.labels.email}>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {COMPANY.email}
                  </a>
                </ContactItem>

                <ContactItem icon={<Clock className="h-5 w-5" />} label={t.contact.labels.availability}>
                  {t.contact.availabilityValue}
                </ContactItem>
              </div>

              <div className="mt-auto h-64 w-full">
                <iframe
                  title={t.contact.mapTitle}
                  src="https://www.google.com/maps?q=Songon%20Abidjan%20C%C3%B4te%20d'Ivoire&output=embed"
                  className="h-full w-full border-0 grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl border border-navy-50 bg-light p-8 shadow-card">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="h-16 w-16 text-ocean" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                    {t.contact.success.title}
                  </h3>
                  <p className="mt-3 max-w-md text-darkgray/75">
                    {t.contact.success.text}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 btn-outline"
                  >
                    {t.contact.success.again}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field label={f.name} name="name" required placeholder={f.namePlaceholder} />
                  <Field label={f.company} name="company" placeholder={f.companyPlaceholder} />
                  <Field
                    label={f.phone}
                    name="phone"
                    type="tel"
                    required
                    placeholder={f.phonePlaceholder}
                  />
                  <Field
                    label={f.email}
                    name="email"
                    type="email"
                    required
                    placeholder={f.emailPlaceholder}
                  />

                  <div className="sm:col-span-2">
                    <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-navy">
                      {f.service}
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-ocean focus:ring-2 focus:ring-ocean/20"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        {f.servicePlaceholder}
                      </option>
                      {SERVICES.map((s) => {
                        const title = t.services.items[s.slug].title;
                        return (
                          <option key={s.slug} value={title}>
                            {title}
                          </option>
                        );
                      })}
                      <option value={f.serviceOther}>{f.serviceOther}</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
                      {f.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder={f.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-ocean focus:ring-2 focus:ring-ocean/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      {f.submit}
                      <Send className="h-4 w-4" />
                    </button>
                    <p className="mt-3 text-xs text-darkgray/60">
                      {f.consent}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
          {label}
        </p>
        <div className="mt-1 text-sm text-white/90">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-ocean focus:ring-2 focus:ring-ocean/20"
      />
    </div>
  );
}
