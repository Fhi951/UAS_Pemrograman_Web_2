import { Award, Target, Users, Wrench } from 'lucide-react';

const stats = [
  { label: 'Tahun Berdiri', value: '2018' },
  { label: 'Produk Tersedia', value: '200+' },
  { label: 'Pelanggan Puas', value: '5.000+' },
  { label: 'Kota Layanan', value: '50+' },
];

const team = [
  { name: 'Budi Kurniawan', role: 'Founder & CEO', specialty: 'Engine Tuning Specialist' },
  { name: 'Andi Pratama', role: 'Head Mechanic', specialty: 'Suspension & Chassis' },
  { name: 'Rini Susanti', role: 'Sales Manager', specialty: 'Customer Relations' },
];

export default function AboutPage() {
  return (
    <div className="page-enter min-h-screen pt-16">
      {/* Hero */}
      <div
        className="relative h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: 'url(/src/assets/about_us_bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center top' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
        <div className="relative text-center px-4">
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest block mb-3">Who We Are</span>
          <h1
            className="text-5xl md:text-7xl font-black text-white mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            ABOUT <span className="text-gradient">AUTOPARTS</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Aplikasi ini dibuat sebagai proyek UAS Pemrograman Web 2 dengan fokus pada full-stack web development, modern UI/UX, dan pengalaman pengguna yang interaktif.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="border-y border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p
                  className="text-4xl font-black text-gradient mb-1"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {s.value}
                </p>
                <p className="text-gray-500 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="gradient-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-600/20 border border-red-600/30 rounded-xl flex items-center justify-center">
                <Target size={20} className="text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Misi Kami</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Menyediakan spare part performa tinggi berkualitas terbaik untuk para pecinta otomotif Indonesia, dengan harga yang kompetitif dan layanan pelanggan yang prima. Kami berkomitmen untuk membantu setiap pelanggan mencapai performa optimal dari kendaraan mereka.
            </p>
          </div>
          <div className="gradient-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-600/20 border border-red-600/30 rounded-xl flex items-center justify-center">
                <Award size={20} className="text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Visi Kami</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Menjadi toko spare part modifikasi terpercaya nomor satu di Indonesia yang dikenal karena kualitas produk, inovasi, dan kepuasan pelanggan. Kami ingin menjadi mitra terpercaya untuk setiap enthusiast otomotif di seluruh nusantara.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="section-heading">
          <h2 className="text-3xl font-bold text-white">Nilai Kami</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Award, title: 'Kualitas Terjamin', desc: 'Setiap produk melalui quality control ketat sebelum sampai ke tangan pelanggan' },
            { icon: Users, title: 'Customer First', desc: 'Kepuasan pelanggan adalah prioritas utama dalam setiap keputusan bisnis kami' },
            { icon: Wrench, title: 'Expertise', desc: 'Tim ahli berpengalaman siap membantu konsultasi pemilihan spare part yang tepat' },
          ].map((v) => (
            <div key={v.title} className="bg-[#111] border border-white/5 rounded-2xl p-6 hover-lift">
              <div className="w-12 h-12 bg-red-950/50 border border-red-900/30 rounded-xl flex items-center justify-center mb-4">
                <v.icon size={22} className="text-red-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-8 pb-16 max-w-7xl mx-auto px-4">
        <div className="section-heading">
          <h2 className="text-3xl font-bold text-white">Tim Kami</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((m) => (
            <div key={m.name} className="bg-[#111] border border-white/5 rounded-2xl p-6 text-center hover-lift">
              <div className="w-20 h-20 bg-gradient-to-br from-red-800 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {m.name.charAt(0)}
              </div>
              <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{m.name}</h3>
              <p className="text-red-400 text-sm font-medium">{m.role}</p>
              <p className="text-gray-500 text-xs mt-1">{m.specialty}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
