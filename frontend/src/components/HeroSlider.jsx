import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    img: '/src/assets/slider_corolla.jpg',
    title: 'Toyota Corolla AE86',
    sub: 'Legendary drift machine with full performance upgrade',
  },
  {
    img: '/src/assets/slider_f150.jpg',
    title: 'Ford F-150 Raptor',
    sub: 'Off-road beast with turbo and suspension kit',
  },
  {
    img: '/src/assets/slider_997.jpg',
    title: 'Porsche 997 GT3',
    sub: 'Track-ready precision with every part engineered to perfection',
  },
  {
    img: '/src/assets/slider_s14.jpg',
    title: 'Nissan Silvia S14',
    sub: 'Iconic JDM with turbo kit and coilover suspension',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = useCallback(
    (dir) => {
      if (animating) return;
      setAnimating(true);
      setCurrent((prev) => (prev + dir + slides.length) % slides.length);
      setTimeout(() => setAnimating(false), 600);
    },
    [animating]
  );

  useEffect(() => {
    const timer = setInterval(() => go(1), 5000);
    return () => clearInterval(timer);
  }, [go]);

  return (
    <div className="relative h-[85vh] min-h-[500px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80';
            }}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
              <div
                className={`transition-all duration-700 delay-200 ${
                  i === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-400 border border-red-500/30 bg-red-950/30 rounded-full mb-4">
                  Performance Parts
                </span>
                <h1
                  className="text-5xl sm:text-7xl font-black text-white mb-4 leading-tight"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {slide.title}
                </h1>
                <p className="text-gray-300 text-lg max-w-md mb-8">{slide.sub}</p>
                <div className="flex gap-3">
                  <a href="/shop" className="btn-primary text-base px-6 py-2.5">
                    Shop Now
                  </a>
                  <a href="/gallery" className="btn-ghost text-base px-6 py-2.5">
                    View Gallery
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Nav arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-all"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-all"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setAnimating(false); setCurrent(i); }}
            className={`transition-all duration-300 rounded-full ${
              i === current ? 'w-8 h-2 bg-red-500' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
