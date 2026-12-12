import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

/**
 * Renders the exact visual count of bottles inside each bundle option
 * (e.g., 1+1, 2+1, or 2+2) using the original product bottle images.
 */
export default function BundleCard({ bundle }) {
  const { addItem, formatPrice } = useCart();
  const { pricing } = bundle;

  // Expand each product quantity into individual bottle thumbnails
  const expandedBottles = bundle.items.flatMap((entry) =>
    Array.from({ length: entry.quantity }, (_, i) => ({
      key: `${entry.productId}-${i}`,
      productId: entry.productId,
      name: entry.name,
      image: entry.image,
      isShampoo: entry.productId === 'herbal-spray-shampoo',
    }))
  );

  return (
    <article className={`bundle-card ${bundle.isBestSeller ? 'best-seller' : ''}`}>
      {bundle.isBestSeller && (
        <div className="best-seller-ribbon">
          <Crown size={14} aria-hidden="true" />
          <span>{bundle.badgeText || 'Best Seller'}</span>
        </div>
      )}

      <div className="bundle-bottle-stage" aria-label={`${bundle.name} bottle lineup`}>
        {expandedBottles.map((bottle) => (
          <div
            key={bottle.key}
            className={`bundle-bottle-item ${bottle.isShampoo ? 'shampoo' : 'oil'}`}
          >
            <img src={bottle.image} alt={bottle.name} loading="lazy" />
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          marginBottom: '8px',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: bundle.isBestSeller ? 'var(--champagne-gold)' : 'var(--burnt-amber)',
          }}
        >
          {bundle.optionLabel}
        </span>

        {bundle.isBundleDiscounted && pricing.savingsPercent > 0 && (
          <span className="bundle-savings-pill">
            <Sparkles size={12} aria-hidden="true" />
            Save {pricing.savingsPercent}% ({formatPrice(pricing.discountAmountPKR)} Off)
          </span>
        )}
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.65rem',
          fontWeight: 600,
          margin: '0 0 6px',
        }}
      >
        {bundle.name}
      </h3>
      <p
        style={{
          fontSize: '0.88rem',
          fontWeight: 600,
          margin: '0 0 12px',
          color: bundle.isBestSeller ? 'var(--soft-gold)' : 'var(--mocha-brown)',
        }}
      >
        {bundle.subtitle}
      </p>

      <p
        style={{
          fontSize: '0.92rem',
          margin: '0 0 20px',
          opacity: bundle.isBestSeller ? 0.88 : 0.85,
        }}
      >
        {bundle.description}
      </p>

      {bundle.isBundleDiscounted ? (
        <div style={{ marginTop: 'auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '12px',
              marginBottom: '16px',
              flexWrap: 'wrap',
            }}
          >
            <span className="price-current">{formatPrice(pricing.bundlePricePKR)}</span>
            <span className="price-compare">{formatPrice(pricing.originalPricePKR)}</span>
          </div>

          <button
            type="button"
            className={`btn btn-full ${bundle.isBestSeller ? 'btn-gold' : 'btn-primary'}`}
            onClick={() => addItem({ id: bundle.id, type: 'bundle', quantity: 1 }, true)}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Add Bundle to Cart</span>
          </button>
        </div>
      ) : (
        <div style={{ marginTop: 'auto' }}>
          <div
            style={{
              background: 'var(--warm-cream)',
              borderRadius: '8px',
              padding: '12px 14px',
              marginBottom: '16px',
              border: '1px solid var(--border-gold)',
              fontSize: '0.86rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span>Herbal Hair Oil (100 ML)</span>
              <strong>{formatPrice(pricing.individualOilPKR)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Herbal Spray Shampoo (250 ML)</span>
              <strong>{formatPrice(pricing.individualShampooPKR)}</strong>
            </div>
          </div>

          <Link to="/products" className="btn btn-outline btn-full">
            Shop Individual Products
          </Link>
        </div>
      )}
    </article>
  );
}
