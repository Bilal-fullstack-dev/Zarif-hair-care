import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Send } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brandConfig';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <section className="section section-deep" style={{ padding: '64px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Client Concierge</span>
          <h1 className="section-title">Contact ZARIF</h1>
          <p className="section-lead" style={{ margin: '0 auto' }}>
            Questions about our Herbal Hair Oil, Liquid Spray Shampoo, bundle orders, or
            international distribution inquiries? Reach us below.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: '36px', alignItems: 'start' }}>
            <div className="form-card">
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.75rem',
                  margin: '0 0 18px',
                }}
              >
                Send Us a Message
              </h2>

              {sent ? (
                <div
                  role="status"
                  style={{
                    background: 'var(--warm-cream)',
                    border: '1px solid var(--burnt-amber)',
                    borderRadius: '10px',
                    padding: '20px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                  }}
                >
                  <CheckCircle2 size={22} color="#A6532D" style={{ flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: '4px' }}>
                      Inquiry Preview Recorded
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                      Thank you for reaching out to ZARIF. This contact form is frontend-ready and
                      will connect to email routing at production deployment.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-name">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-email">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className="form-input"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      className="form-input"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Product inquiry, UAE wholesale, or order question"
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contact-message">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      className="form-input"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we assist you?"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-card">
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.65rem',
                    margin: '0 0 16px',
                  }}
                >
                  Brand Channels
                </h2>
                <div style={{ display: 'grid', gap: '16px', fontSize: '0.95rem' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Mail size={19} color="#A6532D" aria-hidden="true" />
                    <div>
                      <strong style={{ display: 'block' }}>Customer Care Email</strong>
                      <a href={`mailto:${BRAND_CONFIG.email}`} style={{ color: 'var(--mocha-brown)' }}>
                        {BRAND_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <MapPin size={19} color="#A6532D" aria-hidden="true" />
                    <div>
                      <strong style={{ display: 'block' }}>Presence</strong>
                      <span style={{ color: 'var(--mocha-brown)' }}>{BRAND_CONFIG.location}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Globe size={19} color="#A6532D" aria-hidden="true" />
                    <div>
                      <strong style={{ display: 'block' }}>Official Domain</strong>
                      <span style={{ color: 'var(--mocha-brown)' }}>
                        {BRAND_CONFIG.officialDomain}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: 'var(--grad-deep-mocha)',
                  color: 'var(--warm-cream)',
                  borderRadius: '16px',
                  padding: '28px',
                  border: '1px solid rgba(216,185,137,0.35)',
                }}
              >
                <span className="eyebrow">Social Media</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    margin: '0 0 12px',
                  }}
                >
                  Follow ZARIF
                </h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.85, marginBottom: '16px' }}>
                  Social channels are centrally configured in <code>src/config/brandConfig.js</code>.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {BRAND_CONFIG.socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-light"
                      style={{ padding: '8px 16px', minHeight: '38px', fontSize: '0.78rem' }}
                    >
                      {s.label} ({s.handle})
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
