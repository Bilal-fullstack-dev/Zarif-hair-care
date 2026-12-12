import React, { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function ProductGallery({ gallery, productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = gallery[selectedIndex] || gallery[0];

  return (
    <div>
      <div className="pdp-main-stage">
        {current.type === 'photo' ? (
          <img src={current.src} alt={current.alt || productName} />
        ) : (
          <div className="pdp-infographic-card">
            <div className="eyebrow" style={{ color: '#D8B989' }}>
              <Sparkles size={14} aria-hidden="true" />
              <span>{current.subtitle}</span>
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                margin: '0 0 20px',
                color: '#F5EBDD',
              }}
            >
              {current.title}
            </h3>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {current.points.map((pt) => (
                <li
                  key={pt}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '0.96rem',
                    color: 'rgba(245, 235, 221, 0.92)',
                  }}
                >
                  <CheckCircle2
                    size={18}
                    color="#D8B989"
                    style={{ flexShrink: 0, marginTop: '3px' }}
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pdp-thumbs" role="tablist" aria-label="Product gallery views">
        {gallery.map((item, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === selectedIndex}
            className={`pdp-thumb-btn ${idx === selectedIndex ? 'active' : ''}`}
            onClick={() => setSelectedIndex(idx)}
          >
            {item.type === 'photo' ? (
              <img src={item.src} alt={item.alt || `${productName} view ${idx + 1}`} />
            ) : (
              <span>{item.title.split(' ').slice(0, 2).join(' ')}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
