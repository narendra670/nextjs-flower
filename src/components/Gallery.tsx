const images = [
  {
    url: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1974&auto=format&fit=crop",
    title: "Spring Roses",
  },
  {
    url: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?q=80&w=1974&auto=format&fit=crop",
    title: "Tulip Garden",
  },
  {
    url: "https://images.unsplash.com/photo-1490750967868-88aa4f44baee?q=80&w=2070&auto=format&fit=crop",
    title: "Sunflower Field",
  },
  {
    url: "https://images.unsplash.com/photo-1491147334573-44cbb4602074?q=80&w=1974&auto=format&fit=crop",
    title: "Lavender Dreams",
  },
  {
    url: "https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=1974&auto=format&fit=crop",
    title: "Cherry Blossom",
  },
  {
    url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop",
    title: "Wildflower Mix",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Gallery
          </h2>
          <div className="w-24 h-1 bg-green-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A glimpse into our world of colors, textures, and floral artistry.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative h-72 rounded-xl overflow-hidden shadow-md cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                style={{ backgroundImage: `url('${image.url}'), linear-gradient(135deg, #f0fdf4, #dcfce7, #bbf7d0)` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
