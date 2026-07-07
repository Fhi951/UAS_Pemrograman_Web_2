import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import { Info, Phone, Images, ShoppingCart, ArrowRight, Zap, Shield, Truck } from 'lucide-react';

const menuItems = [
  { icon: Info, title: 'About Us', sub: 'Tentang toko kami', to: '/about', color: 'from-blue-600 to-blue-900' },
  { icon: Phone, title: 'Contact', sub: 'Hubungi kami', to: '/contact', color: 'from-green-600 to-green-900' },
  { icon: Images, title: 'Gallery', sub: 'Galeri produk', to: '/gallery', color: 'from-purple-600 to-purple-900' },
  { icon: ShoppingCart, title: 'Shop', sub: 'Belanja sekarang', to: '/shop', color: 'from-red-600 to-red-900' },
];

const features = [
  { icon: Zap, title: 'Performa Tinggi', desc: 'Produk dirancang untuk meningkatkan performa kendaraan secara signifikan' },
  { icon: Shield, title: 'Garansi Resmi', desc: 'Setiap produk dilengkapi garansi resmi dari pabrikan asli' },
  { icon: Truck, title: 'Pengiriman Cepat', desc: 'Pengiriman ke seluruh Indonesia dalam 2-5 hari kerja' },
];

export default function HomePage() {
  return (
    <div className="page-enter">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Quick Menu */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="section-heading">
          <h2 className="text-3xl font-bold text-white">Jelajahi</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="hover-lift group relative overflow-hidden rounded-2xl border border-white/5 bg-[#111] p-6 flex flex-col items-center gap-3 text-center"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <item.icon size={26} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{item.title}</p>
                <p className="text-gray-500 text-xs mt-0.5">{item.sub}</p>
              </div>
              <ArrowRight size={14} className="text-gray-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-950/40 border border-red-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <f.icon size={22} className="text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-24 overflow-hidden"
        style={{
          backgroundImage: 'url(/src/assets/shop_bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-red-400 text-sm font-semibold uppercase tracking-widest block mb-3">Spare Part Terbaik</span>
          <h2
            className="text-5xl md:text-7xl font-black text-white mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            UPGRADE YOUR <span className="text-gradient">RIDE</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Temukan spare part performa tinggi untuk kendaraan kesayangan Anda. Turbo kit, coilover, intercooler, dan lebih banyak lagi.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/shop" className="btn-primary text-lg px-8 py-3">
              Shop Now
            </Link>
            <Link to="/contact" className="btn-ghost text-lg px-8 py-3">
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
