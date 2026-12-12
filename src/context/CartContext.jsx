import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COUNTRIES, CURRENCIES, formatMoney } from '../data/countries';
import { PRODUCTS } from '../data/products';
import { BUNDLE_OPTIONS } from '../data/bundles';
import { BRAND_CONFIG } from '../config/brandConfig';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'zarif_cart_v1';
const REGION_STORAGE_KEY = 'zarif_region_v1';

function readInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialRegion() {
  try {
    const raw = localStorage.getItem(REGION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.countryCode && parsed.currencyCode) return parsed;
    }
  } catch {
    // ignore storage read error
  }
  return { countryCode: 'PK', currencyCode: 'PKR' };
}

/**
 * Resolves live pricing and display info for a stored cart item from central configs
 * so edits in pricingConfig.js always reflect immediately in the cart.
 */
function hydrateCartItem(entry) {
  if (entry.type === 'bundle') {
    const bundle = BUNDLE_OPTIONS.find((b) => b.id === entry.id);
    if (!bundle) return null;
    const pricing = bundle.pricing;
    return {
      key: `bundle:${bundle.id}`,
      id: bundle.id,
      type: 'bundle',
      name: bundle.name,
      subtitle: bundle.subtitle,
      image: bundle.items[0].image,
      secondaryImage: bundle.items[1]?.image,
      unitPricePKR: pricing.bundlePricePKR,
      originalUnitPricePKR: pricing.originalPricePKR,
      unitSavingsPKR: pricing.discountAmountPKR,
      quantity: entry.quantity,
      bundleItems: bundle.items,
    };
  }

  const product = PRODUCTS.find((p) => p.id === entry.id);
  if (!product) return null;
  return {
    key: `product:${product.id}`,
    id: product.id,
    type: 'product',
    name: product.name,
    subtitle: product.size,
    slug: product.slug,
    image: product.image,
    unitPricePKR: product.pricePKR,
    originalUnitPricePKR: product.pricePKR,
    unitSavingsPKR: 0,
    quantity: entry.quantity,
  };
}

export function CartProvider({ children }) {
  const [rawCart, setRawCart] = useState(readInitialCart);
  const [region, setRegion] = useState(readInitialRegion);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Future RTL/Language readiness
  const [language, setLanguage] = useState(BRAND_CONFIG.localization.defaultLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawCart));
    } catch {
      // ignore storage quota errors
    }
  }, [rawCart]);

  useEffect(() => {
    try {
      localStorage.setItem(REGION_STORAGE_KEY, JSON.stringify(region));
    } catch {
      // ignore storage quota errors
    }
  }, [region]);

  const country = useMemo(
    () => COUNTRIES.find((c) => c.code === region.countryCode) || COUNTRIES[0],
    [region.countryCode]
  );

  const currency = useMemo(
    () => CURRENCIES[region.currencyCode] || CURRENCIES.PKR,
    [region.currencyCode]
  );

  const items = useMemo(
    () => rawCart.map(hydrateCartItem).filter(Boolean),
    [rawCart]
  );

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const originalSubtotalPKR = useMemo(
    () => items.reduce((sum, item) => sum + item.originalUnitPricePKR * item.quantity, 0),
    [items]
  );

  const subtotalPKR = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPricePKR * item.quantity, 0),
    [items]
  );

  const bundleDiscountPKR = useMemo(
    () => Math.max(0, originalSubtotalPKR - subtotalPKR),
    [originalSubtotalPKR, subtotalPKR]
  );

  const qualifiesFreeShipping = subtotalPKR >= country.freeShippingThresholdPKR;
  const shippingPKR =
    items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : country.shippingFeePKR;

  const totalPKR = subtotalPKR + shippingPKR;

  function addItem({ id, type = 'product', quantity = 1 }, openDrawer = true) {
    const safeQty = Math.max(1, Number(quantity) || 1);
    setRawCart((prev) => {
      const idx = prev.findIndex((item) => item.id === id && item.type === type);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + safeQty };
        return next;
      }
      return [...prev, { id, type, quantity: safeQty }];
    });
    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  }

  function updateQuantity(key, nextQty) {
    if (nextQty <= 0) {
      removeItem(key);
      return;
    }
    setRawCart((prev) =>
      prev.map((item) =>
        `${item.type}:${item.id}` === key ? { ...item, quantity: nextQty } : item
      )
    );
  }

  function removeItem(key) {
    setRawCart((prev) => prev.filter((item) => `${item.type}:${item.id}` !== key));
  }

  function clearCart() {
    setRawCart([]);
  }

  function selectCountry(countryCode) {
    const target = COUNTRIES.find((c) => c.code === countryCode);
    if (!target) return;
    setRegion({
      countryCode: target.code,
      currencyCode: target.defaultCurrency,
    });
  }

  function selectCurrency(currencyCode) {
    if (!CURRENCIES[currencyCode]) return;
    setRegion((prev) => ({ ...prev, currencyCode }));
  }

  function formatPrice(amountPKR) {
    return formatMoney(amountPKR, currency.code);
  }

  const value = {
    items,
    totalQuantity,
    originalSubtotalPKR,
    subtotalPKR,
    bundleDiscountPKR,
    shippingPKR,
    qualifiesFreeShipping,
    totalPKR,
    country,
    currency,
    language,
    setLanguage,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    selectCountry,
    selectCurrency,
    formatPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
