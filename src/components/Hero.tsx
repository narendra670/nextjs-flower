export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490750967868-88aa4f44baee?q=80&w=2070&auto=format&fit=crop'), linear-gradient(135deg, #f0fdf4, #dcfce7, #bbf7d0)`,
        }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Blooming<span className="text-green-300"> Petals</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Bringing nature&apos;s beauty to your doorstep with handcrafted floral arrangements for every occasion.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#services"
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-colors"
          >
            Our Services
          </a>
          <a
            href="#gallery"
            className="bg-white/20 hover:bg-white/30 text-white border-2 border-white px-8 py-3 rounded-full text-lg font-semibold transition-colors backdrop-blur-sm"
          >
            View Gallery
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
