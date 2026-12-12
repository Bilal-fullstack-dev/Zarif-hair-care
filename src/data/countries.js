/**
 * International Market, Currency & Shipping Configuration
 * -------------------------------------------------------
 * Uses static sample conversion rates from base PKR for frontend preview.
 * Ready for future multi-region expansion (Pakistan -> Dubai/UAE -> Global).
 */

export const COUNTRIES = [
  {
    code: 'PK',
    name: 'Pakistan',
    defaultCurrency: 'PKR',
    regionLabel: 'Province / Territory',
    regions: [
      'Punjab',
      'Sindh',
      'Khyber Pakhtunkhwa',
      'Islamabad Capital Territory',
      'Balochistan',
      'Gilgit-Baltistan',
      'Azad Kashmir',
    ],
    postalPlaceholder: '54000',
    phonePlaceholder: '+92 3XX XXXXXXX',
    shippingFeePKR: 250,
    freeShippingThresholdPKR: 5000,
    deliveryEstimate: '2–4 Business Days',
    codAvailable: true,
  },
  {
    code: 'AE',
    name: 'United Arab Emirates (Dubai & Emirates)',
    defaultCurrency: 'AED',
    regionLabel: 'Emirate',
    regions: [
      'Dubai',
      'Abu Dhabi',
      'Sharjah',
      'Ajman',
      'Ras Al Khaimah',
      'Fujairah',
      'Umm Al Quwain',
    ],
    postalPlaceholder: '00000 (or P.O. Box)',
    phonePlaceholder: '+971 5X XXX XXXX',
    shippingFeePKR: 3200,
    freeShippingThresholdPKR: 15000,
    deliveryEstimate: '4–7 Business Days (International Preview)',
    codAvailable: false,
  },
  {
    code: 'INTL',
    name: 'International Markets',
    defaultCurrency: 'USD',
    regionLabel: 'State / Province / Region',
    regions: [],
    postalPlaceholder: 'Postal / ZIP Code',
    phonePlaceholder: '+1 / +44 / +XX ...',
    shippingFeePKR: 5500,
    freeShippingThresholdPKR: 22000,
    deliveryEstimate: '7–12 Business Days (International Preview)',
    codAvailable: false,
  },
];

export const CURRENCIES = {
  PKR: {
    code: 'PKR',
    symbol: 'PKR ',
    label: 'PKR — Pakistani Rupee',
    rateFromPKR: 1,
    decimals: 0,
  },
  AED: {
    code: 'AED',
    symbol: 'AED ',
    label: 'AED — UAE Dirham',
    rateFromPKR: 0.0132, // Sample frontend display rate
    decimals: 2,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD — US Dollar',
    rateFromPKR: 0.0036, // Sample frontend display rate
    decimals: 2,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'GBP — British Pound',
    rateFromPKR: 0.0028, // Sample frontend display rate
    decimals: 2,
  },
};

export function formatMoney(amountInPKR, currencyCode = 'PKR') {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.PKR;
  const converted = amountInPKR * currency.rateFromPKR;
  const formatted = converted.toLocaleString('en-US', {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  });
  return `${currency.symbol}${formatted}`;
}
