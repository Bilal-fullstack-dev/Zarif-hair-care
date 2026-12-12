import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, ShoppingBag, Sparkles, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import CountrySelector from './CountrySelector';
import CurrencySelector from './CurrencySelector';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../config/storeConfig';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Our Products' },
  { to: '/bundles', label: 'Bundles' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { totalQuantity, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % STORE_CONFIG.announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Store Announcements">
        <div className="container announcement-bar-inner">
          <Sparkles size={13} aria-hidden="true" />
          <span>{STORE_CONFIG.announcements[announcementIdx]}</span>
        </div>
      </div>

      <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="nav-links" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="desktop-selectors" style={{ display: 'flex', gap: '8px' }}>
              <CountrySelector id="desktop-country" />
              <CurrencySelector id="desktop-currency" />
            </div>

            <button
              type="button"
              className="cart-trigger"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalQuantity} items`}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span className="cart-label">Cart</span>
              <span className="cart-badge">{totalQuantity}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-nav-drawer" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}

            <div
              style={{
                display: 'flex',
                gap: '10px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(216, 185, 137, 0.2)',
                flexWrap: 'wrap',
              }}
            >
              <CountrySelector id="mobile-country" />
              <CurrencySelector id="mobile-currency" />
              <Link
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="btn btn-gold"
                style={{ padding: '8px 14px', minHeight: '36px', fontSize: '0.76rem' }}
              >
                View Cart Page
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
