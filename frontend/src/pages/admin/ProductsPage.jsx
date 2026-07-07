import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, Search, X, Upload, Image } from 'lucide-react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/productService';
import { getCategories } from '../../services/categoryService';
import { TableRowSkeleton } from '../../components/SkeletonLoader';
import toast from 'react-hot-toast';

const formatRupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

const EMPTY_FORM = { name: '', categoryId: '', price: '', description: '', stock: '', image: null };

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([getProducts({ search }), getCategories()]);
      setProducts(pRes.data.data);
      setCategories(cRes.data.data);
    } catch {
      toast.error('Gagal memuat data produk');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, [search]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setPreview(null);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name,
      categoryId: p.categoryId,
      price: p.price,
      description: p.description,
      stock: p.stock,
      image: null,
    });
    setPreview(p.image ? `http://localhost:5000${p.image}` : null);
    setModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm((f) => ({ ...f, image: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.categoryId || !form.price || !form.description) {
      toast.error('Nama, kategori, harga, dan deskripsi wajib diisi.');
      return;
    }
    setSaving(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== '') fd.append(k, v); });
    try {
      if (editing) {
        await updateProduct(editing.id, fd);
        toast.success('Produk berhasil diperbarui!');
      } else {
        await createProduct(fd);
        toast.success('Produk berhasil ditambahkan!');
      }
      setModalOpen(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan produk.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Hapus produk "${name}"?`)) return;
    try {
      await deleteProduct(id);
      toast.success('Produk dihapus.');
      fetchAll();
    } catch {
      toast.error('Gagal menghapus produk.');
    }
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">Admin</span>
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Products</h1>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2 px-4 py-2">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk..."
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-600"
        />
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Gambar', 'Nama Produk', 'Kategori', 'Harga', 'Stok', 'Aksi'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-600">
                    Belum ada produk. Klik "+ Tambah Produk" untuk memulai.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3">
                      <img
                        src={p.image ? `http://localhost:5000${p.image}` : 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=60&q=80'}
                        alt={p.name}
                        className="w-12 h-12 object-cover rounded-lg border border-white/10"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=60&q=80'; }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-white font-medium">{p.name}</p>
                      <p className="text-gray-600 text-xs mt-0.5 truncate max-w-xs">{p.description}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs bg-red-950/40 text-red-400 border border-red-900/30 px-2 py-0.5 rounded-full">
                        {p.category?.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-red-400 font-medium">{formatRupiah(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${p.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(p)}
                          className="w-8 h-8 rounded-lg bg-blue-900/30 hover:bg-blue-800/50 text-blue-400 flex items-center justify-center transition-all"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="w-8 h-8 rounded-lg bg-red-900/30 hover:bg-red-800/50 text-red-400 flex items-center justify-center transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-dark rounded-2xl border border-white/10 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-white/10 sticky top-0 glass-dark z-10">
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {editing ? 'Edit Produk' : 'Tambah Produk'}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {/* Image upload */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Gambar Produk</label>
                <div
                  onClick={() => fileRef.current.click()}
                  className="relative h-36 border-2 border-dashed border-white/10 hover:border-red-500/50 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden"
                >
                  {preview ? (
                    <img src={preview} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-gray-600">
                      <Image size={32} />
                      <p className="text-xs">Klik untuk upload gambar</p>
                    </div>
                  )}
                  {preview && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload size={24} className="text-white" />
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </div>

              {[
                { name: 'name', label: 'Nama Produk', placeholder: 'e.g. Turbo Kit RX7' },
                { name: 'price', label: 'Harga (Rp)', type: 'number', placeholder: 'e.g. 8500000' },
                { name: 'stock', label: 'Stok', type: 'number', placeholder: 'e.g. 10' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5">{field.label}</label>
                  <input
                    name={field.name}
                    type={field.type || 'text'}
                    value={form[field.name]}
                    onChange={(e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Kategori</label>
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={(e) => setForm(f => ({ ...f, categoryId: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
                >
                  <option value="">Pilih kategori...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Deskripsi</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3}
                  placeholder="Deskripsi produk..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost flex-1 py-2.5">
                  Batal
                </button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 py-2.5 flex items-center justify-center gap-2">
                  {saving && <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {saving ? 'Menyimpan...' : (editing ? 'Simpan Perubahan' : 'Tambah Produk')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
