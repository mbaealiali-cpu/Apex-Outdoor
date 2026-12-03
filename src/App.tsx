import { useEffect, useState } from 'react';
import logoImg from '@/imports/PHOTO-2026-08-26-23-31-47.jpg';
import yetiBootImg from '@/imports/yeti-av-cizmesi.jpg';

const products = [
  {
    id: 1,
    name: 'Yeti Classic Av Çizmesi',
    price: 1249,
    category: 'Giyim',
    badge: 'ÇOK SATAN',
    img: yetiBootImg,
    desc: 'Soğuk hava koşulları için sıcak tutan, çıkarılabilir keçeli av çizmesi.',
  },
  {
    id: 2,
    name: 'Pro Hunter Bileşik Yay',
    price: 589,
    category: 'Okçuluk',
    badge: 'YENİ',
    img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&auto=format',
    desc: '70 libre çekim gücü, 25–31 inç ayarlanabilir.',
  },
  {
    id: 3,
    name: 'Dürbün 4-16x50 Kapsam',
    price: 379,
    category: 'Optik',
    badge: null,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format',
    desc: 'Çok katmanlı cam, kırmızı/yeşil aydınlatmalı retikül.',
  },
  {
    id: 4,
    name: 'Boreal Kamuflaj Ceketi',
    price: 189,
    category: 'Giyim',
    badge: null,
    img: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=400&fit=crop&auto=format',
    desc: 'Gore-Tex su geçirmez, orman kamuflaj deseni.',
  },
  {
    id: 5,
    name: 'Dövme Çelik Av Bıçağı',
    price: 149,
    category: 'Bıçaklar',
    badge: 'İNDİRİM',
    img: 'https://images.unsplash.com/photo-1585759372419-d2b2f7f23d84?w=600&h=400&fit=crop&auto=format',
    desc: '15 cm paslanmaz çelik bıçak, geyik boynuzu sap.',
  },
  {
    id: 6,
    name: 'Elite Geyik Çağırma Düdüğü',
    price: 89,
    category: 'Aksesuarlar',
    badge: null,
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&auto=format',
    desc: 'Otantik ses, 2 km\'ye kadar menzil.',
  },
];

const categories = [
  { name: 'Ateşli Silahlar', icon: '🎯', count: 48 },
  { name: 'Okçuluk', icon: '🏹', count: 32 },
  { name: 'Optik', icon: '🔭', count: 25 },
  { name: 'Giyim', icon: '🧥', count: 67 },
  { name: 'Bıçaklar', icon: '🗡️', count: 41 },
  { name: 'Aksesuarlar', icon: '🎒', count: 93 },
];

const categoryShowcase = [
  {
    name: 'Ateşli Silahlar',
    count: 48,
    image: 'https://images.unsplash.com/photo-1644433583285-e24a227c48f7?w=900&h=900&fit=crop&auto=format',
  },
  {
    name: 'Okçuluk',
    count: 32,
    image: 'https://images.unsplash.com/photo-1764526481731-0258f3ec9a53?w=900&h=900&fit=crop&auto=format',
  },
  {
    name: 'Optik',
    count: 25,
    image: 'https://images.unsplash.com/photo-1770991894714-9513de87ffb1?w=900&h=900&fit=crop&auto=format',
  },
  {
    name: 'Giyim',
    count: 67,
    image: yetiBootImg,
  },
  {
    name: 'Bıçaklar',
    count: 41,
    image: 'https://images.unsplash.com/photo-1778748945696-3df5a243cc88?w=900&h=900&fit=crop&auto=format',
  },
  {
    name: 'Aksesuarlar',
    count: 93,
    image: 'https://images.unsplash.com/photo-1476979735039-2fdea9e9e407?w=900&h=900&fit=crop&auto=format',
  },
];

const heroBackgrounds = [
  'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=900&h=1200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1675702662605-57e37a8cb2c3?w=900&h=1200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1632307941173-5d541ea1d940?w=900&h=1200&fit=crop&auto=format',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [heroBackgroundIndex, setHeroBackgroundIndex] = useState(0);
  const [categoryShowcaseIndex, setCategoryShowcaseIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroBackgroundIndex(current => (current + 1) % heroBackgrounds.length);
    }, 20000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCategoryShowcaseIndex(current => (current + 1) % categoryShowcase.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const allCategories = ['Tümü', ...categories.map(c => c.name)];
  const filtered = activeCategory === 'Tümü'
    ? products
    : products.filter(p => p.category === activeCategory);

  const addToCart = (id: number) => {
    setCartCount(c => c + 1);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const selectHeroCategory = (category: string) => {
    setActiveCategory(category);
    window.requestAnimationFrame(() => {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#1a1c0f', color: '#e8dfc8' }}>

      {/* NAV */}
      <nav style={{ backgroundColor: '#0e0f08', borderBottom: '1px solid #3d4220' }}
        className="sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Apex Av Outdoor logosu" className="h-10 w-10 object-contain rounded" />
            <div>
              <div style={{ fontFamily: 'Oswald, sans-serif', color: '#c8a84b', letterSpacing: '0.12em', fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase' }}>
                Apex Av Outdoor
              </div>
              <div style={{ fontSize: '0.62rem', color: '#9a9070', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Av Ekipmanları
              </div>
            </div>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex flex-row items-center gap-8">
            {['Mağaza', 'Kategoriler', 'Kampanyalar', 'Hakkımızda', 'İletişim'].map(l => {
              const linkStyle = {
                fontFamily: 'Oswald, sans-serif',
                letterSpacing: '0.1em',
                fontSize: '0.85rem',
                textTransform: 'uppercase' as const,
                color: '#9a9070',
                transition: 'color 0.2s',
              };

              if (l === 'İletişim') {
                return (
                  <div key={l} style={{ position: 'relative' }}>
                    <button
                      type="button"
                      onClick={() => setContactOpen(open => !open)}
                      aria-expanded={contactOpen}
                      style={{ ...linkStyle, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                    >
                      {l}
                    </button>
                    {contactOpen && (
                      <div style={{
                        position: 'absolute',
                        top: 'calc(100% + 18px)',
                        right: 0,
                        width: '250px',
                        padding: '18px',
                        backgroundColor: '#0e0f08',
                        border: '1px solid #3d4220',
                        boxShadow: '0 18px 40px rgba(0, 0, 0, 0.4)',
                      }}>
                        <a href="tel:+905303496817" style={{ display: 'block', color: '#e8dfc8', textDecoration: 'none', marginBottom: '14px' }}>
                          <span style={{ display: 'block', color: '#c8a84b', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Telefon</span>
                          +90 530 349 68 17
                        </a>
                        <a href="mailto:apexavautdoor@gmail.com" style={{ display: 'block', color: '#e8dfc8', textDecoration: 'none' }}>
                          <span style={{ display: 'block', color: '#c8a84b', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>E-posta</span>
                          apexavautdoor@gmail.com
                        </a>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a key={l} href="#" style={{
                  ...linkStyle,
                  ...(l === 'Mağaza' || l === 'Kategoriler'
                    ? { borderWidth: '0px', borderStyle: 'none' }
                    : {}),
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#c8a84b')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#9a9070')}>
                  {l}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button style={{ background: 'none', border: 'none', color: '#9a9070', fontSize: '1.2rem', cursor: 'pointer' }} title="Ara">🔍</button>
            <button
              style={{ position: 'relative', background: 'none', border: 'none', color: '#e8dfc8', fontSize: '1.2rem', cursor: 'pointer' }}
              title="Sepet">
              🛒
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: '-6px', right: '-8px',
                  backgroundColor: '#8b2e0a', color: '#fff',
                  borderRadius: '50%', width: '18px', height: '18px',
                  fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Oswald, sans-serif', fontWeight: 700,
                }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden" style={{ background: 'none', border: 'none', color: '#e8dfc8', fontSize: '1.4rem', cursor: 'pointer' }}
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ backgroundColor: '#0e0f08', borderTop: '1px solid #3d4220' }} className="md:hidden px-4 pb-4 flex flex-col gap-4 pt-4">
            {['Mağaza', 'Kategoriler', 'Kampanyalar', 'Hakkımızda', 'İletişim'].map(l => (
              <a key={l} href={l === 'İletişim' ? '#contact' : '#'} onClick={() => setMenuOpen(false)}
                style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9a9070' }}>
                {l}
              </a>
            ))}
            <div style={{ borderTop: '1px solid #3d4220', paddingTop: '14px' }} className="flex flex-col gap-2">
              <a href="tel:+905303496817" style={{ color: '#e8dfc8', textDecoration: 'none', fontSize: '0.9rem' }}>+90 530 349 68 17</a>
              <a href="mailto:apexavautdoor@gmail.com" style={{ color: '#e8dfc8', textDecoration: 'none', fontSize: '0.9rem' }}>apexavautdoor@gmail.com</a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', overflow: 'hidden', minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
        <div className="absolute inset-0" aria-hidden="true">
          {heroBackgrounds.map((image, index) => (
            <div
              key={image}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: index === 1 ? 'center' : index === 0 ? '65% center' : '40% center',
                filter: 'brightness(0.48) saturate(0.65)',
                opacity: index === heroBackgroundIndex ? 1 : 0,
                transform: index === heroBackgroundIndex ? 'scale(1.02)' : 'scale(1.06)',
                transition: 'opacity 1.5s ease-in-out, transform 20s ease-out',
              }}
            />
          ))}
        </div>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(14,15,8,0.98) 0%, rgba(14,15,8,0.88) 40%, rgba(14,15,8,0.5) 72%, rgba(14,15,8,0.68) 100%)',
        }} />

        <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 grid md:grid-cols-[minmax(0,1fr)_360px] lg:grid-cols-[minmax(0,1fr)_440px] gap-12 lg:gap-[2cm] items-center w-full py-24">
          <div>
            <div style={{
              display: 'inline-block', border: '1px solid #c8a84b',
              color: '#c8a84b', fontFamily: 'Oswald, sans-serif',
              fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase',
              padding: '4px 14px', marginBottom: '24px',
            }}>
              Sonbahar 2026 Koleksiyonu
            </div>
            <h1 style={{
              fontFamily: 'Oswald, sans-serif', fontWeight: 700,
              fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 1.05,
              textTransform: 'uppercase', letterSpacing: '0.04em',
              color: '#e8dfc8', marginBottom: '24px',
            }}>
              Zafere Hazır<br />
              <span style={{ color: '#c8a84b' }}>Ekipmanlar</span>
            </h1>
            <p style={{ color: '#9a9070', lineHeight: 1.8, maxWidth: '440px', marginBottom: '36px', fontSize: '1.05rem' }}>
              Avcılar tarafından avcılar için seçilmiş premium av ekipmanları.
              Dağdan bataklığa — her arazi için sizi donatıyoruz.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                style={{
                  backgroundColor: '#c8a84b', color: '#0e0f08',
                  fontFamily: 'Oswald, sans-serif', letterSpacing: '0.15em',
                  textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600,
                  padding: '14px 36px', border: 'none', cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#dfc060')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#c8a84b')}>
                Mağazayı Keşfet
              </button>
              <button
                style={{
                  backgroundColor: 'transparent', color: '#e8dfc8',
                  fontFamily: 'Oswald, sans-serif', letterSpacing: '0.15em',
                  textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 500,
                  padding: '14px 36px', border: '1px solid #3d4220', cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#c8a84b')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#3d4220')}>
                Kampanyalar
              </button>
            </div>

            <div className="flex gap-10 mt-12 flex-wrap">
              {[['1.200+', 'Ürün'], ['18 Yıl', 'Deneyim'], ['4.9★', 'Memnuniyet']].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.6rem', color: '#c8a84b', fontWeight: 700 }}>{val}</div>
                  <div style={{ fontSize: '0.75rem', color: '#9a9070', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{lbl}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 max-w-xl">
              <div style={{
                color: '#c8a84b',
                fontFamily: 'Oswald, sans-serif',
                fontSize: '0.68rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}>
                Kategoriye Göre Keşfet
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => selectHeroCategory(category.name)}
                    style={{
                      backgroundColor: activeCategory === category.name ? '#c8a84b' : 'rgba(14, 15, 8, 0.68)',
                      border: `1px solid ${activeCategory === category.name ? '#c8a84b' : '#5a5f32'}`,
                      color: activeCategory === category.name ? '#0e0f08' : '#e8dfc8',
                      cursor: 'pointer',
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '0.7rem',
                      letterSpacing: '0.08em',
                      padding: '8px 13px',
                      textTransform: 'uppercase',
                      transition: 'background-color 0.2s, border-color 0.2s, color 0.2s',
                    }}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <button
              type="button"
              onClick={() => selectHeroCategory(categoryShowcase[categoryShowcaseIndex].name)}
              aria-label={`${categoryShowcase[categoryShowcaseIndex].name} kategorisini keşfet`}
              className="relative w-full max-w-[440px] aspect-square overflow-hidden text-left"
              style={{
                backgroundColor: '#242618',
                border: '1px solid #5a5f32',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {categoryShowcase.map((category, index) => (
                <div
                  key={category.name}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: categoryShowcaseIndex === index ? 1 : 0,
                    transform: categoryShowcaseIndex === index ? 'scale(1)' : 'scale(1.06)',
                    transition: 'opacity 0.9s ease-in-out, transform 5s ease-out',
                  }}
                >
                  <img
                    src={category.image}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: category.name === 'Giyim' ? 'contain' : 'cover',
                      backgroundColor: category.name === 'Giyim' ? '#f1f0eb' : '#242618',
                      filter: category.name === 'Giyim' ? 'saturate(0.85)' : 'brightness(0.78) saturate(0.8)',
                    }}
                  />
                </div>
              ))}

              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(14,15,8,0.08) 30%, rgba(14,15,8,0.94) 100%)',
              }} />
              <div style={{ position: 'absolute', top: '22px', left: '24px', color: '#c8a84b', fontFamily: 'Oswald, sans-serif', fontSize: '0.68rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
                Kategorileri Keşfet
              </div>
              <div style={{ position: 'absolute', left: '24px', right: '24px', bottom: '26px' }}>
                <div style={{ color: '#9a9070', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '5px' }}>
                  {categoryShowcase[categoryShowcaseIndex].count} ürün
                </div>
                <div style={{ color: '#e8dfc8', fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {categoryShowcase[categoryShowcaseIndex].name}
                </div>
              </div>
              <div className="absolute top-5 right-5 flex gap-1.5">
                {categoryShowcase.map((category, index) => (
                  <span
                    key={category.name}
                    style={{
                      width: categoryShowcaseIndex === index ? '22px' : '6px',
                      height: '3px',
                      backgroundColor: categoryShowcaseIndex === index ? '#c8a84b' : 'rgba(232,223,200,0.45)',
                      transition: 'width 0.3s, background-color 0.3s',
                    }}
                  />
                ))}
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* RIBBON */}
      <div style={{ backgroundColor: '#c8a84b', color: '#0e0f08', overflow: 'hidden', padding: '10px 0' }}>
        <div style={{ display: 'flex', gap: '60px', whiteSpace: 'nowrap' }} className="flex">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.78rem', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: 600 }}>
              ✦ 500₺ Üzeri Ücretsiz Kargo &nbsp; ✦ 30 Gün İade &nbsp; ✦ Üretici Garantisi &nbsp; ✦ Güvenli Ödeme
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div style={{ color: '#c8a84b', fontFamily: 'Oswald, sans-serif', fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '8px' }}>
              Keşfet
            </div>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Kategorilerimiz
            </h2>
          </div>
          <a href="#" style={{ color: '#c8a84b', fontFamily: 'Oswald, sans-serif', letterSpacing: '0.15em', fontSize: '0.8rem', textTransform: 'uppercase', textDecoration: 'none' }}>
            Tümünü Gör →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              style={{
                backgroundColor: activeCategory === cat.name ? '#c8a84b' : '#242618',
                color: activeCategory === cat.name ? '#0e0f08' : '#e8dfc8',
                border: '1px solid',
                borderColor: activeCategory === cat.name ? '#c8a84b' : '#3d4220',
                padding: '20px 12px', textAlign: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                if (activeCategory !== cat.name) e.currentTarget.style.borderColor = '#c8a84b';
              }}
              onMouseLeave={e => {
                if (activeCategory !== cat.name) e.currentTarget.style.borderColor = '#3d4220';
              }}
            >
              <div style={{ fontSize: '1.6rem', marginBottom: '8px' }}>{cat.icon}</div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                {cat.name}
              </div>
              <div style={{ fontSize: '0.68rem', opacity: 0.6, marginTop: '4px' }}>{cat.count} ürün</div>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="max-w-7xl mx-auto px-4 pb-20 scroll-mt-24">
        <div className="mb-10 flex items-end justify-between flex-wrap gap-4">
          <div>
            <div style={{ color: '#c8a84b', fontFamily: 'Oswald, sans-serif', fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '8px' }}>
              Seçkimiz
            </div>
            <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Öne Çıkan Ürünler
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '6px 16px',
                  backgroundColor: activeCategory === cat ? '#c8a84b' : 'transparent',
                  color: activeCategory === cat ? '#0e0f08' : '#9a9070',
                  border: '1px solid',
                  borderColor: activeCategory === cat ? '#c8a84b' : '#3d4220',
                  fontFamily: 'Oswald, sans-serif', fontSize: '0.72rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: '#3d4220' }}>
          {filtered.map(product => (
            <div key={product.id} style={{ backgroundColor: '#1a1c0f', position: 'relative', transition: 'background-color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1f2113')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#1a1c0f')}>
              {product.badge && (
                <div style={{
                  position: 'absolute', top: '12px', left: '12px', zIndex: 10,
                  backgroundColor: product.badge === 'İNDİRİM' ? '#8b2e0a' : '#c8a84b',
                  color: product.badge === 'İNDİRİM' ? '#fff' : '#0e0f08',
                  fontFamily: 'Oswald, sans-serif', fontSize: '0.65rem',
                  letterSpacing: '0.2em', fontWeight: 700,
                  padding: '3px 10px',
                }}>
                  {product.badge}
                </div>
              )}
              <div style={{ height: '220px', overflow: 'hidden', position: 'relative', backgroundColor: '#242618' }}>
                <img src={product.img} alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', filter: 'brightness(0.85) saturate(0.7)' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ fontSize: '0.68rem', color: '#c8a84b', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Oswald, sans-serif', marginBottom: '6px' }}>
                  {product.category}
                </div>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  {product.name}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#9a9070', lineHeight: 1.6, marginBottom: '16px' }}>
                  {product.desc}
                </div>
                <div className="flex items-center justify-between">
                  <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '1.4rem', color: '#c8a84b', fontWeight: 700 }}>
                    {product.price.toLocaleString('tr-TR')} ₺
                  </div>
                  <button
                    onClick={() => addToCart(product.id)}
                    style={{
                      backgroundColor: addedId === product.id ? '#3d4220' : '#c8a84b',
                      color: addedId === product.id ? '#c8a84b' : '#0e0f08',
                      border: 'none', cursor: 'pointer',
                      fontFamily: 'Oswald, sans-serif', fontSize: '0.72rem',
                      letterSpacing: '0.15em', textTransform: 'uppercase',
                      padding: '9px 18px', fontWeight: 600,
                      transition: 'all 0.2s',
                    }}>
                    {addedId === product.id ? '✓ Eklendi' : 'Sepete Ekle'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER CTA */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&h=500&fit=crop&auto=format)',
          backgroundSize: 'cover', backgroundPosition: 'center 30%',
          filter: 'brightness(0.2) saturate(0.5)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
          <div style={{ color: '#c8a84b', fontFamily: 'Oswald, sans-serif', fontSize: '0.72rem', letterSpacing: '0.35em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Topluluğumuza Katılın
          </div>
          <h2 style={{ fontFamily: 'Oswald, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '20px' }}>
            Apex Outdoor Bülteni
          </h2>
          <p style={{ color: '#9a9070', maxWidth: '480px', margin: '0 auto 32px', lineHeight: 1.8 }}>
            Özel tekliflerimizi, av ipuçlarını ve yeni ürünleri ilk siz öğrenin.
          </p>
          <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input
              type="email"
              placeholder="e-posta@adresiniz.com"
              style={{
                flex: 1, backgroundColor: '#0e0f08', border: '1px solid #3d4220',
                borderRight: 'none', color: '#e8dfc8', padding: '14px 18px',
                fontFamily: 'Source Sans 3, sans-serif', fontSize: '0.9rem',
                outline: 'none',
              }}
            />
            <button style={{
              backgroundColor: '#c8a84b', color: '#0e0f08',
              fontFamily: 'Oswald, sans-serif', letterSpacing: '0.15em',
              textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600,
              padding: '14px 24px', border: 'none', cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}>
              Abone Ol
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px" style={{ backgroundColor: '#3d4220' }}>
          {[
            { icon: '🚚', title: 'Hızlı Teslimat', desc: 'Saat 14:00\'ten önce verilen siparişler aynı gün kargoya verilir.' },
            { icon: '🔒', title: 'Güvenli Ödeme', desc: 'Visa, Mastercard, Troy — SSL şifreli güvenli alışveriş.' },
            { icon: '↩️', title: '30 Gün İade', desc: '30 gün içinde ücretsiz iade veya değişim garantisi.' },
            { icon: '📞', title: 'Uzman Destek', desc: 'Avcı ekibimiz haftanın 7 günü hizmetinizdedir.' },
          ].map(f => (
            <div key={f.title} style={{ backgroundColor: '#1a1c0f', padding: '36px 28px', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '14px' }}>{f.icon}</div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.95rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px', color: '#e8dfc8' }}>
                {f.title}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#9a9070', lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#0e0f08', borderTop: '1px solid #3d4220' }}>
        <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="Apex Av Outdoor" className="h-12 w-12 object-contain" />
              <div style={{ fontFamily: 'Oswald, sans-serif', color: '#c8a84b', fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Apex Av<br />Outdoor
              </div>
            </div>
            <p style={{ color: '#9a9070', fontSize: '0.85rem', lineHeight: 1.8, maxWidth: '220px' }}>
              2008'den bu yana av ve doğa sporları ekipmanlarında güvenilir adresiniz.
            </p>
          </div>

          {[
            {
              title: 'Mağaza',
              links: ['Ateşli Silahlar', 'Okçuluk', 'Optik', 'Giyim', 'Bıçaklar', 'Aksesuarlar'],
            },
            {
              title: 'Bilgi',
              links: ['Hakkımızda', 'Gizlilik Politikası', 'Kullanım Koşulları', 'Kargo & İade', 'Sıkça Sorulan Sorular'],
            },
            {
              title: 'İletişim',
              links: ['📍 Doğu Anadolu Bölgesi, Türkiye', '📞 +90 530 349 68 17', '✉️ apexavautdoor@gmail.com', '🕐 Pzt–Cts 08:00–18:00'],
            },
          ].map(col => (
            <div key={col.title} id={col.title === 'İletişim' ? 'contact' : undefined} className={col.title === 'İletişim' ? 'scroll-mt-24' : undefined}>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c8a84b', marginBottom: '16px' }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="flex flex-col gap-3">
                {col.links.map(l => (
                  <li key={l}>
                    <a
                      href={l.includes('+90 530 349 68 17')
                        ? 'tel:+905303496817'
                        : l.includes('apexavautdoor@gmail.com')
                          ? 'mailto:apexavautdoor@gmail.com'
                          : '#'}
                      style={{ color: '#9a9070', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#e8dfc8')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#9a9070')}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #3d4220', padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}
          className="max-w-7xl mx-auto">
          <div style={{ fontSize: '0.75rem', color: '#9a9070', letterSpacing: '0.05em' }}>
            © 2026 Apex Av Outdoor. Tüm hakları saklıdır.
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9a9070' }}>
            Satışlar yalnızca gerekli av ruhsatına sahip kişilere yapılır.
          </div>
        </div>
      </footer>
    </div>
  );
}
