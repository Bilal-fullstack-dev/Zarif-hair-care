/**
 * ZARIF Storefront & Checkout Configuration
 * -----------------------------------------
 * Controls announcement bar hooks, shipping fees, free-shipping thresholds,
 * and frontend payment method placeholders.
 */

export const STORE_CONFIG = {
  announcements: [
    'COMPLIMENTARY DELIVERY ON ORDERS OVER PKR 5,000 ACROSS PAKISTAN',
    'CRAFTED WITH BOTANICAL HERBS · HERBAL HAIR OIL (100 ML) & SPRAY SHAMPOO (250 ML)',
    'CASH ON DELIVERY AVAILABLE ACROSS PAKISTAN · EXPANDING SOON TO DUBAI, UAE',
  ],

  paymentMethods: [
    {
      id: 'cod',
      label: 'Cash on Delivery (COD)',
      badge: 'Recommended for Pakistan',
      description: 'Pay in cash upon receiving your ZARIF parcel at your doorstep.',
      availableRegions: ['PK'],
      isPlaceholderGateway: false,
    },
    {
      id: 'bank-transfer',
      label: 'Direct Bank Transfer',
      badge: 'Preview Placeholder',
      description:
        'Bank account instructions will be displayed once merchant banking details are finalized.',
      availableRegions: ['PK', 'AE', 'INTL'],
      isPlaceholderGateway: true,
    },
    {
      id: 'online-payment',
      label: 'Online Card / Wallet Payment',
      badge: 'Coming Soon',
      description:
        'Secure online payment gateway integration reserved for production launch.',
      availableRegions: ['PK', 'AE', 'INTL'],
      isPlaceholderGateway: true,
    },
  ],
};
