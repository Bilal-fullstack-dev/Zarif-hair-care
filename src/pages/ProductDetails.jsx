import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Droplets,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import ProductGallery from '../components/ProductGallery';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { PRICING_CONFIG } from '../config/pricingConfig';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, formatPrice } = useCart();

  const product = getProductBySlug(slug);
  const [qty, setQty] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    setQty(1);
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!product) {
    return (
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center', padding: '48px 0' }}>
          <h1 className="section-title">Product Not Found</h1>
          <p className="section-lead" style={{ margin: '0 auto 24px' }}>
            The requested product could not be found in the ZARIF collection.
          </p>
          <Link to="/products" className="btn btn-primary">
            Return to Our Products
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  const handleAddToCart = () => {
    addItem({ id: product.id, type: 'product', quantity: qty }, true);
  };

  const handleBuyNow = () => {
    addItem({ id: product.id, type: 'product', quantity: qty }, false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Breadcrumb */}
      <div
        style={{
          background: 'var(--warm-cream)',
          borderBottom: '1px solid var(--border-gold)',
          padding: '12px 0',
          fontSize: '0.82rem',
          color: 'var(--mocha-brown)',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/products">Our Products</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <strong style={{ color: 'var(--deep-brown)' }}>
            {product.name} ({product.size})
          </strong>
        </div>
      </div>

      {/* Main Product Detail Section */}
      <section className="section section-light" style={{ paddingTop: '48px' }}>
        <div className="container">
          <div className="pdp-grid">
            <ProductGallery gallery={product.gallery} productName={product.name} />

            <div>
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                {product.size} · {product.packagingNote}
              </span>
              <h1 className="section-title" style={{ marginBottom: '6px' }}>
                {product.name}
              </h1>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--burnt-amber)',
                  fontWeight: 600,
                  margin: '0 0 18px',
                }}
              >
                {product.subtitle}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '1.85rem', fontWeight: 700, color: 'var(--deep-brown)' }}>
                  {formatPrice(product.pricePKR)}
                </span>
                {PRICING_CONFIG.isPlaceholderPricing && (
                  <span className="placeholder-pill">Editable Placeholder Price</span>
                )}
              </div>

              <p style={{ color: 'var(--ink-muted)', marginBottom: '22px' }}>
                {product.fullDescription}
              </p>

              {/* Product Highlights */}
              <div
                style={{
                  background: 'var(--grad-cream-champagne)',
                  border: '1px solid var(--border-gold)',
                  borderRadius: '12px',
                  padding: '20px',
                  marginBottom: '24px',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                    margin: '0 0 12px',
                  }}
                >
                  Product Highlights
                </h2>
                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'grid',
                    gap: '8px',
                  }}
                >
                  {product.highlights.map((hl) => (
                    <li
                      key={hl}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '9px',
                        fontSize: '0.92rem',
                      }}
                    >
                      <Check
                        size={16}
                        color="#A6532D"
                        style={{ flexShrink: 0, marginTop: '3px' }}
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity + Buy Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  marginBottom: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div className="qty-stepper" aria-label="Select product quantity">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: '1 1 180px' }}
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  className="btn btn-dark"
                  style={{ flex: '1 1 160px' }}
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: 0 }}>
                Cash on Delivery available across Pakistan ·{' '}
                <Link to="/bundles" style={{ color: 'var(--burnt-amber)', fontWeight: 600 }}>
                  Save with Bundle Combos →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients & How to Use Sections */}
      <section className="section section-cream">
        <div className="container">
          <div style={{ marginBottom: '48px' }}>
            <span className="eyebrow">
              <Leaf size={14} aria-hidden="true" />
              Verified Formulation
            </span>
            <h2 className="section-title">Key Ingredients in {product.name}</h2>

            {product.ingredientGroups.map((group) => (
              <div key={group.heading} style={{ marginTop: '28px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.5rem',
                    color: 'var(--mocha-brown)',
                    marginBottom: '14px',
                  }}
                >
                  {group.heading}
                </h3>
                <div className="grid-3">
                  {group.items.map((ing) => (
                    <div key={ing.name} className="ingredient-card" style={{ background: '#FFFFFF' }}>
                      <div className="ingredient-icon-wrap">
                        <Droplets size={17} aria-hidden="true" />
                      </div>
                      <h4 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{ing.name}</h4>
                      {ing.category && (
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.74rem',
                            color: 'var(--burnt-amber)',
                            fontWeight: 600,
                            marginBottom: '6px',
                          }}
                        >
                          {ing.category}
                        </span>
                      )}
                      <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                        {ing.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'var(--grad-deep-mocha)',
              color: 'var(--warm-cream)',
              borderRadius: '16px',
              padding: '36px',
              border: '1px solid rgba(216,185,137,0.35)',
            }}
          >
            <span className="eyebrow">Usage Instructions</span>
            <h2 className="section-title" style={{ marginBottom: '20px' }}>
              How to Use {product.name} ({product.size})
            </h2>
            <div className="grid-2" style={{ gap: '18px' }}>
              {product.howToUse.map((step, i) => (
                <div
                  key={step}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(216,185,137,0.22)',
                    borderRadius: '12px',
                    padding: '18px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.6rem',
                      fontWeight: 700,
                      color: '#D8B989',
                      lineHeight: 1,
                    }}
                  >
                    0{i + 1}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(245,235,221,0.9)' }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section section-light" style={{ paddingBottom: '104px' }}>
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Complete Your Routine</span>
              <h2 className="section-title">Pair With</h2>
            </div>
            <Link to="/bundles" className="btn btn-outline">
              View Bundle Offers
            </Link>
          </div>
          <div className="grid-2">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Quick-Buy Bar */}
      {showStickyBar && (
        <div className="sticky-buy-bar" role="region" aria-label="Quick Add to Cart">
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={product.image}
                alt=""
                style={{ height: '42px', width: 'auto', borderRadius: '4px' }}
              />
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                  {product.name} ({product.size})
                </strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--burnt-amber)', fontWeight: 700 }}>
                  {formatPrice(product.pricePKR)}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
                <ShoppingBag size={15} aria-hidden="true" />
                <span>Add ({qty}) to Cart</span>
              </button>
              <button type="button" className="btn btn-dark" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
