import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, showQuantitySelector = true }) {
  const { addItem, formatPrice } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    addItem({ id: product.id, type: 'product', quantity: qty }, true);
  };

  const handleBuyNow = () => {
    addItem({ id: product.id, type: 'product', quantity: qty }, false);
    navigate('/checkout');
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card-media">
        <span className="size-pill">{product.size}</span>
        <img src={product.image} alt={`${product.name} ${product.size}`} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <h3 className="product-card-title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card-sub">{product.subtitle}</p>

        <div className="product-card-price-row">
          <span className="price-current">{formatPrice(product.pricePKR)}</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            (Editable placeholder price)
          </span>
        </div>

        <p className="product-card-desc">{product.shortDescription}</p>

        <div className="mini-chips">
          {product.highlights.slice(0, 3).map((hl) => (
            <span key={hl} className="mini-chip">
              {hl}
            </span>
          ))}
        </div>

        {showQuantitySelector && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
              gap: '12px',
            }}
          >
            <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <Link
              to={`/products/${product.slug}`}
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--burnt-amber)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span>Full Details</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        )}

        <div className="product-card-actions">
          <button type="button" className="btn btn-primary" onClick={handleAdd}>
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
          <button type="button" className="btn btn-dark" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}
