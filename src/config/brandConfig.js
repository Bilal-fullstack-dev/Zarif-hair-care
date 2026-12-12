/**
 * ZARIF Brand Identity Configuration
 * ----------------------------------
 * Edit this single file to update the brand name, domain, Arabic logo,
 * contact details, social links, and localization settings across the entire site.
 */

import arabicMark from '../assets/logo/zarif-arabic-mark.png';

export const BRAND_CONFIG = {
  brandName: 'ZARIF',
  arabicBrandLabel: 'ضعرِف',
  arabicLogoImage: arabicMark,
  tagline: 'Thoughtful Botanical Hair Care',
  officialDomain: 'https://zarifhairoil.com',
  email: 'care@zarifhairoil.com',
  phone: '+92 300 000 0000', // Replace with official customer support phone when ready
  location: 'Lahore, Pakistan · Expanding to Dubai, UAE',
  socialLinks: [
    // Update with official brand handles when active (WhatsApp intentionally omitted)
    { label: 'Instagram', handle: '@zarifhairoil', url: 'https://instagram.com' },
    { label: 'Facebook', handle: 'ZARIF Hair Care', url: 'https://facebook.com' },
    { label: 'TikTok', handle: '@zarifhairoil', url: 'https://tiktok.com' },
  ],
  palette: {
    mochaBrown: '#65483B',
    champagneGold: '#D8B989',
    burntAmber: '#A6532D',
    warmCream: '#F5EBDD',
    deepBrown: '#30221D',
  },
  // International language & RTL readiness (default English LTR; structured for future Arabic RTL)
  localization: {
    defaultLanguage: 'en',
    supportedLanguages: [
      { code: 'en', label: 'English', dir: 'ltr', active: true },
      { code: 'ar', label: 'العربية (Coming Soon)', dir: 'rtl', active: false },
    ],
  },
};
