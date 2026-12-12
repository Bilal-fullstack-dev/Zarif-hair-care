import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import zarifDuoImg from '../assets/images/zarif-duo.png';

export default function About() {
  return (
    <>
      <section className="section section-deep" style={{ padding: '68px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <BrandLogo />
          </div>
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Our Brand Philosophy
          </span>
          <h1 className="section-title">Crafted for Timeless Botanical Hair Care</h1>
          <p className="section-lead" style={{ margin: '0 auto' }}>
            ZARIF brings South Asian herbal wisdom into an international, modern personal care
            ritual—uniting authentic ingredients with refined design.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '48px' }}>
            <div
              style={{
                background: 'var(--deep-brown)',
                padding: '22px',
                borderRadius: '18px',
                border: '1px solid rgba(216,185,137,0.45)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <img
                src={zarifDuoImg}
                alt="ZARIF Herbal Hair Oil and Herbal Spray Shampoo packaging"
                style={{ borderRadius: '12px', width: '100%', height: 'auto' }}
              />
            </div>

            <div>
              <span className="eyebrow">Origin &amp; Craft</span>
              <h2 className="section-title">Where Tradition Meets Intentional Design</h2>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '16px' }}>
                Every detail of ZARIF—from our black protective vessels and deep maroon labels to
                the champagne-gold Arabic calligraphic crest—reflects a dedication to quiet luxury
                and trustworthy formulation.
              </p>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
                We launch in Pakistan with two hero essentials: our 100 ML Herbal Hair Oil steeped
                with 13 traditional herbs and 4 carrier oils, and our 250 ML Liquid Herbal Spray
                Shampoo crafted for fine, root-level mist cleansing.
              </p>

              <div style={{ display: 'grid', gap: '12px', marginBottom: '26px' }}>
                {[
                  {
                    icon: Leaf,
                    text: 'Transparent botanical ingredient storytelling without exaggerated claims.',
                  },
                  {
                    icon: ShieldCheck,
                    text: 'Confidentiality of proprietary manufacturing ratios while honoring every herb inside.',
                  },
                  {
                    icon: Globe,
                    text: 'Built for Pakistan today, expanding to Dubai, UAE, and global markets tomorrow.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.94rem' }}
                    >
                      <Icon size={18} color="#A6532D" aria-hidden="true" />
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-primary">
                  <span>Explore Our Products</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/bundles" className="btn btn-outline">
                  Shop Ritual Bundles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
