import { useState, useEffect } from 'react';
import { Package, Tag, MessageSquare, TrendingUp, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getStats } from '../../services/messageService';
import { StatCardSkeleton } from '../../components/SkeletonLoader';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards = stats
    ? [
        { label: 'Total Produk', value: stats.products, icon: Package, color: 'from-blue-600 to-blue-900', to: '/admin/products' },
        { label: 'Total Kategori', value: stats.categories, icon: Tag, color: 'from-purple-600 to-purple-900', to: '/admin/categories' },
        { label: 'Total Pesan', value: stats.messages, icon: MessageSquare, color: 'from-red-600 to-red-900', to: '/admin/messages' },
      ]
    : [];

  const quickLinks = [
    { label: 'Tambah Produk', to: '/admin/products', icon: Package },
    { label: 'Tambah Kategori', to: '/admin/categories', icon: Tag },
    { label: 'Lihat Pesan', to: '/admin/messages', icon: MessageSquare },
    { label: 'Kunjungi Website', to: '/', icon: ShoppingBag },
  ];

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="mb-8">
        <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">Panel Admin</span>
        <h1 className="text-4xl font-black text-white mt-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Selamat datang kembali, <span className="text-gray-300 font-medium">{user?.name}</span> 👋
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <StatCardSkeleton key={i} />)
          : cards.map((card) => (
              <Link
                key={card.label}
                to={card.to}
                className="glass rounded-2xl p-6 border border-white/5 hover-lift group"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <card.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{card.label}</p>
                    <p
                      className="text-4xl font-black text-white"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      {card.value}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
      </div>

      {/* Overview Chart Placeholder */}
      <div className="grid lg:grid-cols-3 gap-5 mb-8">
        <div className="lg:col-span-2 glass rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp size={18} className="text-red-400" />
            <h2 className="text-white font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Overview Aplikasi
            </h2>
          </div>
          <div className="space-y-4">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="skeleton h-4 w-24 rounded" />
                  <div className="flex-1 h-4 rounded-full bg-white/5 overflow-hidden">
                    <div className="skeleton h-full rounded-full" style={{ width: `${(i + 1) * 30}%` }} />
                  </div>
                  <div className="skeleton h-4 w-8 rounded" />
                </div>
              ))
            ) : (
              [
                { label: 'Produk', value: stats?.products || 0, max: 50, color: 'bg-blue-500' },
                { label: 'Kategori', value: stats?.categories || 0, max: 20, color: 'bg-purple-500' },
                { label: 'Pesan Masuk', value: stats?.messages || 0, max: 100, color: 'bg-red-500' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-gray-400 text-sm w-24">{item.label}</span>
                  <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${Math.min((item.value / item.max) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-white font-medium text-sm w-8 text-right">{item.value}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-2xl p-6 border border-white/5">
          <h2 className="text-white font-semibold mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Aksi Cepat
          </h2>
          <div className="space-y-2">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-red-950/20 hover:border-red-900/30 border border-white/5 transition-all group"
              >
                <link.icon size={16} className="text-gray-500 group-hover:text-red-400 transition-colors" />
                <span className="text-gray-400 group-hover:text-white text-sm transition-colors">{link.label}</span>
                <ArrowRight size={14} className="ml-auto text-gray-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="text-center text-gray-700 text-xs pb-4">
        AutoParts Admin Panel — UAS Pemrograman Web 2 © 2024
      </div>
    </div>
  );
}
