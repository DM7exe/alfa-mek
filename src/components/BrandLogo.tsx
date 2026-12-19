import React from 'react';
import { SITE } from '../data/site';

type BrandLogoProps = {
  /** Tailwind height classes, e.g. "h-12". The width follows the image ratio. */
  className?: string;
  /**
   * 'auto' swaps the logo with the theme (red/black on light, silver on dark).
   * 'dark' always shows the silver logo, for dark surfaces that stay dark in both themes.
   */
  surface?: 'auto' | 'dark';
};

/** Complete ALFA MEK logo (emblem + wordmark), with a cross-fade on theme change. */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-12', surface = 'auto' }) => (
  <span
    role="img"
    aria-label={SITE.name}
    className={`brand-swap relative inline-flex ${surface === 'dark' ? 'brand-on-dark' : ''} ${className}`}
  >
    <img
      src="/alfa-mek-logo-light.webp"
      alt=""
      aria-hidden="true"
      width={1536}
      height={1024}
      draggable={false}
      className="brand-light h-full w-auto object-contain select-none"
    />
    <img
      src="/alfa-mek-logo.webp"
      alt=""
      aria-hidden="true"
      width={440}
      height={352}
      draggable={false}
      className="brand-dark h-full w-auto object-contain select-none"
    />
  </span>
);
