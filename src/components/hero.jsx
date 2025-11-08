// src/components/Hero.jsx
export default function Hero({ query, setQuery }) {
  return (
    <section className="relative">
      <div
        className="w-full h-72 md:h-[520px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=2000&q=80')"
        }}
      />
      <div className="absolute inset-0 hero-gradient flex items-center justify-center">
        <div className="max-w-6xl w-full px-6 text-center">
          <h2 className="text-3xl md:text-5xl text-white font-extrabold drop-shadow-lg">Drive Your Dream Car</h2>
          <p className="text-white/90 mt-3 hidden md:block">Luxury & performance curated for every journey. Explore our collection and book in simple steps.</p>

          {/* search in hero */}
          <div className="mt-6 max-w-2xl mx-auto">
            <div className="flex items-center bg-white rounded-lg overflow-hidden shadow-lg">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search car..."
                className="w-full p-3 text-gray-700 outline-none"
              />
              <button className="bg-yellow-400 px-4 py-2 font-semibold">Search</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
