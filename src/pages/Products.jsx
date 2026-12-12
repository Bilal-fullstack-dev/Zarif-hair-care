import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { PRICING_CONFIG } from '../config/pricingConfig';

export default function Products() {
  return (
    <>
      <section className="section section-deep" style={{ padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            ZARIF Apothecary
          </span>
          <h1 className="section-title" style={{ marginBottom: '12px' }}>
            Our Botanical Hair Care Collection
          </h1>
          <p className="section-lead" style={{ margin: '0 auto 20px' }}>
            Explore our two flagship formulas crafted in harmony—our 100 ML Herbal Hair Oil
            and 250 ML Liquid Herbal Spray Shampoo.
          </p>
          {PRICING_CONFIG.isPlaceholderPricing && (
            <span
              className="placeholder-pill"
              style={{
                background: 'rgba(216, 185, 137, 0.14)',
                color: '#D8B989',
                borderColor: 'rgba(216, 185, 137, 0.35)',
              }}
            >
              {PRICING_CONFIG.placeholderNotice}
            </span>
          )}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-2">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div
            style={{
              marginTop: '48px',
              background: 'var(--grad-deep-mocha)',
              color: 'var(--warm-cream)',
              borderRadius: '16px',
              padding: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              border: '1px solid rgba(216, 185, 137, 0.35)',
            }}
          >
            <div>
              <span className="eyebrow">Better Together</span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.9rem',
                  margin: '0 0 6px',
                }}
              >
                Looking for Combo Savings?
              </h2>
              <p style={{ margin: 0, opacity: 0.85 }}>
                Explore our Starter Combo and Best Seller Complete Hair Care Combo.
              </p>
            </div>
            <Link to="/bundles" className="btn btn-gold">
              <span>Explore Bundle Offers</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
