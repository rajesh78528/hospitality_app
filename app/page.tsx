import { hotels } from '@/data/hotels';
import { HotelCard } from '@/components/HotelCard';

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-b from-primary/10 to-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white mb-4">
            Find Your Next Luxury Stay
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Discover handpicked premium hotels and resorts for your ultimate vacation.
          </p>
        </div>
      </section>

      {/* Filter / Sort Bar (Mock) */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-4 items-center justify-between text-sm text-gray-400 mb-8 border-b border-white/5 pb-4">
          <span>{hotels.length} properties found</span>
          <div className="flex gap-4">
            <button className="hover:text-primary transition-colors">Recommended</button>
            <button className="hover:text-primary transition-colors">Price: Low to High</button>
            <button className="hover:text-primary transition-colors">Rating</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </main>
  );
}
