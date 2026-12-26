import React from 'react';
import { SITE_ASSETS, COMPANY_INFO } from '../data/siteData';

export default function Logo({ variant = 'dark' }) {
  const src = variant === 'light' ? SITE_ASSETS.logoLight : SITE_ASSETS.logoDark;
  return (
    <img
      src={src}
      alt={COMPANY_INFO.name}
      className={variant === 'light' ? 'h-14 w-auto object-contain' : 'h-14 sm:h-16 w-auto object-contain'}
    />
  );
}
