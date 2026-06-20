'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { COMPANY } from '@/lib/data';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function FloatingCta() {
  const [show, setShow] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsapp = `https://wa.me/${COMPANY.phones[0].replace(/[\s+]/g, '')}`;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter via WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-accent px-5 py-4 text-white shadow-glow transition-colors hover:bg-accent-600"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40" />
          <MessageCircle className="h-6 w-6" />
          <span className="hidden text-sm font-semibold sm:block">
            {t.floating.quote}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
