'use client';

import { useTranslations } from 'next-intl';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  const t = useTranslations('site');

  return (
    <a
      href="https://wa.me/212633760405"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsappLabel')}
      className="fixed bottom-5 end-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">{t('whatsappFloat')}</span>
    </a>
  );
}
