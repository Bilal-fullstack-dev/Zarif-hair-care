import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Info, Lock, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { COUNTRIES } from '../data/countries';
import { STORE_CONFIG } from '../config/storeConfig';

export default function Checkout() {
  const {
    items,
    subtotalPKR,
    bundleDiscountPKR,
    shippingPKR,
    totalPKR,
    country,
    selectCountry,
    formatPrice,
    clearCart,
  } = useCart();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    countryCode: country.code,
    state: country.regions[0] || '',
    city: '',
    address: '',
    postalCode: '',
    paymentMethod: country.codAvailable ? 'cod' : 'bank-transfer',
  });

  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      countryCode: country.code,
      state: country.regions[0] || '',
      paymentMethod:
        country.codAvailable
          ? prev.paymentMethod
          : prev.paymentMethod === 'cod'
            ? 'bank-transfer'
            : prev.paymentMethod,
    }));
  }, [country]);

  const handleField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.state.trim()) {
      next.state = `Please select or enter your ${country.regionLabel.toLowerCase()}.`;
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city.';
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      next.address = 'Please enter your complete street address.';
    }
    if (!form.postalCode.trim()) {
      next.postalCode = 'Please enter a postal / ZIP code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const previewRef = `ZARIF-PREVIEW-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      reference: previewRef,
      customer: { ...form, countryName: country.name },
      items: [...items],
      subtotalPKR,
      bundleDiscountPKR,
      shippingPKR,
      totalPKR,
      formattedTotal: formatPrice(totalPKR),
    });
    clearCart();
    window.scrollTo(0, 0);
  };

  if (confirmedOrder) {
    return (
      <section className="section section-cream">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="form-card" style={{ textAlign: 'center', padding: '42px 30px' }}>
            <CheckCircle2
              size={54}
              color="#A6532D"
              style={{ margin: '0 auto 14px' }}
              aria-hidden="true"
            />
            <span className="eyebrow">Frontend Order Preview</span>
            <h1 className="section-title" style={{ marginBottom: '10px' }}>
              Thank You, {confirmedOrder.customer.fullName}
            </h1>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
              Your checkout validation succeeded. Reference ID:{' '}
              <strong>{confirmedOrder.reference}</strong>
            </p>

            <div
              style={{
                background: 'var(--warm-cream)',
                border: '1px solid var(--border-gold)',
                borderRadius: '10px',
                padding: '16px 20px',
                marginBottom: '24px',
                textAlign: 'left',
                fontSize: '0.9rem',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
              }}
            >
              <Info size={20} color="#A6532D" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Frontend Preview Notice:</strong> This phase is strictly frontend
                development. No real order has been transmitted to a server and no payment was
                charged. All checkout data structures are ready for future backend API
                integration.
              </div>
            </div>

            <div
              style={{
                textAlign: 'left',
                borderTop: '1px solid var(--border-gold)',
                paddingTop: '18px',
                marginBottom: '24px',
                fontSize: '0.92rem',
              }}
            >
              <p style={{ margin: '0 0 6px' }}>
                <strong>Delivery Region:</strong> {confirmedOrder.customer.city},{' '}
                {confirmedOrder.customer.state}, {confirmedOrder.customer.countryName}
              </p>
              <p style={{ margin: '0 0 6px' }}>
                <strong>Payment Selection:</strong>{' '}
                {STORE_CONFIG.paymentMethods.find(
                  (m) => m.id === confirmedOrder.customer.paymentMethod
                )?.label || confirmedOrder.customer.paymentMethod}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Order Summary Total:</strong> {confirmedOrder.formattedTotal}
              </p>
            </div>

            <Link to="/" className="btn btn-primary">
              Return to ZARIF Storefront
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="section section-cream">
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <div className="form-card">
            <h1 className="section-title">Your Bag Is Empty</h1>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '22px' }}>
              Add ZARIF Herbal Hair Oil, Herbal Spray Shampoo, or a bundle before proceeding to
              checkout.
            </p>
            <Link to="/products" className="btn btn-primary">
              Shop Our Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-cream">
      <div className="container">
        <div style={{ marginBottom: '32px' }}>
          <span className="eyebrow">
            <Lock size={14} aria-hidden="true" />
            ZARIF Express Checkout (Frontend Preview)
          </span>
          <h1 className="section-title">Complete Your Order Details</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(300px, 0.9fr)',
            gap: '32px',
            alignItems: 'start',
          }}
          className="checkout-layout-grid"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* 1. Customer Information */}
            <div className="form-card">
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  margin: '0 0 18px',
                }}
              >
                1. Customer Information
              </h2>

              <div className="form-field">
                <label className="form-label" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Ayesha Khan"
                  value={form.fullName}
                  onChange={(e) => handleField('fullName', e.target.value)}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleField('email', e.target.value)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="phone">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    className="form-input"
                    placeholder={country.phonePlaceholder}
                    value={form.phone}
                    onChange={(e) => handleField('phone', e.target.value)}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="form-card">
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  margin: '0 0 18px',
                }}
              >
                2. Delivery Address
              </h2>

              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="countryCode">
                    Country / Market *
                  </label>
                  <select
                    id="countryCode"
                    className="form-input"
                    value={form.countryCode}
                    onChange={(e) => selectCountry(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="state">
                    {country.regionLabel} *
                  </label>
                  {country.regions.length > 0 ? (
                    <select
                      id="state"
                      className="form-input"
                      value={form.state}
                      onChange={(e) => handleField('state', e.target.value)}
                    >
                      {country.regions.map((reg) => (
                        <option key={reg} value={reg}>
                          {reg}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="state"
                      type="text"
                      className="form-input"
                      placeholder="State / Province / Region"
                      value={form.state}
                      onChange={(e) => handleField('state', e.target.value)}
                    />
                  )}
                  {errors.state && <span className="form-error">{errors.state}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="city">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    className="form-input"
                    placeholder={country.code === 'AE' ? 'Dubai' : 'Lahore / Karachi / Islamabad'}
                    value={form.city}
                    onChange={(e) => handleField('city', e.target.value)}
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="postalCode">
                    Postal Code *
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    required
                    className="form-input"
                    placeholder={country.postalPlaceholder}
                    value={form.postalCode}
                    onChange={(e) => handleField('postalCode', e.target.value)}
                  />
                  {errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
                </div>
              </div>

              <div className="form-field" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="address">
                  Complete Street Address *
                </label>
                <textarea
                  id="address"
                  rows={3}
                  required
                  className="form-input"
                  placeholder="House / Apartment No., Street, Sector / Area, Landmark"
                  value={form.address}
                  onChange={(e) => handleField('address', e.target.value)}
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="form-card">
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  margin: '0 0 8px',
                }}
              >
                3. Payment Method
              </h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', margin: '0 0 18px' }}>
                Frontend payment selection preview. No real gateway charge occurs.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {STORE_CONFIG.paymentMethods.map((pm) => {
                  const isSupported = pm.availableRegions.includes(country.code);
                  const isSelected = form.paymentMethod === pm.id;
                  return (
                    <label
                      key={pm.id}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'flex-start',
                        padding: '15px',
                        borderRadius: '10px',
                        border: isSelected
                          ? '2px solid var(--burnt-amber)'
                          : '1px solid var(--border-gold)',
                        background: isSelected ? 'var(--warm-cream)' : '#FFFFFF',
                        opacity: isSupported ? 1 : 0.55,
                        cursor: isSupported ? 'pointer' : 'not-allowed',
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.id}
                        disabled={!isSupported}
                        checked={isSelected}
                        onChange={(e) => handleField('paymentMethod', e.target.value)}
                        style={{ marginTop: '4px' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            flexWrap: 'wrap',
                            marginBottom: '4px',
                          }}
                        >
                          <strong>{pm.label}</strong>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              padding: '2px 8px',
                              borderRadius: '999px',
                              background:
                                pm.id === 'cod'
                                  ? 'var(--grad-mocha-amber)'
                                  : 'rgba(101, 72, 59, 0.12)',
                              color: pm.id === 'cod' ? '#F5EBDD' : 'var(--mocha-brown)',
                              fontWeight: 600,
                            }}
                          >
                            {pm.badge}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                          {isSupported
                            ? pm.description
                            : 'Cash on Delivery is reserved for Pakistan orders.'}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="form-card">
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                margin: '0 0 18px',
              }}
            >
              Order Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
              {items.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '52px 1fr auto',
                    gap: '12px',
                    alignItems: 'center',
                    paddingBottom: '12px',
                    borderBottom: '1px solid var(--border-gold)',
                  }}
                >
                  <div
                    style={{
                      background: 'var(--warm-cream)',
                      borderRadius: '6px',
                      height: '62px',
                      padding: '4px',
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
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>{item.name}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      Qty: {item.quantity} · {formatPrice(item.unitPricePKR)} each
                    </span>
                  </div>
                  <strong style={{ fontSize: '0.92rem' }}>
                    {formatPrice(item.unitPricePKR * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotalPKR)}</span>
              </div>
              {bundleDiscountPKR > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.9rem',
                    color: 'var(--burnt-amber)',
                    fontWeight: 600,
                  }}
                >
                  <span>Bundle Discount</span>
                  <span>-{formatPrice(bundleDiscountPKR)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                <span>Shipping ({country.name})</span>
                <span>{shippingPKR === 0 ? 'Complimentary' : formatPrice(shippingPKR)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-gold)',
                  fontSize: '1.22rem',
                  fontWeight: 700,
                }}
              >
                <span>Total</span>
                <span>{formatPrice(totalPKR)}</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <CreditCard size={17} aria-hidden="true" />
              <span>Place Order (Preview)</span>
            </button>

            <div
              style={{
                marginTop: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '0.78rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={14} color="#A6532D" />
                Estimated Delivery: {country.deliveryEstimate}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#A6532D" />
                Frontend checkout preview — no live charge or server submission.
              </span>
            </div>
          </aside>
        </form>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
