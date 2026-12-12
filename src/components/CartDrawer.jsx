import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';

export default function CartDrawer() {
  const {
    items,
    totalQuantity,
    subtotalPKR,
    bundleDiscountPKR,
    shippingPKR,
    qualifiesFreeShipping,
    totalPKR,
    country,
    isDrawerOpen,
    closeDrawer,
    formatPrice,
  } = useCart();
  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  const remainingForFree = Math.max(0, country.freeShippingThresholdPKR - subtotalPKR);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <aside className="cart-drawer">
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={19} color="#D8B989" aria-hidden="true" />
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: '1.45rem',
                color: '#F5EBDD',
              }}
            >
              Your ZARIF Bag ({totalQuantity})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            style={{
              background: 'transparent',
              border: '1px solid rgba(216, 185, 137, 0.35)',
              borderRadius: '6px',
              color: '#D8B989',
              padding: '6px',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Shipping threshold progress */}
        <div
          style={{
            background: 'var(--warm-cream)',
            padding: '10px 20px',
            borderBottom: '1px solid var(--border-gold)',
            fontSize: '0.8rem',
            color: 'var(--mocha-brown)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Truck size={16} color="#A6532D" aria-hidden="true" />
          {qualifiesFreeShipping ? (
            <span>
              You qualify for <strong>complimentary shipping</strong> in {country.name}!
            </span>
          ) : (
            <span>
              Add <strong>{formatPrice(remainingForFree)}</strong> more for free shipping in{' '}
              {country.name}.
            </span>
          )}
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', padding: '24px' }}>
              <ShoppingBag
                size={42}
                color="#A6532D"
                style={{ margin: '0 auto 14px', opacity: 0.7 }}
              />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', margin: '0 0 8px' }}>
                Your bag is empty
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: '20px' }}>
                Explore our Herbal Hair Oil (100 ML), Liquid Spray Shampoo (250 ML), or value
                ritual bundles.
              </p>
              <Link to="/bundles" className="btn btn-primary" onClick={closeDrawer}>
                Explore Best Seller Bundles
              </Link>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.key} item={item} compact />)
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotalPKR)}</strong>
              </div>
              {bundleDiscountPKR > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.86rem',
                    color: 'var(--burnt-amber)',
                    fontWeight: 600,
                  }}
                >
                  <span>Bundle Savings</span>
                  <span>-{formatPrice(bundleDiscountPKR)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span>Estimated Shipping ({country.code})</span>
                <span>{shippingPKR === 0 ? 'Complimentary' : formatPrice(shippingPKR)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '10px',
                  borderTop: '1px solid var(--border-gold)',
                  fontSize: '1.08rem',
                  fontWeight: 700,
                }}
              >
                <span>Total</span>
                <span>{formatPrice(totalPKR)}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  closeDrawer();
                  navigate('/cart');
                }}
              >
                View Cart
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
              >
                <span>Checkout</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
