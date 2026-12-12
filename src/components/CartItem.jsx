import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem({ item, compact = false }) {
  const { updateQuantity, removeItem, formatPrice } = useCart();
  const lineTotalPKR = item.unitPricePKR * item.quantity;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: compact ? '68px 1fr' : '88px 1fr auto',
        gap: '14px',
        padding: compact ? '14px' : '18px',
        background: '#FFFFFF',
        border: '1px solid var(--border-gold)',
        borderRadius: '12px',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          background: 'var(--warm-cream)',
          borderRadius: '8px',
          padding: '6px',
          height: compact ? '82px' : '102px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ maxHeight: '100%', width: 'auto', objectFit: 'contain' }}
        />
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
          <h4
            style={{
              margin: '0 0 4px',
              fontFamily: 'var(--font-serif)',
              fontSize: compact ? '1.1rem' : '1.25rem',
            }}
          >
            {item.name}
          </h4>
          {compact && (
            <button
              type="button"
              onClick={() => removeItem(item.key)}
              aria-label={`Remove ${item.name}`}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--ink-muted)',
                padding: '2px',
              }}
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '8px' }}>
          {item.subtitle}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '0.96rem', color: 'var(--deep-brown)' }}>
            {formatPrice(item.unitPricePKR)}
          </strong>
          {item.originalUnitPricePKR > item.unitPricePKR && (
            <span
              style={{
                fontSize: '0.82rem',
                textDecoration: 'line-through',
                color: 'var(--ink-muted)',
              }}
            >
              {formatPrice(item.originalUnitPricePKR)}
            </span>
          )}
        </div>

        {compact && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '10px',
            }}
          >
            <div className="qty-stepper" style={{ height: '34px' }}>
              <button
                type="button"
                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                aria-label={`Decrease quantity for ${item.name}`}
                style={{ width: '30px' }}
              >
                <Minus size={13} />
              </button>
              <span style={{ minWidth: '28px', fontSize: '0.84rem' }}>{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                aria-label={`Increase quantity for ${item.name}`}
                style={{ width: '30px' }}
              >
                <Plus size={13} />
              </button>
            </div>
            <strong style={{ fontSize: '0.95rem', color: 'var(--burnt-amber)' }}>
              {formatPrice(lineTotalPKR)}
            </strong>
          </div>
        )}
      </div>

      {!compact && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '10px',
          }}
        >
          <strong style={{ fontSize: '1.1rem', color: 'var(--deep-brown)' }}>
            {formatPrice(lineTotalPKR)}
          </strong>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="qty-stepper" style={{ height: '38px' }}>
              <button
                type="button"
                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                aria-label={`Decrease quantity for ${item.name}`}
              >
                <Minus size={14} />
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                aria-label={`Increase quantity for ${item.name}`}
              >
                <Plus size={14} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => removeItem(item.key)}
              aria-label={`Remove ${item.name}`}
              style={{
                background: 'var(--warm-cream)',
                border: '1px solid var(--border-gold)',
                borderRadius: '6px',
                padding: '9px',
                color: 'var(--mocha-brown)',
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
