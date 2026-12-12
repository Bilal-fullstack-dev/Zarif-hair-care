import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG } from '../config/brandConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/">
              <BrandLogo />
            </Link>
            <p
              style={{
                marginTop: '16px',
                fontSize: '0.92rem',
                color: 'rgba(245, 235, 221, 0.8)',
                maxWidth: '330px',
              }}
            >
              Rooted in traditional botanical craftsmanship and designed for refined modern hair
              care rituals across Pakistan, Dubai (UAE), and international homes.
            </p>
            <div
              style={{
                marginTop: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                color: 'var(--champagne-gold)',
              }}
            >
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Official Storefront: zarifhairoil.com</span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Shop ZARIF</h3>
            <ul className="footer-links">
              <li>
                <Link to="/products">All Products</Link>
              </li>
              <li>
                <Link to="/products/herbal-hair-oil">Herbal Hair Oil (100 ML)</Link>
              </li>
              <li>
                <Link to="/products/herbal-spray-shampoo">Herbal Spray Shampoo (250 ML)</Link>
              </li>
              <li>
                <Link to="/bundles">Bundle Offers &amp; Combos</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Brand &amp; Care</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about">About Our Brand</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; Inquiries</Link>
              </li>
              <li>
                <Link to="/checkout">Checkout &amp; Delivery</Link>
              </li>
              <li>
                <span style={{ opacity: 0.72 }}>Arabic RTL Experience (Prepared)</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="#D8B989" aria-hidden="true" />
                <a href={`mailto:${BRAND_CONFIG.email}`}>{BRAND_CONFIG.email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="#D8B989" aria-hidden="true" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Globe size={15} color="#D8B989" aria-hidden="true" />
                <span>PKR · AED · USD · GBP Ready</span>
              </li>
            </ul>
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
              {BRAND_CONFIG.socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.76rem',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: '1px solid rgba(216, 185, 137, 0.35)',
                    color: 'var(--champagne-gold)',
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.8rem',
            color: 'rgba(245, 235, 221, 0.68)',
          }}
        >
          <span>© {year} {BRAND_CONFIG.brandName}. All rights reserved.</span>
          <span>Crafted for {BRAND_CONFIG.officialDomain.replace('https://', '')}</span>
        </div>
      </div>
    </footer>
  );
}
