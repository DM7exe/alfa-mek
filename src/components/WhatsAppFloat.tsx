import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE, waLink } from '../data/site';
import { useApp } from '../context/AppContext';

const WHATSAPP_PATH =
  'M16.04 3.2c-7.06 0-12.8 5.73-12.8 12.79 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.6-1.73a12.77 12.77 0 0 0 6.24 1.6h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05a12.71 12.71 0 0 0-9.06-3.62Zm0 23.28h-.01c-1.96 0-3.88-.53-5.56-1.52l-.4-.24-4.13 1.08 1.1-4.02-.26-.42a10.6 10.6 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.5 1.11 7.5 3.12a10.55 10.55 0 0 1 3.11 7.52c0 5.86-4.77 10.63-10.63 10.63Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z';

const GAP = 8;

const overlaps = (a: DOMRect, b: DOMRect): boolean =>
  a.left < b.right + GAP && a.right > b.left - GAP && a.top < b.bottom + GAP && a.bottom > b.top - GAP;

/**
 * Round WhatsApp button in the corner of every page.
 * It fades out while it would cover a button that adds to the cart.
 */
export const WhatsAppFloat: React.FC = () => {
  const { lang } = useApp();
  const { pathname } = useLocation();
  const ref = useRef<HTMLAnchorElement>(null);
  const [blocked, setBlocked] = useState(false);
  // The checkout page keeps the corner free for its own buttons.
  const hidden = pathname === '/panier';

  useEffect(() => {
    const button = ref.current;
    if (hidden || !button) return;

    const check = () => {
      const rect = button.getBoundingClientRect();
      const actions = Array.from(document.querySelectorAll('[data-order-action]'));
      setBlocked(actions.some((node) => overlaps(rect, node.getBoundingClientRect())));
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <a
      ref={ref}
      href={waLink(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${SITE.phoneDisplay}`}
      aria-hidden={blocked}
      tabIndex={blocked ? -1 : 0}
      className={`no-print fixed bottom-5 end-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/25 hover:bg-[#1eb257] transition-opacity duration-300 ${
        blocked ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d={WHATSAPP_PATH} />
      </svg>
    </a>
  );
};
