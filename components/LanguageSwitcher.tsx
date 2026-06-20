'use client';

import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { LANGS, type Lang } from '@/lib/i18n/translations';

type LanguageSwitcherProps = {
  /** `scrolled` = light navbar over white; otherwise transparent over the hero. */
  scrolled?: boolean;
  className?: string;
};

export default function LanguageSwitcher({
  scrolled = true,
  className = '',
}: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={`inline-flex items-center rounded-full p-0.5 ring-1 ${
        scrolled
          ? 'bg-navy-50 ring-navy/10'
          : 'bg-white/10 ring-white/20 backdrop-blur-sm'
      } ${className}`}
    >
      {LANGS.map((code: Lang) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide transition-all duration-200 ${
              active
                ? 'bg-accent text-white shadow-sm'
                : scrolled
                  ? 'text-navy/60 hover:text-navy'
                  : 'text-white/70 hover:text-white'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
