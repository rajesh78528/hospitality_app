import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, Wifi, Car, Utensils } from 'lucide-react';
import { Hotel } from '@/data/hotels';
import { cn } from '@/lib/utils';

interface HotelCardProps {
  hotel: Hotel;
  className?: string;
}

export function HotelCard({ hotel, className }: HotelCardProps) {
  return (
    <div className={cn("group relative overflow-hidden rounded-xl bg-card border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1", className)}>
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className="text-white font-semibold">₹ {hotel.price.toLocaleString()}</span>
          <span className="text-xs text-gray-300 ml-1">/ night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
              {hotel.name}
            </h3>
            <div className="flex items-center text-sm text-gray-400">
              <MapPin className="w-4 h-4 mr-1 text-primary" />
              {hotel.location}
            </div>
          </div>
          <div className="flex items-center bg-primary/10 px-2 py-1 rounded border border-primary/20">
            <Star className="w-4 h-4 text-primary fill-primary mr-1" />
            <span className="font-bold text-primary">{hotel.rating}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-border/50 my-4" />

        {/* Footer / Amenities (Mock) */}
        <div className="flex items-center justify-between">
          <div className="flex gap-3 text-gray-400 text-sm">
            {hotel.amenities.slice(0, 3).map((amenity, i) => (
              <span key={i} className="bg-secondary/50 px-2 py-0.5 rounded text-xs border border-white/5">{amenity}</span>
            ))}
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
