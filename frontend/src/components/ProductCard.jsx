import { ShoppingCart, Tag } from 'lucide-react';

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

export default function ProductCard({ product, onAddToCart }) {
  const imgSrc = product.image
    ? product.image.startsWith('/uploads')
      ? `http://localhost:5000${product.image}`
      : product.image
    : 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80';

  return (
    <div className="gradient-border hover-lift group cursor-pointer bg-[#111]">
      {/* Image */}
      <div className="product-img-wrap h-48 relative overflow-hidden rounded-t-xl">
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80';
          }}
        />
        {/* Stock badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              product.stock > 0 ? 'bg-green-900/80 text-green-400' : 'bg-red-900/80 text-red-400'
            }`}
          >
            {product.stock > 0 ? `Stok: ${product.stock}` : 'Habis'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        {product.category && (
          <div className="flex items-center gap-1 mb-2">
            <Tag size={11} className="text-red-500" />
            <span className="text-xs text-red-400 uppercase tracking-wider font-medium">
              {product.category.name}
            </span>
          </div>
        )}

        <h3 className="text-white font-bold text-lg mb-1 line-clamp-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{product.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-red-400 font-bold text-lg" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            {formatRupiah(product.price)}
          </span>
          {onAddToCart && (
            <button
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-red-600/30"
            >
              <ShoppingCart size={14} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
