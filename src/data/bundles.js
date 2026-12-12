/**
 * ZARIF Bundle Offers Configuration
 * ---------------------------------
 * Defines Option 1 (Individual Reference), Option 2 (Starter Combo: 2 Oil + 1 Shampoo),
 * and Option 3 (Complete Hair Care Combo - BEST SELLER: 2 Oil + 2 Shampoo).
 * Prices and savings compute dynamically from src/config/pricingConfig.js.
 */

import herbalOilImg from '../assets/images/herbal-hair-oil.png';
import herbalShampooImg from '../assets/images/herbal-spray-shampoo.png';
import { PRICING_CONFIG, calculateBundlePricing } from '../config/pricingConfig';

export const BUNDLE_OPTIONS = [
  {
    id: 'individual-pair',
    optionLabel: 'Option 1',
    name: 'Individual Products',
    subtitle: 'Try each signature formula separately at standard retail pricing',
    isBestSeller: false,
    isBundleDiscounted: false,
    items: [
      { productId: 'herbal-hair-oil', name: 'Herbal Hair Oil (100 ML)', quantity: 1, image: herbalOilImg },
      { productId: 'herbal-spray-shampoo', name: 'Herbal Spray Shampoo (250 ML)', quantity: 1, image: herbalShampooImg },
    ],
    description:
      'Choose 1 Herbal Hair Oil (100 ML) and/or 1 Herbal Spray Shampoo (250 ML) individually to experience ZARIF at your own pace.',
    get pricing() {
      const oilPrice = PRICING_CONFIG.products['herbal-hair-oil'].pricePKR;
      const shampooPrice = PRICING_CONFIG.products['herbal-spray-shampoo'].pricePKR;
      const combined = oilPrice + shampooPrice;
      return {
        originalPricePKR: combined,
        bundlePricePKR: combined,
        discountAmountPKR: 0,
        savingsPercent: 0,
        individualOilPKR: oilPrice,
        individualShampooPKR: shampooPrice,
      };
    },
  },
  {
    id: 'starter-combo',
    optionLabel: 'Option 2',
    name: 'Starter Combo',
    subtitle: '2 Herbal Hair Oil (100 ML) + 1 Herbal Spray Shampoo (250 ML)',
    isBestSeller: false,
    isBundleDiscounted: true,
    items: [
      { productId: 'herbal-hair-oil', name: 'Herbal Hair Oil (100 ML)', quantity: 2, image: herbalOilImg },
      { productId: 'herbal-spray-shampoo', name: 'Herbal Spray Shampoo (250 ML)', quantity: 1, image: herbalShampooImg },
    ],
    description:
      'Ideal for regular weekly oiling rituals — two 100 ML bottles of Herbal Hair Oil paired with one 250 ML liquid Herbal Spray Shampoo.',
    get pricing() {
      return calculateBundlePricing(
        this.items,
        PRICING_CONFIG.bundles['starter-combo'].bundlePricePKR
      );
    },
  },
  {
    id: 'complete-hair-care-combo',
    optionLabel: 'Option 3',
    name: 'Complete Hair Care Combo',
    subtitle: '2 Herbal Hair Oil (100 ML) + 2 Herbal Spray Shampoo (250 ML)',
    isBestSeller: true,
    badgeText: 'Best Seller',
    isBundleDiscounted: true,
    items: [
      { productId: 'herbal-hair-oil', name: 'Herbal Hair Oil (100 ML)', quantity: 2, image: herbalOilImg },
      { productId: 'herbal-spray-shampoo', name: 'Herbal Spray Shampoo (250 ML)', quantity: 2, image: herbalShampooImg },
    ],
    description:
      'Our #1 household ritual set — two Herbal Hair Oil bottles and two Herbal Spray Shampoo bottles with maximum bundle savings.',
    get pricing() {
      return calculateBundlePricing(
        this.items,
        PRICING_CONFIG.bundles['complete-hair-care-combo'].bundlePricePKR
      );
    },
  },
];
