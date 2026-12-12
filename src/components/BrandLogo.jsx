import React from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';

export default function BrandLogo({ showSubtext = true, compact = false }) {
  return (
    <span className="brand-lockup" aria-label={`${BRAND_CONFIG.brandName} Home`}>
      <img
        src={BRAND_CONFIG.arabicLogoImage}
        alt={`${BRAND_CONFIG.brandName} Arabic Calligraphic Emblem`}
        className="brand-arabic-img"
        style={compact ? { height: '30px' } : undefined}
      />
      <span className="brand-wordmark-group">
        <span
          className="brand-wordmark"
          style={compact ? { fontSize: '1.3rem' } : undefined}
        >
          {BRAND_CONFIG.brandName}
        </span>
        {showSubtext && (
          <span className="brand-subtext">Herbal Hair Care</span>
        )}
      </span>
    </span>
  );
}
