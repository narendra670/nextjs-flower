const services = [
  {
    title: "Wedding Flowers",
    description: "Bridal bouquets, centerpieces, and venue decorations to make your special day unforgettable.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Event Decoration",
    description: "Corporate events, parties, and celebrations adorned with stunning floral designs.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Custom Bouquets",
    description: "Personalized arrangements crafted to your taste for any occasion or sentiment.",
    image: "https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Flower Subscription",
    description: "Fresh blooms delivered to your home or office weekly, monthly, or bi-weekly.",
    image: "https://images.unsplash.com/photo-1599831481729-19759337e0d2?q=80&w=1974&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-green-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-green-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we provide floral services that bring your vision to life.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${service.image}'), linear-gradient(135deg, #f0fdf4, #dcfce7)` }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
