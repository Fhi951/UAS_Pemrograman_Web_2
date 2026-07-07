import { useState, useEffect } from 'react';
import { Trash2, Mail, Clock, Eye, X } from 'lucide-react';
import { getMessages, deleteMessage } from '../../services/messageService';
import { TableRowSkeleton } from '../../components/SkeletonLoader';
import toast from 'react-hot-toast';

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await getMessages();
      setMessages(res.data.data);
    } catch {
      toast.error('Gagal memuat pesan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Hapus pesan ini?')) return;
    try {
      await deleteMessage(id);
      toast.success('Pesan dihapus.');
      setSelected(null);
      fetchAll();
    } catch {
      toast.error('Gagal menghapus pesan.');
    }
  };

  return (
    <div className="page-enter">
      <div className="mb-6">
        <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">Admin</span>
        <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Messages
        </h1>
        <p className="text-gray-500 text-sm mt-1">{messages.length} pesan masuk</p>
      </div>

      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Pengirim', 'Email', 'Subject', 'Tanggal', 'Aksi'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />)
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16">
                    <Mail size={40} className="text-gray-700 mx-auto mb-3" />
                    <p className="text-gray-600">Belum ada pesan masuk.</p>
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-red-600/20 border border-red-600/30 rounded-full flex items-center justify-center text-xs font-bold text-red-400">
                          {msg.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-white font-medium">{msg.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{msg.email}</td>
                    <td className="px-4 py-3 text-gray-300 max-w-xs truncate">{msg.subject}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                        <Clock size={12} />
                        {new Date(msg.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelected(msg)}
                          className="w-8 h-8 rounded-lg bg-green-900/30 hover:bg-green-800/50 text-green-400 flex items-center justify-center transition-all"
                          title="Lihat detail"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="w-8 h-8 rounded-lg bg-red-900/30 hover:bg-red-800/50 text-red-400 flex items-center justify-center transition-all"
                          title="Hapus pesan"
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

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-dark rounded-2xl border border-white/10 w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-red-600/20 border border-red-600/30 rounded-full flex items-center justify-center text-sm font-bold text-red-400">
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-semibold">{selected.name}</p>
                  <p className="text-gray-500 text-xs">{selected.email}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Subject</p>
                <p className="text-white font-semibold">{selected.subject}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Pesan</p>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 text-xs">
                <Clock size={12} />
                Diterima: {new Date(selected.createdAt).toLocaleString('id-ID')}
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-white/10">
              <button onClick={() => setSelected(null)} className="btn-ghost flex-1 py-2.5">Tutup</button>
              <button onClick={() => handleDelete(selected.id)} className="flex-1 py-2.5 bg-red-900/50 hover:bg-red-800/50 text-red-400 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
                <Trash2 size={15} /> Hapus Pesan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
