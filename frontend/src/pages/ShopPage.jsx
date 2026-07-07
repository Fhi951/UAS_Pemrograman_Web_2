import { useState, useEffect } from 'react';
import { ShoppingCart, X, Minus, Plus, Trash2, Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/SkeletonLoader';
import { getProducts } from '../services/productService';
import { getCategories } from '../services/categoryService';
import toast from 'react-hot-toast';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts({ search, category: selectedCat }),
          getCategories(),
        ]);
        setProducts(prodRes.data.data);
        setCategories(catRes.data.data);
      } catch {
        toast.error('Gagal memuat produk');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [search, selectedCat]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        toast.success(`${product.name} qty updated`);
        return prev.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c);
      }
      toast.success(`${product.name} ditambahkan ke cart`);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      return prev
        .map((c) => c.id === id ? { ...c, qty: c.qty + delta } : c)
        .filter((c) => c.qty > 0);
    });
  };

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (!buyerName.trim() || !buyerEmail.trim()) {
      toast.error('Nama dan Email Pembeli wajib diisi!');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(buyerEmail)) {
      toast.error('Format email pembeli tidak valid.');
      return;
    }
    toast.success(`Thanks ${buyerName}, your order has been placed!`, { duration: 4000 });
    setCart([]);
    setBuyerName('');
    setBuyerEmail('');
    setCartOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  return (
    <div className="page-enter min-h-screen pt-16">
      {/* Banner */}
      <div
        className="relative h-48 flex items-center"
        style={{ backgroundImage: 'url(/src/assets/shop_bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">AutoParts Store</span>
          <h1 className="text-4xl font-black text-white mt-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Shop — Spare Part Performance
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari produk..."
                className="w-full bg-[#111] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-red-500"
              />
            </div>
            <button type="submit" className="btn-primary px-4 py-2">Cari</button>
          </form>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-gray-500" />
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="bg-[#111] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:border-red-500"
            >
              <option value="">Semua Kategori</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="products-grid">
            {Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Tidak ada produk ditemukan.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </div>

      {/* Cart FAB */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl shadow-red-600/40 transition-all hover:scale-110"
      >
        <ShoppingCart size={22} className="text-white" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-red-600 text-xs font-bold rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md glass-dark border-l border-white/10 flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Cart ({cartCount})
              </h2>
              <button onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-16">Cart kosong. Tambahkan produk dulu!</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5">
                    <img
                      src={item.image ? `http://localhost:5000${item.image}` : 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&q=80'}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&q=80'; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{item.name}</p>
                      <p className="text-red-400 text-sm">{formatRupiah(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => changeQty(item.id, -1)} className="w-7 h-7 rounded-lg bg-white/10 hover:bg-red-600 flex items-center justify-center text-white transition-all">
                        <Minus size={12} />
                      </button>
                      <span className="text-white text-sm w-6 text-center font-medium">{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} className="w-7 h-7 rounded-lg bg-white/10 hover:bg-red-600 flex items-center justify-center text-white transition-all">
                        <Plus size={12} />
                      </button>
                      <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 rounded-lg bg-white/10 hover:bg-red-900 flex items-center justify-center text-red-400 transition-all ml-1">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-white/10 space-y-3">
                {/* List of items to be purchased */}
                <div className="space-y-2 max-h-40 overflow-y-auto mb-4 pr-1">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Item yang dibeli</p>
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-white/5 rounded-xl p-2.5 border border-white/5">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={item.image ? `http://localhost:5000${item.image}` : 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=50&q=80'}
                          alt={item.name}
                          className="w-8 h-8 object-cover rounded-lg"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=50&q=80'; }}
                        />
                        <div className="min-w-0">
                          <p className="text-white text-xs font-semibold truncate">{item.name}</p>
                          <p className="text-red-400 text-xs">{formatRupiah(item.price)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => changeQty(item.id, -1)} className="w-6 h-6 rounded-lg bg-white/10 hover:bg-red-600 flex items-center justify-center text-white transition-all">
                          <Minus size={10} />
                        </button>
                        <span className="text-white text-xs w-4 text-center font-medium">{item.qty}</span>
                        <button type="button" onClick={() => changeQty(item.id, 1)} className="w-6 h-6 rounded-lg bg-white/10 hover:bg-red-600 flex items-center justify-center text-white transition-all">
                          <Plus size={10} />
                        </button>
                        <button type="button" onClick={() => removeFromCart(item.id)} className="w-6 h-6 rounded-lg bg-white/10 hover:bg-red-900 flex items-center justify-center text-red-450 transition-all ml-1">
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Buyer Info */}
                <div className="space-y-2.5 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Nama Pembeli</label>
                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Masukkan nama pembeli"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-650"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Email Pembeli</label>
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="pembeli@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-650"
                    />
                  </div>
                </div>

                <div className="flex justify-between text-white border-t border-white/5 pt-3">
                  <span className="text-gray-400">Total</span>
                  <span className="font-bold text-xl text-red-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {formatRupiah(total)}
                  </span>
                </div>
                <button onClick={handleCheckout} className="btn-primary w-full text-center py-3 text-base">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
