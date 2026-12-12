import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const {
    items,
    totalQuantity,
    subtotalPKR,
    bundleDiscountPKR,
    shippingPKR,
    qualifiesFreeShipping,
    totalPKR,
    country,
    formatPrice,
  } = useCart();
  const navigate = useNavigate();

  return (
    <section className="section section-cream" style={{ minHeight: '68vh' }}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">
              <ShoppingBag size={14} aria-hidden="true" />
              Shopping Bag
            </span>
            <h1 className="section-title">Your Cart ({totalQuantity})</h1>
          </div>
          <Link to="/products" className="btn btn-outline">
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="form-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
            <ShoppingBag size={46} color="#A6532D" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', margin: '0 0 10px' }}>
              Your ZARIF Shopping Bag Is Empty
            </h2>
            <p style={{ color: 'var(--ink-muted)', maxWidth: '460px', margin: '0 auto 24px' }}>
              Discover our Herbal Hair Oil (100 ML), Liquid Herbal Spray Shampoo (250 ML), or
              curated value bundles.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
              <Link to="/bundles" className="btn btn-gold">
                View Best Seller Bundles
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.45fr) minmax(300px, 0.9fr)',
              gap: '32px',
              alignItems: 'start',
            }}
            className="cart-layout-grid"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {items.map((item) => (
                <CartItem key={item.key} item={item} />
              ))}
            </div>

            <aside className="form-card">
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.7rem',
                  margin: '0 0 18px',
                }}
              >
                Order Summary
              </h2>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--warm-cream)',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  color: 'var(--mocha-brown)',
                  marginBottom: '18px',
                }}
              >
                <Truck size={16} color="#A6532D" aria-hidden="true" />
                <span>
                  {qualifiesFreeShipping
                    ? `Complimentary shipping unlocked for ${country.name}`
                    : `Shipping to ${country.name}: ${country.deliveryEstimate}`}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotalPKR)}</strong>
                </div>
                {bundleDiscountPKR > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: 'var(--burnt-amber)',
                      fontWeight: 600,
                    }}
                  >
                    <span>Bundle Savings</span>
                    <span>-{formatPrice(bundleDiscountPKR)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Shipping ({country.code})</span>
                  <strong>
                    {shippingPKR === 0 ? 'Complimentary' : formatPrice(shippingPKR)}
                  </strong>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-gold)',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                  }}
                >
                  <span>Estimated Total</span>
                  <span>{formatPrice(totalPKR)}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => navigate('/checkout')}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
            </aside>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
