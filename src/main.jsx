import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const products = [
  {
    name: 'The Villain Archive',
    price: '$19',
    audience: 'For authors writing magnetic antagonists, antiheroes, and morally gray casts.',
    description:
      'A sinister character-building system that helps you craft villains readers understand, fear, and secretly defend.',
    features: [
      'Morally gray trait bank',
      'Villain wound and motive worksheet',
      'Redemption, corruption, and obsession arc prompts',
      'Reader-bait dialogue and scene starter prompts',
    ],
    checkoutUrl: '#checkout-note',
  },
  {
    name: 'The BookTok Seduction Kit',
    price: '$29',
    audience: 'For indie authors and bookish creators who want faceless promotional content.',
    description:
      'A darkly elegant launch kit for turning tropes, quotes, aesthetics, and emotional hooks into scroll-stopping slideshow posts.',
    features: [
      '30 slideshow hook formulas',
      'BookTok caption and CTA bank',
      'Trope-to-post content map',
      '7-day faceless launch calendar',
    ],
    checkoutUrl: '#checkout-note',
  },
  {
    name: 'The Reader Obsession Journal',
    price: '$14',
    audience: 'For readers, reviewers, book clubs, and collectors of fictional chaos.',
    description:
      'A lush reading journal designed to track favorites, ratings, quotes, ships, tropes, and the books that ruin you beautifully.',
    features: [
      'Reading tracker and rating pages',
      'Favorite quotes and scenes logs',
      'Trope, spice, mood, and character indexes',
      'Monthly wrap-up and TBR planning pages',
    ],
    checkoutUrl: '#checkout-note',
  },
  {
    name: 'The Fantasy World Bible',
    price: '$24',
    audience: 'For fantasy writers building kingdoms, magic systems, cultures, and lore.',
    description:
      'A practical worldbuilding vault that keeps your fictional realm coherent, atmospheric, and easy to reference while drafting.',
    features: [
      'Magic system framework',
      'Kingdom, court, and faction profiles',
      'Religion, myth, and forbidden lore prompts',
      'Map notes, timeline, and glossary pages',
    ],
    checkoutUrl: '#checkout-note',
  },
  {
    name: 'Luxury Gothic Creator Bundle',
    price: '$39',
    audience: 'For authors and bookish brands that want a premium dark-aesthetic content library.',
    description:
      'A coordinated suite of gothic Canva-style social templates for launches, teasers, reader magnets, and shop promotions.',
    features: [
      'Editable gothic post and story layouts',
      'Launch countdown and testimonial templates',
      'Quote, trope, and character reveal designs',
      'Bonus brand palette and font pairing guide',
    ],
    checkoutUrl: '#checkout-note',
  },
];

const strategies = [
  {
    title: 'Pinterest Strategy',
    copy: 'Publish evergreen pins for “fantasy character template,” “reading journal printable,” and “BookTok marketing ideas.” Use vertical mockups, keyword-rich titles, and direct links to the shop or freebie.',
  },
  {
    title: 'TikTok Slideshow Strategy',
    copy: 'Post faceless slideshows with dark backgrounds, trope hooks, quote-style overlays, and product sneak peeks. Lead with curiosity, then invite viewers to download the free morally gray traits guide.',
  },
  {
    title: 'Instagram Repurposing Strategy',
    copy: 'Turn every TikTok slideshow into carousel posts, Reels covers, Stories, and Highlights. Keep a private, premium feed: no selfies required, only templates, mockups, and atmospheric copy.',
  },
  {
    title: 'Email Funnel Sequence',
    copy: 'Deliver the freebie, deepen trust with writing prompts, show the villain template in action, introduce social proof, then offer The Villain Archive as the natural next step.',
  },
  {
    title: '90-Day Timeline',
    copy: 'Days 1–30 build the freebie and flagship product. Days 31–60 publish daily short-form content and weekly pins. Days 61–90 bundle products, optimize emails, and test seasonal campaigns.',
  },
];

function Nav() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" aria-label="The Forbidden Vault home">
        <span className="sigil" aria-hidden="true">◆</span>
        The Forbidden Vault
      </a>
      <nav aria-label="Primary navigation">
        <a href="#shop">Shop</a>
        <a href="#freebie">Freebie</a>
        <a href="#strategy">Strategy</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow">Private digital tools for dangerous stories</p>
        <h1>Unlock gothic templates for authors, readers, and bookish creators.</h1>
        <p className="hero-subheadline">
          The Forbidden Vault is a faceless digital product brand for indie authors and readers who love dark aesthetics, morally gray characters, rich fantasy worlds, and practical creative systems.
        </p>
        <div className="button-row">
          <a className="button button-primary" href="#shop">Shop the Vault</a>
          <a className="button button-secondary" href="#freebie">Get the Freebie</a>
        </div>
        <p className="for-whom">
          Built for fantasy writers, romance authors, BookTok marketers, reviewers, journal lovers, and creators who want premium resources without influencer-style branding.
        </p>
      </div>
      <div className="vault-card" aria-label="Brand preview card">
        <span className="vault-icon" aria-hidden="true">✦</span>
        <h2>Inside the Vault</h2>
        <ul>
          <li>Writer templates</li>
          <li>Reader journals</li>
          <li>BookTok marketing kits</li>
          <li>Fantasy worldbuilding tools</li>
          <li>Gothic social templates</li>
        </ul>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-topline">
        <p className="audience">{product.audience}</p>
        <p className="price">{product.price}</p>
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <h4>Included inside</h4>
      <ul>
        {product.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {/* Replace the placeholder href below with your real Payhip or Ko-fi checkout link. */}
      <a className="button button-card" href={product.checkoutUrl} aria-label={`Buy ${product.name}`}>
        Add to Vault
      </a>
    </article>
  );
}

function Shop() {
  return (
    <section id="shop" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Product Shop</p>
        <h2>Digital products with dark polish and practical purpose.</h2>
        <p>Edit product names, prices, copy, features, and checkout links from the single products array in <code>src/main.jsx</code>.</p>
        <p id="checkout-note" className="checkout-note">Checkout buttons currently point here as safe placeholders. Replace each <code>checkoutUrl</code> with your live Payhip or Ko-fi checkout link before launch.</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}

function Freebie() {
  return (
    <section id="freebie" className="freebie section-shell">
      <div>
        <p className="eyebrow">Free Vault Key</p>
        <h2>50 Morally Gray Character Traits Readers Secretly Love</h2>
        <p>
          Use this free guide to build complicated characters with seductive flaws, believable motives, and the kind of darkness readers discuss long after the final chapter.
        </p>
        <p>
          It naturally leads into <strong>The Villain Archive</strong>, the complete template system for building unforgettable antagonists and antiheroes.
        </p>
      </div>
      <form className="signup-form" aria-label="Email signup placeholder">
        <label htmlFor="email">Enter your email to request the freebie</label>
        <div className="input-row">
          <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
          <button type="button" className="button button-primary">Unlock Freebie</button>
        </div>
        <p className="form-note">Placeholder only: connect this form to a free email tool later, or replace the button with your preferred signup link.</p>
      </form>
    </section>
  );
}

function Strategy() {
  return (
    <section id="strategy" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Launch Strategy</p>
        <h2>A concise 90-day plan for a faceless digital product business.</h2>
      </div>
      <div className="strategy-grid">
        {strategies.map((strategy) => (
          <article className="strategy-card" key={strategy.title}>
            <h3>{strategy.title}</h3>
            <p>{strategy.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about section-shell">
      <div className="section-heading">
        <p className="eyebrow">About the Vault</p>
        <h2>A private, faceless archive for the bookishly obsessed.</h2>
      </div>
      <p>
        The Forbidden Vault exists for authors and readers who love dangerous stories, dark aesthetics, and tools that actually help. No personal photos, no influencer performance, no expensive tech stack—just polished digital resources that feel premium, mysterious, and immediately useful.
      </p>
      <p>
        Every product is designed to help you plan better stories, create atmospheric content, organize your reading life, and sell bookish digital goods with confidence.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-brand">The Forbidden Vault</p>
        <p>Privacy-first note: this static demo collects no data and uses no backend. Connect only the tools you trust.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#shop">Shop</a>
        <a href="#freebie">Freebie</a>
        <a href="mailto:hello@example.com">Contact</a>
        <a href="#terms">Terms</a>
      </nav>
    </footer>
  );
}

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Shop />
        <Freebie />
        <Strategy />
        <About />
        <section id="terms" className="terms-note section-shell" aria-label="Terms placeholder">
          <p className="eyebrow">Terms Placeholder</p>
          <p>Add your digital product terms, refund policy, licensing language, and shop policies here before launch.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
