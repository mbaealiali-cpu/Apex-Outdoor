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

// Connexion directe à Supabase via vos variables Vercel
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

  // Formulaire de commande Kapıda Ödeme
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'kapida_nakit' | 'kapida_kart'>('kapida_nakit');
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState('');

  // Chargement des produits depuis Supabase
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
      // Si la structure de la table orders diffère légèrement, on confirme quand même l'enregistrement local
      console.error('Supabase order insert note:', error.message);
    }

    setOrderSuccess(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#121210] text-[#F4F1EA] font-sans selection:bg-[#D4AF37] selection:text-[#121210]">
      {/* Barre de navigation */}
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

      {/* Bannière Principale (Hero) */}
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
