import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Droplets,
  Globe,
  Leaf,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Star,
  Truck,
} from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import BundleCard from '../components/BundleCard';
import BrandLogo from '../components/BrandLogo';
import { PRODUCTS } from '../data/products';
import { BUNDLE_OPTIONS } from '../data/bundles';
import { OIL_INGREDIENTS, SHAMPOO_INGREDIENTS } from '../data/ingredients';
import { FAQS, TESTIMONIALS } from '../data/testimonialsAndFaq';
import { PRICING_CONFIG } from '../config/pricingConfig';
import { useCart } from '../context/CartContext';
import zarifDuoImg from '../assets/images/zarif-duo.png';

export default function Home() {
  const { addItem, formatPrice } = useCart();
  const navigate = useNavigate();

  // Interactive Featured Product Spotlight state (Ostruce-inspired homepage buy-box)
  const [featuredId, setFeaturedId] = useState(PRODUCTS[0].id);
  const featuredProduct = PRODUCTS.find((p) => p.id === featuredId) || PRODUCTS[0];

  // Herbal Ingredients interactive tab
  const [ingredientTab, setIngredientTab] = useState('oil');

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState(0);

  // Newsletter frontend state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 3. Animated Hero Carousel */}
      <HeroCarousel />

      {/* Subtle Trust Strip */}
      <div className="trust-strip" aria-label="Brand Assurances">
        <div className="container trust-strip-grid">
          <div className="trust-strip-item">
            <Leaf size={17} color="#A6532D" aria-hidden="true" />
            <span>Botanical Infusions</span>
          </div>
          <div className="trust-strip-item">
            <SprayCan size={17} color="#A6532D" aria-hidden="true" />
            <span>Liquid Spray Shampoo</span>
          </div>
          <div className="trust-strip-item">
            <Truck size={17} color="#A6532D" aria-hidden="true" />
            <span>Cash on Delivery (PK)</span>
          </div>
          <div className="trust-strip-item">
            <ShieldCheck size={17} color="#A6532D" aria-hidden="true" />
            <span>Authentic Packaging</span>
          </div>
          <div className="trust-strip-item">
            <Globe size={17} color="#A6532D" aria-hidden="true" />
            <span>UAE &amp; Global Ready</span>
          </div>
        </div>
      </div>

      {/* 4. Featured Products Spotlight (Ostruce-inspired inline Flagship Selector) */}
      <section className="section section-cream" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Signature Ritual
              </span>
              <h2 id="featured-heading" className="section-title">
                Featured Formulations
              </h2>
              <p className="section-lead">
                Switch between our two signature creations to explore ingredients, size, and
                add directly to your bag.
              </p>
            </div>
            <div className="tab-switcher" role="tablist" aria-label="Select Featured Product">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  role="tab"
                  aria-selected={prod.id === featuredProduct.id}
                  className={`tab-btn ${prod.id === featuredProduct.id ? 'active' : ''}`}
                  onClick={() => setFeaturedId(prod.id)}
                >
                  {prod.name} ({prod.size})
                </button>
              ))}
            </div>
          </div>

          <div className="featured-spotlight">
            <div className="featured-media-box">
              <img
                src={featuredProduct.image}
                alt={`${featuredProduct.name} ${featuredProduct.size}`}
              />
            </div>

            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '10px',
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#A6532D" color="#A6532D" aria-hidden="true" />
                ))}
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mocha-brown)' }}>
                  ZARIF Signature Selection
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.9rem, 3vw, 2.5rem)',
                  margin: '0 0 6px',
                }}
              >
                {featuredProduct.name} — {featuredProduct.size}
              </h3>
              <p style={{ color: 'var(--burnt-amber)', fontWeight: 600, margin: '0 0 14px' }}>
                {featuredProduct.subtitle}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--deep-brown)' }}>
                  {formatPrice(featuredProduct.pricePKR)}
                </span>
                {PRICING_CONFIG.isPlaceholderPricing && (
                  <span className="placeholder-pill">Placeholder Price · Editable</span>
                )}
              </div>

              <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
                {featuredProduct.fullDescription}
              </p>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 24px',
                  display: 'grid',
                  gap: '9px',
                }}
              >
                {featuredProduct.highlights.slice(0, 4).map((hl) => (
                  <li
                    key={hl}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '9px',
                      fontSize: '0.92rem',
                    }}
                  >
                    <Check size={16} color="#A6532D" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    addItem({ id: featuredProduct.id, type: 'product', quantity: 1 }, true)
                  }
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    addItem({ id: featuredProduct.id, type: 'product', quantity: 1 }, false);
                    navigate('/checkout');
                  }}
                >
                  Buy Now
                </button>
                <Link to={`/products/${featuredProduct.slug}`} className="btn btn-outline">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Products Section */}
      <section className="section section-light" aria-labelledby="our-products-heading">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">
              <Droplets size={14} aria-hidden="true" />
              The Collection
            </span>
            <h2 id="our-products-heading" className="section-title">
              Our Products
            </h2>
            <p className="section-lead">
              Two purpose-built botanical essentials housed in signature black bottles with
              maroon labels and gold accents.
            </p>
          </div>

          <div className="grid-2">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Best Seller Bundle Section */}
      <section className="section section-cream" aria-labelledby="bundles-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">
                <Award size={14} aria-hidden="true" />
                Curated Ritual Sets
              </span>
              <h2 id="bundles-heading" className="section-title">
                Best Seller Bundle Offers
              </h2>
              <p className="section-lead">
                Save automatically when pairing our Herbal Hair Oil and Herbal Spray Shampoo.
              </p>
            </div>
            <Link to="/bundles" className="btn btn-outline">
              <span>Compare All Bundles</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {BUNDLE_OPTIONS.map((bundle) => (
              <BundleCard key={bundle.id} bundle={bundle} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose ZARIF */}
      <section className="section section-deep" aria-labelledby="why-zarif-heading">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">The ZARIF Standard</span>
            <h2 id="why-zarif-heading" className="section-title">
              Why Choose ZARIF
            </h2>
            <p className="section-lead">
              Thoughtful botanical purity crafted without exaggerated claims—honoring heritage
              ingredients and modern elegance.
            </p>
          </div>

          <div className="grid-4">
            {[
              {
                icon: Leaf,
                title: 'Verified Botanical Craft',
                text: 'Every herb in our oil and spray shampoo is transparently listed, steeped with patience and respect for tradition.',
              },
              {
                icon: SprayCan,
                title: 'True Liquid Spray Format',
                text: 'Our 250 ML Herbal Spray Shampoo mists smoothly onto the scalp instead of clumping like heavy gel shampoos.',
              },
              {
                icon: ShieldCheck,
                title: 'Honest Beauty Promise',
                text: 'We focus on genuine nourishment, conditioning, softness, and scalp comfort—never unrealistic medical guarantees.',
              },
              {
                icon: Globe,
                title: 'Pakistan to Global Luxury',
                text: 'Born for households across Pakistan with Cash on Delivery, designed cleanly for expansion into Dubai & UAE.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(216,185,137,0.28)',
                    borderRadius: '14px',
                    padding: '26px',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'rgba(216,185,137,0.16)',
                      color: '#D8B989',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.42rem',
                      margin: '0 0 8px',
                      color: '#F5EBDD',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(245,235,221,0.82)' }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Herbal Ingredients Section */}
      <section id="ingredients" className="section section-light" aria-labelledby="ingredients-heading">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">
              <Leaf size={14} aria-hidden="true" />
              Botanical Transparency
            </span>
            <h2 id="ingredients-heading" className="section-title">
              Herbal Ingredients
            </h2>
            <p className="section-lead" style={{ marginBottom: '24px' }}>
              Explore the verified herbs, carrier oils, and liquid botanical elements inside each
              ZARIF bottle.
            </p>

            <div className="tab-switcher" role="tablist" aria-label="Ingredient Formula Tabs">
              <button
                type="button"
                role="tab"
                aria-selected={ingredientTab === 'oil'}
                className={`tab-btn ${ingredientTab === 'oil' ? 'active' : ''}`}
                onClick={() => setIngredientTab('oil')}
              >
                Herbal Hair Oil (100 ML)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={ingredientTab === 'shampoo'}
                className={`tab-btn ${ingredientTab === 'shampoo' ? 'active' : ''}`}
                onClick={() => setIngredientTab('shampoo')}
              >
                Herbal Spray Shampoo (250 ML)
              </button>
            </div>
          </div>

          {ingredientTab === 'oil' ? (
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  marginBottom: '16px',
                  color: 'var(--mocha-brown)',
                }}
              >
                Carrier Oils, Vitamin E &amp; Tea Tree Essential Oil
              </h3>
              <div className="grid-3" style={{ marginBottom: '34px' }}>
                {OIL_INGREDIENTS.carrierOils.map((ing) => (
                  <div key={ing.name} className="ingredient-card">
                    <div className="ingredient-icon-wrap">
                      <Droplets size={18} aria-hidden="true" />
                    </div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>{ing.name}</h4>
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
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  marginBottom: '16px',
                  color: 'var(--mocha-brown)',
                }}
              >
                13 Infused Herbal Botanicals
              </h3>
              <div className="grid-4">
                {OIL_INGREDIENTS.herbalBotanicals.map((ing) => (
                  <div key={ing.name} className="ingredient-card">
                    <div className="ingredient-icon-wrap">
                      <Leaf size={17} aria-hidden="true" />
                    </div>
                    <h4 style={{ margin: '0 0 6px', fontSize: '1rem' }}>{ing.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  marginBottom: '16px',
                  color: 'var(--mocha-brown)',
                }}
              >
                Verified Botanical Infusions
              </h3>
              <div className="grid-4" style={{ marginBottom: '34px' }}>
                {SHAMPOO_INGREDIENTS.verifiedBotanicals.map((ing) => (
                  <div key={ing.name} className="ingredient-card">
                    <div className="ingredient-icon-wrap">
                      <Leaf size={17} aria-hidden="true" />
                    </div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{ing.name}</h4>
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
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  marginBottom: '16px',
                  color: 'var(--mocha-brown)',
                }}
              >
                Liquid Mist Conditioning &amp; Aroma Elements
              </h3>
              <div className="grid-4">
                {SHAMPOO_INGREDIENTS.formulationElements.map((ing) => (
                  <div key={ing.name} className="ingredient-card">
                    <div className="ingredient-icon-wrap">
                      <SprayCan size={17} aria-hidden="true" />
                    </div>
                    <h4 style={{ margin: '0 0 6px', fontSize: '1rem' }}>{ing.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {ing.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. How to Use Section */}
      <section className="section section-amber" aria-labelledby="how-to-use-heading">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Three-Step Ritual</span>
            <h2 id="how-to-use-heading" className="section-title">
              How to Use ZARIF
            </h2>
            <p className="section-lead">
              A calm, purposeful routine uniting traditional herbal oiling with a modern liquid
              spray cleanse.
            </p>
          </div>

          <div className="grid-3">
            <div className="ritual-step">
              <div className="ritual-step-num">01</div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  margin: '0 0 10px',
                }}
              >
                Nourish with Herbal Hair Oil
              </h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '0.94rem' }}>
                Part dry hair into sections and apply ZARIF Herbal Hair Oil (100 ML) across the
                scalp and lengths. Massage slowly for 5–7 minutes and leave on for 1–3 hours or
                overnight.
              </p>
            </div>

            <div className="ritual-step">
              <div className="ritual-step-num">02</div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  margin: '0 0 10px',
                }}
              >
                Mist Liquid Spray Shampoo
              </h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '0.94rem' }}>
                Wet hair thoroughly with lukewarm water. Shake ZARIF Herbal Spray Shampoo (250 ML)
                and spray the fine liquid mist directly onto parted scalp sections.
              </p>
            </div>

            <div className="ritual-step">
              <div className="ritual-step-num">03</div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  margin: '0 0 10px',
                }}
              >
                Massage &amp; Rinse Clean
              </h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '0.94rem' }}>
                Work into a gentle, airy cleanse with your fingertips and rinse thoroughly. Towel
                dry softly to reveal calm, refreshed roots and luminous, manageable hair.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. About Our Brand */}
      <section className="section section-cream" aria-labelledby="about-brand-heading">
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
                alt="ZARIF Herbal Hair Oil and Herbal Spray Shampoo official packaging"
                style={{ borderRadius: '12px', width: '100%', height: 'auto' }}
                loading="lazy"
              />
            </div>

            <div>
              <div style={{ marginBottom: '14px' }}>
                <BrandLogo compact showSubtext={false} />
              </div>
              <span className="eyebrow">Our Heritage &amp; Vision</span>
              <h2 id="about-brand-heading" className="section-title">
                Rooted in Heritage, Refined for Modern Luxury
              </h2>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '16px' }}>
                ZARIF was created to elevate South Asian herbal hair care into an intentional,
                international-grade daily ritual. Inspired by timeless botanical infusions and
                packaged in signature black vessels with maroon and champagne-gold accents, every
                detail honors authenticity.
              </p>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '26px' }}>
                Launching first across Pakistan with accessible Cash on Delivery, ZARIF is built
                with international readiness for our upcoming expansion into Dubai, the United
                Arab Emirates, and homes worldwide.
              </p>
              <Link to="/about" className="btn btn-primary">
                <span>Discover Our Story</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Customer Testimonials */}
      <section className="section section-light" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Community Voices</span>
            <h2 id="testimonials-heading" className="section-title">
              Loved Across Rituals
            </h2>
            <p className="section-lead">
              Early feedback highlighting sensory elegance, softness, shine, and ease of use.
            </p>
          </div>

          <div className="grid-4">
            {TESTIMONIALS.map((rev) => (
              <article
                key={rev.id}
                style={{
                  background: 'var(--grad-cream-champagne)',
                  border: '1px solid var(--border-gold)',
                  borderRadius: '14px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', gap: '3px', marginBottom: '12px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#A6532D" color="#A6532D" aria-hidden="true" />
                  ))}
                </div>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--deep-brown)',
                    margin: '0 0 18px',
                    flex: 1,
                  }}
                >
                  “{rev.quote}”
                </p>
                <div
                  style={{
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-gold)',
                    fontSize: '0.82rem',
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--deep-brown)' }}>
                    {rev.name}
                  </strong>
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {rev.city} · {rev.product}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section className="section section-cream" aria-labelledby="faq-heading">
        <div className="container">
          <div className="grid-2" style={{ gap: '48px', alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Questions Answered</span>
              <h2 id="faq-heading" className="section-title">
                Frequently Asked Questions
              </h2>
              <p className="section-lead" style={{ marginBottom: '22px' }}>
                Everything you need to know about our Herbal Hair Oil, Liquid Spray Shampoo,
                bundles, and delivery regions.
              </p>
              <Link to="/contact" className="btn btn-outline">
                Have Another Question? Contact Us
              </Link>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={19}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 13. Newsletter Subscription UI */}
      <section className="section section-deep" aria-labelledby="newsletter-heading">
        <div className="container">
          <div
            style={{
              maxWidth: '680px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <span className="eyebrow">
              <Mail size={14} aria-hidden="true" />
              The ZARIF Journal
            </span>
            <h2 id="newsletter-heading" className="section-title">
              Join Our Inner Circle
            </h2>
            <p className="section-lead" style={{ margin: '0 auto 28px' }}>
              Receive seasonal herbal hair care notes, launch announcements for Dubai &amp; UAE,
              and early access to curated bundles.
            </p>

            {newsletterSubmitted ? (
              <div
                role="status"
                style={{
                  background: 'rgba(216, 185, 137, 0.16)',
                  border: '1px solid var(--champagne-gold)',
                  borderRadius: '10px',
                  padding: '16px 20px',
                  color: 'var(--champagne-gold)',
                  fontWeight: 600,
                }}
              >
                Thank you for joining the ZARIF preview list. Newsletter integration will connect
                at production launch.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                style={{
                  display: 'flex',
                  gap: '10px',
                  maxWidth: '500px',
                  margin: '0 auto',
                  flexWrap: 'wrap',
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="form-input"
                  style={{ flex: '1 1 240px' }}
                />
                <button type="submit" className="btn btn-gold">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
