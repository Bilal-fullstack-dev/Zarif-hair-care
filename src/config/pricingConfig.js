/**
 * ZARIF Centralized Pricing Configuration
 * ---------------------------------------
 * IMPORTANT: All prices below are clearly marked PLACEHOLDER values in base PKR.
 * Update only the numbers in this file to adjust individual prices, bundle prices,
 * and automatic savings calculations everywhere across the store.
 */

export const PRICING_CONFIG = {
  isPlaceholderPricing: true,
  placeholderNotice:
    'Display prices shown are editable placeholder figures until final retail pricing is confirmed.',

  // Base unit prices in PKR (editable)
  products: {
    'herbal-hair-oil': {
      pricePKR: 2450, // Placeholder retail price for 100 ML Herbal Hair Oil
      compareAtPKR: null,
    },
    'herbal-spray-shampoo': {
      pricePKR: 2150, // Placeholder retail price for 250 ML Herbal Spray Shampoo
      compareAtPKR: null,
    },
  },

  // Bundle override prices in PKR (original price, discount amount & savings % are calculated dynamically)
  bundles: {
    'starter-combo': {
      // 2x Herbal Hair Oil + 1x Herbal Spray Shampoo
      bundlePricePKR: 6150, // Placeholder bundle price
    },
    'complete-hair-care-combo': {
      // Best Seller: 2x Herbal Hair Oil + 2x Herbal Spray Shampoo
      bundlePricePKR: 7550, // Placeholder bundle price
    },
  },
};

/**
 * Dynamically calculates original combined price, discount amount, and savings %
 * from the base product prices and bundle price in PRICING_CONFIG.
 */
export function calculateBundlePricing(items, bundlePricePKR) {
  const originalPricePKR = items.reduce((sum, item) => {
    const unitPrice = PRICING_CONFIG.products[item.productId]?.pricePKR ?? 0;
    return sum + unitPrice * item.quantity;
  }, 0);

  const discountAmountPKR = Math.max(0, originalPricePKR - bundlePricePKR);
  const savingsPercent =
    originalPricePKR > 0
      ? Math.round((discountAmountPKR / originalPricePKR) * 100)
      : 0;

  return {
    originalPricePKR,
    bundlePricePKR,
    discountAmountPKR,
    savingsPercent,
  };
}
