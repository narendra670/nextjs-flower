export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-green-400 mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=1974&auto=format&fit=crop'), linear-gradient(135deg, #f0fdf4, #dcfce7)`,
              }}
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-gray-800">
              Our Passion for Flowers
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              At Blooming Petals, we believe every flower tells a story. Founded in 2015, 
              we have been crafting exquisite floral arrangements that capture emotions and 
              create lasting memories.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our team of skilled florists hand-selects the freshest blooms from sustainable 
              farms worldwide, ensuring each arrangement is a masterpiece of color, texture, 
              and fragrance.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-500">500+</div>
                <div className="text-gray-500 mt-1">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-500">1000+</div>
                <div className="text-gray-500 mt-1">Arrangements</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-500">8+</div>
                <div className="text-gray-500 mt-1">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
