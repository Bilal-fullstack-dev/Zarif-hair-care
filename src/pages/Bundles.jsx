import React from 'react';
import { Crown, ShieldCheck, Sparkles } from 'lucide-react';
import BundleCard from '../components/BundleCard';
import { BUNDLE_OPTIONS } from '../data/bundles';
import { PRICING_CONFIG } from '../config/pricingConfig';

export default function Bundles() {
  return (
    <>
      <section className="section section-deep" style={{ padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">
            <Crown size={14} aria-hidden="true" />
            Curated Value Sets
          </span>
          <h1 className="section-title" style={{ marginBottom: '12px' }}>
            ZARIF Bundle Offers
          </h1>
          <p className="section-lead" style={{ margin: '0 auto 20px' }}>
            Choose individual bottles, the Starter Combo (2 Oil + 1 Spray Shampoo), or our Best
            Seller Complete Hair Care Combo (2 Oil + 2 Spray Shampoo).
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
          <div className="grid-3">
            {BUNDLE_OPTIONS.map((bundle) => (
              <BundleCard key={bundle.id} bundle={bundle} />
            ))}
          </div>

          <div
            style={{
              marginTop: '48px',
              background: '#FFFFFF',
              border: '1px solid var(--border-gold)',
              borderRadius: '14px',
              padding: '26px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Sparkles size={22} color="#A6532D" aria-hidden="true" />
              <div>
                <strong style={{ display: 'block' }}>Dynamic Bundle Savings Calculation</strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  Original combined totals, discount amounts, and savings percentages are computed
                  automatically from centralized pricing.
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', fontWeight: 600, color: 'var(--mocha-brown)' }}>
              <ShieldCheck size={17} color="#A6532D" aria-hidden="true" />
              <span>Pakistan COD &amp; International Preview Ready</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
