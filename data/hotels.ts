export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  amenities: string[];
}

export const hotels: Hotel[] = [
  {
    id: '1',
    name: 'The Royal Plaza',
    location: 'Mumbai, India',
    rating: 4.8,
    reviews: 1240,
    price: 15000,
    image: '/hotel-1.png',
    amenities: ['Spa', 'Pool', 'Gym', 'WiFi']
  },
  {
    id: '2',
    name: 'Grand Horizon',
    location: 'Bangalore, India',
    rating: 4.5,
    reviews: 850,
    price: 8500,
    image: '/hotel-1.png',
    amenities: ['Business Center', 'Bar', 'WiFi']
  },
  {
    id: '3',
    name: 'Seaside Resort',
    location: 'Goa, India',
    rating: 4.9,
    reviews: 2100,
    price: 25000,
    image: '/hotel-1.png',
    amenities: ['Beach Access', 'Pool', 'Breakfast']
  },
  {
    id: '4',
    name: 'Mountain Retreat',
    location: 'Manali, India',
    rating: 4.7,
    reviews: 600,
    price: 12000,
    image: '/hotel-1.png',
    amenities: ['Hiking', 'Fireplace', 'View']
  },
  {
    id: '5',
    name: 'Urban Chic Hotel',
    location: 'Delhi, India',
    rating: 4.6,
    reviews: 1500,
    price: 10500,
    image: '/hotel-1.png',
    amenities: ['Metro Access', 'Rooftop Bar', 'Gym']
  },
  {
    id: '6',
    name: 'Lakeside Palace',
    location: 'Udaipur, India',
    rating: 4.9,
    reviews: 3000,
    price: 35000,
    image: '/hotel-1.webp',
    amenities: ['Lake View', 'Heritage', 'Luxury']
  }
];
