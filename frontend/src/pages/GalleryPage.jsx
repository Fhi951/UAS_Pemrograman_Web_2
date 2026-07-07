import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  { src: '/src/assets/coilover.jpg', title: 'Coilover Suspension', cat: 'Suspension' },
  { src: '/src/assets/muffler.jpg', title: 'Performance Muffler', cat: 'Exhaust' },
  { src: '/src/assets/turbo_kit.jpg', title: 'Turbo Kit', cat: 'Engine' },
  { src: '/src/assets/intercooler.jpg', title: 'Intercooler', cat: 'Cooling' },
  { src: '/src/assets/slider_corolla.jpg', title: 'Toyota Corolla Build', cat: 'Build' },
  { src: '/src/assets/slider_f150.jpg', title: 'Ford F-150 Raptor', cat: 'Build' },
  { src: '/src/assets/slider_997.jpg', title: 'Porsche 997 GT3', cat: 'Build' },
  { src: '/src/assets/slider_s14.jpg', title: 'Nissan Silvia S14', cat: 'Build' },
];

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(galleryImages.map((g) => g.cat))];
  const filtered = filter === 'All' ? galleryImages : galleryImages.filter((g) => g.cat === filter);

  return (
    <div className="page-enter min-h-screen pt-16">
      {/* Banner */}
      <div
        className="relative h-48 flex items-center"
        style={{ backgroundImage: 'url(/src/assets/gallery_bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">AutoParts</span>
          <h1 className="text-4xl font-black text-white mt-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Gallery
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-red-600 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="gallery-grid">
          {filtered.map((img, i) => (
            <div
              key={i}
              onClick={() => setSelected(img)}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer border border-white/5 hover-lift"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&q=80'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{img.title}</p>
                  <p className="text-red-400 text-xs">{img.cat}</p>
                </div>
                <ZoomIn size={20} className="text-white ml-auto" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-all"
            onClick={() => setSelected(null)}
          >
            <X size={20} />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-4">
              <h3 className="text-white text-xl font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{selected.title}</h3>
              <span className="text-red-400 text-sm">{selected.cat}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
