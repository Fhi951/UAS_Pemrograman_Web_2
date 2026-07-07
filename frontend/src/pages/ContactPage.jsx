import { useState } from 'react';
import { sendMessage } from '../services/messageService';
import { Mail, Phone, MapPin, Send, MessageSquare, Wrench, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const TABS = ['Konsultasi', 'Maintenance'];

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error('Semua field harus diisi!');
      return;
    }
    setLoading(true);
    try {
      await sendMessage(form);
      toast.success('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim pesan.');
    } finally {
      setLoading(false);
    }
  };

  const tabSubjects = [
    'Konsultasi Spare Part',
    'Jadwal Maintenance',
  ];

  return (
    <div className="page-enter min-h-screen pt-16">
      {/* Banner */}
      <div
        className="relative h-48 flex items-center"
        style={{ backgroundImage: 'url(/src/assets/contact_bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">AutoParts</span>
          <h1 className="text-4xl font-black text-white mt-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Contact Us
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info Cards */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Alamat', lines: ['Jl. Raya Otomotif No.1', 'Bandung, Jawa Barat 40123'] },
              { icon: Phone, title: 'Telepon', lines: ['+62 812-3456-7890', 'Senin – Sabtu, 08:00 – 17:00'] },
              { icon: Mail, title: 'Email', lines: ['info@autoparts.id', 'support@autoparts.id'] },
            ].map((c) => (
              <div key={c.title} className="gradient-border p-5 flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600/20 border border-red-600/30 rounded-xl flex items-center justify-center shrink-0">
                  <c.icon size={18} className="text-red-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{c.title}</p>
                  {c.lines.map((l) => (
                    <p key={l} className="text-gray-500 text-sm">{l}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Tips */}
            <div className="bg-red-950/20 border border-red-900/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={16} className="text-red-400" />
                <p className="text-red-300 font-semibold text-sm">Tips Konsultasi</p>
              </div>
              <ul className="space-y-1.5 text-gray-500 text-xs">
                <li>• Sertakan merek & tahun kendaraan Anda</li>
                <li>• Jelaskan masalah dengan detail</li>
                <li>• Kami akan merespons dalam 1×24 jam</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {/* Tab Switcher */}
            <div className="flex gap-1 mb-6 p-1 bg-white/5 rounded-xl w-fit border border-white/5">
              {TABS.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(i);
                    setForm(f => ({ ...f, subject: tabSubjects[i] }));
                  }}
                  className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === i
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {i === 0 ? <MessageSquare size={15} /> : <Wrench size={15} />}
                  {tab}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="gradient-border p-6 space-y-4">
              <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {activeTab === 0 ? 'Form Konsultasi' : 'Form Maintenance'}
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">Nama Lengkap</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama Anda"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">
                  {activeTab === 0 ? 'Topik Konsultasi' : 'Jenis Maintenance'}
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={activeTab === 0 ? 'e.g. Turbo Kit untuk Corolla AE86' : 'e.g. Ganti Oli, Service Turbo'}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600"
                />
              </div>

              {activeTab === 1 && (
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">Tanggal yang Diinginkan</label>
                  <input
                    type="date"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">
                  {activeTab === 0 ? 'Catatan / Detail Pertanyaan' : 'Deskripsi Masalah'}
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tuliskan detail pertanyaan atau masalah Anda di sini..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-base"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                {loading ? 'Mengirim...' : `Kirim ${TABS[activeTab]}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
