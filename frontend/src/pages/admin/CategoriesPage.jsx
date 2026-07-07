import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Tag } from 'lucide-react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/categoryService';
import { TableRowSkeleton } from '../../components/SkeletonLoader';
import toast from 'react-hot-toast';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch {
      toast.error('Gagal memuat kategori');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const openCreate = () => { setEditing(null); setName(''); setModalOpen(true); };
  const openEdit = (c) => { setEditing(c); setName(c.name); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { toast.error('Nama kategori wajib diisi.'); return; }
    setSaving(true);
    try {
      if (editing) {
        await updateCategory(editing.id, { name });
        toast.success('Kategori diperbarui!');
      } else {
        await createCategory({ name });
        toast.success('Kategori ditambahkan!');
      }
      setModalOpen(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan kategori.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, catName) => {
    if (!confirm(`Hapus kategori "${catName}"?`)) return;
    try {
      await deleteCategory(id);
      toast.success('Kategori dihapus.');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menghapus kategori.');
    }
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">Admin</span>
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Categories</h1>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2 px-4 py-2">
          <Plus size={16} /> Tambah Kategori
        </button>
      </div>

      {/* Grid of category cards */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 border border-white/5">
              <div className="skeleton h-5 w-3/4 rounded mb-3" />
              <div className="skeleton h-3 w-1/3 rounded" />
            </div>
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-20">
          <Tag size={48} className="text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500">Belum ada kategori. Tambah kategori pertama!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="glass rounded-2xl p-5 border border-white/5 hover-lift group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-950/50 border border-red-900/30 rounded-xl flex items-center justify-center">
                  <Tag size={18} className="text-red-400" />
                </div>
                <div>
                  <p className="text-white font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{cat.name}</p>
                  <p className="text-gray-500 text-xs">{cat._count?.products || 0} produk</p>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEdit(cat)}
                  className="w-8 h-8 rounded-lg bg-blue-900/30 hover:bg-blue-800/50 text-blue-400 flex items-center justify-center transition-all"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="w-8 h-8 rounded-lg bg-red-900/30 hover:bg-red-800/50 text-red-400 flex items-center justify-center transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Also show table */}
      {!loading && categories.length > 0 && (
        <div className="mt-8 glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-white font-semibold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Tabel Kategori
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['ID', 'Nama Kategori', 'Jumlah Produk', 'Dibuat', 'Aksi'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3 text-gray-600 text-xs">#{cat.id}</td>
                  <td className="px-4 py-3 text-white font-medium">{cat.name}</td>
                  <td className="px-4 py-3">
                    <span className="text-red-400 font-semibold">{cat._count?.products || 0}</span>
                    <span className="text-gray-600 text-xs ml-1">produk</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {new Date(cat.createdAt).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(cat)} className="w-8 h-8 rounded-lg bg-blue-900/30 hover:bg-blue-800/50 text-blue-400 flex items-center justify-center transition-all">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(cat.id, cat.name)} className="w-8 h-8 rounded-lg bg-red-900/30 hover:bg-red-800/50 text-red-400 flex items-center justify-center transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-dark rounded-2xl border border-white/10 w-full max-w-sm">
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {editing ? 'Edit Kategori' : 'Tambah Kategori'}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Nama Kategori</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Engine Performance"
                  autoFocus
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600"
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost flex-1 py-2.5">Batal</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 py-2.5 flex items-center justify-center gap-2">
                  {saving && <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {saving ? 'Menyimpan...' : (editing ? 'Simpan' : 'Tambah')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
