/**
 * ZARIF Official Product Catalog
 * ------------------------------
 * Uses the actual uploaded product packaging imagery without altering bottles or labels.
 * Prices pull dynamically from src/config/pricingConfig.js.
 */

import herbalOilImg from '../assets/images/herbal-hair-oil.png';
import herbalShampooImg from '../assets/images/herbal-spray-shampoo.png';
import zarifDuoImg from '../assets/images/zarif-duo.png';
import { PRICING_CONFIG } from '../config/pricingConfig';
import { OIL_INGREDIENTS, SHAMPOO_INGREDIENTS } from './ingredients';

export const PRODUCTS = [
  {
    id: 'herbal-hair-oil',
    slug: 'herbal-hair-oil',
    name: 'Herbal Hair Oil',
    subtitle: 'Botanical Scalp & Strand Nourishing Ritual',
    size: '100 ML',
    packagingNote: 'Black bottle · Maroon & gold label · Gold cap',
    image: herbalOilImg,
    gallery: [
      { type: 'photo', src: herbalOilImg, alt: 'ZARIF Herbal Hair Oil 100 ML bottle and box' },
      { type: 'photo', src: zarifDuoImg, alt: 'ZARIF Herbal Hair Oil paired with Herbal Spray Shampoo' },
      {
        type: 'infographic',
        title: '13 Infused Herbs & 4 Carrier Oils',
        subtitle: 'Crafted Without Shortcuts',
        points: [
          'Mustard, Coconut, Sesame & Castor Oil base',
          'Enriched with Amla, Bhringraj, Rosemary, Alsi & Kalonji',
          'Finished with Vitamin E & Tea Tree Essential Oil',
        ],
      },
      {
        type: 'infographic',
        title: 'Weekly Oiling Ritual',
        subtitle: '3-Step Botanical Application',
        points: [
          'Part hair into sections and apply directly to scalp',
          'Massage gently with fingertips for 5–7 minutes',
          'Leave on 1–3 hours or overnight, then cleanse with ZARIF Spray Shampoo',
        ],
      },
    ],
    shortDescription:
      'A rich yet comfortable herbal oil blend infused with 13 traditional botanicals, 4 nourishing carrier oils, Vitamin E, and Tea Tree Essential Oil.',
    fullDescription:
      'Rooted in South Asian botanical heritage and refined for modern self-care, ZARIF Herbal Hair Oil (100 ML) brings together Mustard, Coconut, Sesame, and Castor oils infused with Amla, Shikakai, Bhringraj, Rosemary Leaves, Alsi, Methi Dana, Kalonji, Gurhal Flowers, Curry Leaves, Beray, Reetha, Chukandar, and Ratanjot. Designed to deeply condition dry strands, comfort the scalp during massage, and restore natural luster without feeling overly heavy.',
    highlights: [
      '100 ML dark protective bottle with luxury gold cap',
      '4 nourishing carrier oils + 13 infused botanical herbs',
      'Contains Vitamin E & Tea Tree Essential Oil',
      'Softens dry lengths and adds natural, touchable shine',
      'Designed to pair seamlessly with ZARIF Herbal Spray Shampoo',
    ],
    howToUse: [
      'Pour a small amount into your palm or apply directly along parted sections of the scalp.',
      'Massage gently in slow circular motions for 5–7 minutes to nourish the scalp and distribute oil through lengths.',
      'Allow the botanical infusion to rest for 1–3 hours (or overnight with a towel wrap).',
      'Follow with ZARIF Herbal Spray Shampoo (250 ML) for an effortless, clean rinse.',
    ],
    ingredientGroups: [
      {
        heading: 'Botanical Carrier Base & Essential Finish',
        items: OIL_INGREDIENTS.carrierOils,
      },
      {
        heading: '13 Traditional Infused Herbs',
        items: OIL_INGREDIENTS.herbalBotanicals,
      },
    ],
    get pricePKR() {
      return PRICING_CONFIG.products['herbal-hair-oil'].pricePKR;
    },
  },
  {
    id: 'herbal-spray-shampoo',
    slug: 'herbal-spray-shampoo',
    name: 'Herbal Spray Shampoo',
    subtitle: 'Lightweight Liquid Botanical Scalp Mist Cleanser',
    size: '250 ML',
    packagingNote: 'Black spray bottle · Maroon & gold label · Gold collar',
    image: herbalShampooImg,
    gallery: [
      { type: 'photo', src: herbalShampooImg, alt: 'ZARIF Herbal Spray Shampoo 250 ML bottle and box' },
      { type: 'photo', src: zarifDuoImg, alt: 'ZARIF Herbal Spray Shampoo and Herbal Hair Oil collection' },
      {
        type: 'infographic',
        title: 'True Liquid Spray Format',
        subtitle: 'Targeted Mist, Not a Heavy Gel',
        points: [
          'Fine spray nozzle reaches roots evenly through thick hair',
          'Infused with Amla, Reetha, Shikakai, Neem & Bhringraj',
          'Enhanced with Rice Water, Methi & calming Lavender aroma',
        ],
      },
      {
        type: 'infographic',
        title: 'Cleanse & Refresh Ritual',
        subtitle: 'Gentle Everyday Wash',
        points: [
          'Wet hair thoroughly with lukewarm water',
          'Spray directly onto scalp sections and massage into light lather',
          'Rinse clean to leave scalp refreshed and hair soft',
        ],
      },
    ],
    shortDescription:
      'A refreshing liquid spray shampoo infused with Amla, Reetha, Shikakai, Neem, Bhringraj, Rosemary, Rice Water, Methi, and a subtle Lavender fragrance.',
    fullDescription:
      'Unlike conventional thick gel shampoos that clump on one spot, ZARIF Herbal Spray Shampoo (250 ML) is a pure liquid mist cleanser crafted for precise, even distribution directly onto the scalp. Infused with Amla, Reetha, Shikakai, Gurhal Leaves, Neem Leaves, Bhringraj, Rosemary, Methi, and Rice Water in a gentle shampoo base scented lightly with Lavender, it lifts excess oil and daily buildup while leaving hair airy, soft, and balanced.',
    highlights: [
      '250 ML liquid spray format for effortless root-level application',
      'Not a thick gel — disperses evenly without product buildup',
      'Botanical infusion of Amla, Reetha, Shikakai, Neem & Bhringraj',
      'Enriched with Rice Water, Methi & calming Lavender fragrance',
      'Formulated without onion, flaxseed, or heavy silicones',
    ],
    howToUse: [
      'Shake the bottle gently before each wash so the herbal infusion disperses evenly.',
      'Wet your scalp and hair thoroughly with lukewarm water.',
      'Hold the spray nozzle close to parted scalp sections and mist evenly across the crown, sides, and nape.',
      'Massage lightly with fingertips to build a soft, airy cleanse, then rinse thoroughly with water.',
    ],
    ingredientGroups: [
      {
        heading: 'Verified Infused Botanicals',
        items: SHAMPOO_INGREDIENTS.verifiedBotanicals,
      },
      {
        heading: 'Liquid Cleansing & Conditioning Elements',
        items: SHAMPOO_INGREDIENTS.formulationElements,
      },
    ],
    get pricePKR() {
      return PRICING_CONFIG.products['herbal-spray-shampoo'].pricePKR;
    },
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}
