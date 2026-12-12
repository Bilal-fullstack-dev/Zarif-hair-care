import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Leaf, Pause, Play, Sparkles, Star } from 'lucide-react';
import herbalOilImg from '../assets/images/herbal-hair-oil.png';
import herbalShampooImg from '../assets/images/herbal-spray-shampoo.png';
import zarifDuoImg from '../assets/images/zarif-duo.png';

const HERO_SLIDES = [
  {
    id: 'oil-slide',
    bgClass: 'hero-bg-oil',
    themeClass: 'hero-dark-theme',
    badge: '100 ML · 13 Infused Botanicals',
    headline: 'Nourish Your Hair, Naturally.',
    subcopy:
      'Discover a thoughtful herbal hair care ritual inspired by botanical ingredients.',
    ctaLabel: 'Shop Herbal Hair Oil',
    ctaTo: '/products/herbal-hair-oil',
    secondaryLabel: 'Explore Bundles',
    secondaryTo: '/bundles',
    image: herbalOilImg,
    imageAlt: 'ZARIF Herbal Hair Oil 100 ML dark bottle with gold cap',
    floatingLabel: 'Herbal Hair Oil',
    floatingDetail: '100 ML · Mustard, Coconut, Sesame & Castor Base',
    highlights: ['13 Traditional Herbs', 'Vitamin E & Tea Tree', 'Deep Conditioning Feel'],
  },
  {
    id: 'shampoo-slide',
    bgClass: 'hero-bg-shampoo',
    themeClass: 'hero-light-theme',
    badge: '250 ML · Liquid Spray Format',
    headline: 'Refresh Your Scalp. Elevate Your Hair Care.',
    subcopy:
      'A refreshing liquid herbal spray shampoo infused with Amla, Reetha, Shikakai, Neem, Rice Water, and calming Lavender.',
    ctaLabel: 'Explore Herbal Shampoo',
    ctaTo: '/products/herbal-spray-shampoo',
    secondaryLabel: 'View All Products',
    secondaryTo: '/products',
    image: herbalShampooImg,
    imageAlt: 'ZARIF Herbal Spray Shampoo 250 ML black spray bottle with gold collar',
    floatingLabel: 'Herbal Spray Shampoo',
    floatingDetail: '250 ML · Fine Liquid Mist Cleanser',
    highlights: ['Targeted Mist Application', 'Light & Residue-Free', 'Infused with Rice Water'],
  },
  {
    id: 'bundle-slide',
    bgClass: 'hero-bg-bundle',
    themeClass: 'hero-dark-theme',
    badge: 'Best Seller Ritual Duo',
    headline: 'Your Complete Herbal Hair Care Ritual.',
    subcopy:
      'Combine our nourishing Herbal Hair Oil and refreshing Liquid Herbal Spray Shampoo in value-crafted sets.',
    ctaLabel: 'Shop Best Seller Bundle',
    ctaTo: '/bundles',
    secondaryLabel: 'See Ingredients',
    secondaryTo: '/#ingredients',
    image: zarifDuoImg,
    imageAlt: 'ZARIF Herbal Hair Oil and Herbal Spray Shampoo collection together',
    floatingLabel: 'Complete Hair Care Combo',
    floatingDetail: 'Best Seller · Save on Ritual Bundles',
    highlights: ['Oil + Spray Shampoo Pair', 'Cash on Delivery (PK)', 'Dubai & Global Ready'],
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const current = HERO_SLIDES[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className={`hero-section ${current.themeClass}`}
      aria-roledescription="carousel"
      aria-label="ZARIF Featured Collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Animated layered background slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-slide-bg ${slide.bgClass} ${idx === activeIndex ? 'active' : ''}`}
          aria-hidden="true"
        >
          <div
            className="hero-ambient-orb"
            style={{
              width: '420px',
              height: '420px',
              top: '-120px',
              right: '6%',
              background:
                slide.themeClass === 'hero-light-theme'
                  ? 'rgba(216, 185, 137, 0.45)'
                  : 'rgba(166, 83, 45, 0.38)',
            }}
          />
          <div
            className="hero-ambient-orb"
            style={{
              width: '320px',
              height: '320px',
              bottom: '-100px',
              left: '-60px',
              background: 'rgba(216, 185, 137, 0.24)',
            }}
          />
        </div>
      ))}

      <div className="container hero-grid">
        <div key={`content-${current.id}`} className="hero-content">
          <div className="hero-trust-pill">
            <Sparkles size={14} aria-hidden="true" />
            <span>{current.badge}</span>
          </div>

          <h1 className="hero-headline">{current.headline}</h1>
          <p className="hero-subcopy">{current.subcopy}</p>

          <div className="hero-cta-row">
            <Link
              to={current.ctaTo}
              className={`btn ${
                current.themeClass === 'hero-light-theme' ? 'btn-primary' : 'btn-gold'
              }`}
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to={current.secondaryTo}
              className={`btn ${
                current.themeClass === 'hero-light-theme'
                  ? 'btn-outline'
                  : 'btn-outline-light'
              }`}
            >
              {current.secondaryLabel}
            </Link>
          </div>

          <div className="hero-highlights">
            {current.highlights.map((item) => (
              <span key={item} className="hero-highlight-item">
                <Leaf
                  size={15}
                  color={
                    current.themeClass === 'hero-light-theme' ? '#A6532D' : '#D8B989'
                  }
                  aria-hidden="true"
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        <div key={`visual-${current.id}`} className="hero-visual-stage">
          <div className="hero-pedestal-ring" aria-hidden="true" />
          <div className="hero-product-frame">
            <img
              src={current.image}
              alt={current.imageAlt}
              className="hero-product-img"
            />
          </div>
          <div className="hero-floating-tag">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Star size={12} fill="#D8B989" color="#D8B989" aria-hidden="true" />
              {current.floatingLabel}
            </span>
            <strong>{current.floatingDetail}</strong>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="hero-controls">
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div className="hero-dots" role="tablist" aria-label="Choose Hero Slide">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}: ${slide.floatingLabel}`}
                className={`hero-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={goPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={goNext}
              aria-label="Next slide"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
