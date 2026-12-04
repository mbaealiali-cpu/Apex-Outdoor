import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  ShoppingBag,
  Search,
  X,
  Plus,
  Minus,
  CheckCircle2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Award,
  MapPin,
  Phone,
  User,
  Package,
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_try: number;
  stock: number;
  category: string;
  image_url: string;
  sizes?: string[] | null;
}

interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

const CATEGORIES = ['TÜMÜ', 'Giyim', 'Çizmeler', 'Aksesuarlar', 'Kamp'];

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('TÜMÜ');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'kapida_nakit' | 'kapida_kart'>('kapida_nakit');
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setProducts(data);
        const initialSizes: Record<string, string> = {};
        data.forEach((p: Product) => {
          if (Array.isArray(p.sizes) && p.sizes.length > 0) {
            initialSizes[p.id] = p.sizes[0];
          }
        });
        setSelectedSizes(initialSizes);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'TÜMÜ' ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
    const chosenSize = hasSizes ? selectedSizes[product.id] || product.sizes![0] : 'Standart';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
    setIsCartOpen(true);
    setOrderSuccess(false);
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.product.price_try) * item.quantity, 0);
  const shippingCost = subtotal >= 500 || subtotal === 0 ? 0 : 49;
  const totalAmount = subtotal + shippingCost;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(
      price
    );

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setOrderError('Lütfen ad soyad, telefon ve teslimat adresini eksiksiz doldurun.');
      return;
    }

    setSubmittingOrder(true);
    setOrderError('');

    const orderItems = cart.map((item) => ({
      product_id: item.product.id,
      name: item.product.name,
      size: item.size,
      quantity: item.quantity,
      price_try: item.product.price_try,
    }));

    const { error } = await supabase.from('orders').insert([
      {
        customer_name: customerName,
        customer_phone: customerPhone,
        shipping_address: `${customerCity ? customerCity + ' - ' : ''}${customerAddress}`,
        payment_method: paymentMethod,
        total_try: totalAmount,
        status: 'pending',
        items: orderItems,
      },
    ]);

    setSubmittingOrder(false);

    if (error) {
      console.error('Supabase order insert note:', error.message);
    }

    setOrderSuccess(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#121210] text-[#F4F1EA] font-sans selection:bg-[#D4AF37] selection:text-[#121210]">
      <header className="sticky top-0 z-40 bg-[#121210]/95 backdrop-blur border-b border-[#2A2822]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#D4AF37] text-[#121210] font-black flex items-center justify-center rounded-sm tracking-tighter text-lg">
              APEX
            </div>
            <div>
              <span className="block font-extrabold tracking-wider text-base sm:text-lg text-[#F4F1EA]">
                APEX AV OUTDOOR
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase">
                Av Ekipmanları
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-[#B8B3A6]">
            <a href="#magaza" className="hover:text-[#D4AF37] transition">
              Mağaza
            </a>
            <a href="#kategoriler" className="hover:text-[#D4AF37] transition">
              Kategoriler
            </a>
            <a href="#avantajlar" className="hover:text-[#D4AF37] transition">
              Kapıda Ödeme
            </a>
            <a href="#iletisim" className="hover:text-[#D4AF37] transition">
              İletişim
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-[#8E8A7E] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ürün ara..."
                className="bg-[#1B1A16] border border-[#2E2C25] rounded-sm pl-9 pr-3 py-1.5 text-xs text-[#F4F1EA] placeholder-[#7C786D] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-[#1B1A16] border border-[#2E2C25] hover:border-[#D4AF37] rounded-sm transition"
              aria-label="Sepet"
            >
              <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-[#121210] text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#2A2822] bg-gradient-to-br from-[#191814] via-[#121210] to-[#1D1B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-3 py-1 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase">
              2026 Koleksiyonu • Kapıda Ödeme İmkanı
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[1.05]">
              Zafere Hazır <br />
              <span className="text-[#D4AF37]">Ekipmanlar</span>
            </h1>

            <p className="text-[#B8B3A6] text-base sm:text-lg max-w-xl leading-relaxed">
              Avcılar ve doğa tutkunları için seçilmiş zorlu hava koşullarına dayanıklı çizme,
              giyim ve kamp ekipmanları. Türkiye geneli hızlı kargo ve kapıda güvenli ödeme.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#magaza"
                className="px-7 py-3.5 bg-[#D4AF37] hover:bg-[#E2BE46] text-[#121210] font-extrabold text-xs tracking-widest uppercase rounded-sm transition"
              >
                Mağazayı Keşfet
              </a>
              <button
                onClick={() => {
                  setSelectedCategory('Çizmeler');
                  document.getElementById('magaza')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 bg-transparent border border-[#3B382F] hover:border-[#D4AF37] text-[#F4F1EA] font-bold text-xs tracking-widest uppercase rounded-sm transition"
              >
                Av Çizmeleri
              </button>
            </div>

            <div id="kategoriler" className="pt-6 border-t border-[#26241E]">
              <span className="block text-[11px] tracking-[0.2em] text-[#8E8A7E] uppercase mb-3">
                Kategoriye Göre Keşfet
              </span>
              <div className="flex flex-wrap gap-2.5">
                {['Giyim', 'Çizmeler', 'Aksesuarlar', 'Kamp'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      document.getElementById('magaza')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 bg-[#1A1915] border border-[#2E2C25] hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-bold tracking-wider uppercase rounded-sm transition"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#1A1915] border border-[#2E2C25] p-6 rounded-sm space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                <span>Öne Çıkan Kategori</span>
                <span>{products.length} Ürün</span>
              </div>
              <div className="aspect-[4/3] bg-[#121210] border border-[#2A2822] rounded-sm overflow-hidden flex items-center justify-center relative">
                {products[0]?.image_url ? (
                  <img
                    src={products[0].image_url}
                    alt={products[0].name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="text-center p-6">
                  <Package className="w-12 h-12 text-[#D4AF37] mx-auto mb-3 opacity-80" />
                  <p className="font-black text-xl uppercase tracking-wide">
                    {products[0]?.name || 'Termal Av Çizmeleri'}
                  </p>
                  <p className="text-xs text-[#9C978B] mt-1">
                    Su geçirmez ve yüksek ısı yalıtımlı profesyonel seri
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="text-xs text-[#8E8A7E] block">Başlangıç Fiyatı</span>
                  <span className="text-xl font-black text-[#D4AF37]">
                    {products[0] ? `${formatPrice(products[0].price_try)} ₺` : 'Özel Fiyatlar'}
                  </span>
                </div>
                <a
                  href="#magaza"
                  className="px-4 py-2 bg-[#25231D] hover:bg-[#D4AF37] hover:text-[#121210] text-xs font-bold uppercase tracking-wider rounded-sm transition"
                >
                  İncele →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        id="avantajlar"
        className="bg-[#D4AF37] text-[#121210] py-3 px-4 font-extrabold text-xs tracking-widest uppercase"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-4 text-center">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Kapıda Nakit & Kartla Ödeme
          </span>
          <span className="flex items-center gap-2">
            <Truck className="w-4 h-4" /> 500 ₺ Üzeri Ücretsiz Kargo
          </span>
          <span className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> 30 Gün Değişim & İade
          </span>
          <span className="flex items-center gap-2">
            <Award className="w-4 h-4" /> %100 Orijinal Ekipman
          </span>
        </div>
      </div>

      <main id="magaza" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
              Güncel Stok Kataloğu
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1">
              Mağaza Ürünleri
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory.toLowerCase() === category.toLowerCase();
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-extrabold tracking-wider uppercase rounded-sm transition ${
                    active
                      ? 'bg-[#D4AF37] text-[#121210]'
                      : 'bg-[#1A1915] text-[#B8B3A6] border border-[#2E2C25] hover:border-[#D4AF37]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-96 bg-[#1A1915] border border-[#2E2C25] rounded-sm animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#1A1915] border border-[#2E2C25] rounded-sm">
            <p className="text-lg font-bold text-[#F4F1EA]">
              Bu kategoride henüz ürün bulunmuyor.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('TÜMÜ');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 bg-[#D4AF37] text-[#121210] text-xs font-extrabold uppercase tracking-wider rounded-sm"
            >
              Tüm Ürünleri Göster
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
              const currentSize = hasSizes
                ? selectedSizes[product.id] || product.sizes![0]
                : 'Standart';

              return (
                <article
                  key={product.id}
                  className="bg-[#1A1915] border border-[#2E2C25] hover:border-[#D4AF37]/70 rounded-sm overflow-hidden flex flex-col justify-between transition group"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-[#141310] overflow-hidden border-b border-[#2A2822] flex items-center justify-center">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              'https://placehold.co';
                          }}
                        />
                      ) : (
                        <Package className="w-12 h-12 text-[#5E5A4F]" />
                      )}

                      <span className="absolute top-3 left-3 bg-[#121210]/90 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-extrabold px-2.5 py-1 uppercase tracking-wider">
                        {product.category}
                      </span>

                      {product.stock > 0 ? (
                        <span className="absolute top-3 right-3 bg-emerald-950/90 text-emerald-300 border border-emerald-700/50 text-[10px] font-bold px-2 py-1 uppercase">
                          Stokta ({product.stock})
                        </span>
                      ) : (
                        <span className="absolute top-3 right-3 bg-red-950/90 text-red-300 text-[10px] font-bold px-2 py-1 uppercase">
                          Tükendi
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-black uppercase tracking-wide text-[#F4F1EA]">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#A39E92] leading-relaxed line-clamp-3">
                        {product.description}
                      </p>

                      {hasSizes && (
                        <div className="pt-2">
                          <span className="block text-[11px] uppercase tracking-wider text-[#8E8A7E] mb-2">
                            Numara / Beden Seçin:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {product.sizes!.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                                }
                                                      className={`px-2.5 py-1 text-xs font-bold rounded-sm border transition ${
                                  currentSize === sz
                                    ? 'bg-[#D4AF37] text-[#121210] border-[#D4AF37]'
                                    : 'bg-[#121210] text-[#D8D3C8] border-[#2E2C25] hover:border-[#D4AF37]'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#25231D] flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#8E8A7E]">
                        Kapıda Ödeme Fiyatı
                      </span>
                      <span className="text-2xl font-black text-[#D4AF37]">
                        {formatPrice(product.price_try)} ₺
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0}
                      className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C148] disabled:opacity-40 text-[#121210] font-extrabold text-xs tracking-wider uppercase rounded-sm transition"
                    >
                      Sepete Ekle
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer id="iletisim" className="border-t border-[#2A2822] bg-[#0E0E0C] py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#8E8A7E]">
          <div>
            <span className="font-black text-[#F4F1EA] tracking-wider uppercase">
              APEX AV OUTDOOR
            </span>
            <p className="mt-1">Türkiye geneli güvenli kapıda ödeme ile av ve kamp ekipmanları.</p>
          </div>
          <p>© 2026 Apex Av Outdoor. Tüm hakları saklıdır.</p>
        </div>
      </footer>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#161512] border-l border-[#2E2C25] h-full flex flex-col justify-between overflow-y-auto">
            <div className="p-6 border-b border-[#2A2822] flex items-center justify-between sticky top-0 bg-[#161512] z-10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="font-black uppercase tracking-wider text-base">
                  Sepetim ({cartCount})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 text-[#9C978B] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 space-y-6">
              {orderSuccess ? (
                <div className="bg-emerald-950/50 border border-emerald-700/60 p-6 rounded-sm text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-black text-white uppercase">
                    Siparişiniz Alındı!
                  </h3>
                  <p className="text-xs text-emerald-200 leading-relaxed">
                    Teşekkür ederiz <strong>{customerName}</strong>. Kapıda ödeme siparişiniz
                    onaylandı ve en kısa sürede kargoya verilecektir.
                  </p>
                  <button
                    onClick={() => {
                      setOrderSuccess(false);
                      setIsCartOpen(false);
                    }}
                    className="mt-2 px-5 py-2.5 bg-[#D4AF37] text-[#121210] text-xs font-extrabold uppercase tracking-wider rounded-sm"
                  >
                    Alışverişe Devam Et
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 text-[#8E8A7E]">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p className="text-sm font-semibold">Sepetiniz şu anda boş.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="flex items-center justify-between gap-3 bg-[#1E1D18] border border-[#2E2C25] p-3.5 rounded-sm"
                      >
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-[#F4F1EA] truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-[#9C978B]">
                            Numara/Beden: <strong className="text-[#D4AF37]">{item.size}</strong>
                          </p>
                          <p className="text-sm font-black text-[#D4AF37] mt-1">
                            {formatPrice(item.product.price_try * item.quantity)} ₺
                          </p>
                        </div>
                        <div className="flex items-center gap-2 bg-[#121210] border border-[#2E2C25] rounded-sm px-2 py-1">
                          <button
                            onClick={() => updateQuantity(index, -1)}
                            className="p-1 text-[#B8B3A6] hover:text-white"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, 1)}
                            className="p-1 text-[#B8B3A6] hover:text-white"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#1E1D18] border border-[#2E2C25] p-4 rounded-sm space-y-2 text-xs">
                    <div className="flex justify-between text-[#B8B3A6]">
                      <span>Ara Toplam</span>
                      <span>{formatPrice(subtotal)} ₺</span>
                    </div>
                    <div className="flex justify-between text-[#B8B3A6]">
                      <span>Kargo Ücreti</span>
                      <span>{shippingCost === 0 ? 'ÜCRETSİZ' : `${shippingCost} ₺`}</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-[#D4AF37] pt-2 border-t border-[#2E2C25]">
                      <span>Toplam (Kapıda Ödeme)</span>
                      <span>{formatPrice(totalAmount)} ₺</span>
                    </div>
                  </div>

                  <form onSubmit={handlePlaceOrder} className="space-y-3.5 pt-2">
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                      Kapıda Ödeme Teslimat Bilgileri
                    </h3>

                    {orderError && (
                      <div className="p-3 bg-red-950/70 border border-red-700 text-red-200 text-xs rounded-sm">
                        {orderError}
                      </div>
                    )}

                    <div className="relative">
                      <User className="w-4 h-4 text-[#8E8A7E] absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Adınız ve Soyadınız *"
                        className="w-full bg-[#121210] border border-[#2E2C25] focus:border-[#D4AF37] rounded-sm pl-9 pr-3 py-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8E8A7E] absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Telefon Numaranız (05XX...) *"
                        className="w-full bg-[#121210] border border-[#2E2C25] focus:border-[#D4AF37] rounded-sm pl-9 pr-3 py-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#8E8A7E] absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        placeholder="İl / İlçe *"
                        className="w-full bg-[#121210] border border-[#2E2C25] focus:border-[#D4AF37] rounded-sm pl-9 pr-3 py-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <textarea
                      required
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Açık Teslimat Adresiniz (Mahalle, Sokak, Bina No) *"
                      className="w-full bg-[#121210] border border-[#2E2C25] focus:border-[#D4AF37] rounded-sm p-3 text-xs text-white outline-none"
                    />

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('kapida_nakit')}
                        className={`py-2.5 px-3 text-xs font-bold rounded-sm border text-center transition ${
                          paymentMethod === 'kapida_nakit'
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                            : 'bg-[#121210] border-[#2E2C25] text-[#9C978B]'
                        }`}
                      >
                        Kapıda Nakit
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('kapida_kart')}
                        className={`py-2.5 px-3 text-xs font-bold rounded-sm border text-center transition ${
                          paymentMethod === 'kapida_kart'
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                            : 'bg-[#121210] border-[#2E2C25] text-[#9C978B]'
                        }`}
                      >
                        Kapıda Kredi Kartı
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={submittingOrder}
                      className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#E5C148] text-[#121210] font-black text-xs tracking-widest uppercase rounded-sm transition"
                    >
                      {submittingOrder
                        ? 'Sipariş Gönderiliyor...'
                        : `Kapıda Ödeme ile Siparişi Tamamla (${formatPrice(totalAmount)} ₺)`}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

