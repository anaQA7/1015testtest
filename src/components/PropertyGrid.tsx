import PropertyCard from "./PropertyCard";

const mockProperties = [
  {
    id: "1",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80"
    ],
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    host: "Sarah",
    dates: "Nov 5-10",
    price: 245,
    rating: 4.9,
    reviewCount: 127,
    isSuperhost: true
  },
  {
    id: "2",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&q=80"
    ],
    title: "Modern Beachfront Villa",
    location: "Malibu, California",
    host: "Michael",
    dates: "Dec 1-6",
    price: 450,
    rating: 4.8,
    reviewCount: 89,
    isSuperhost: false
  },
  {
    id: "3",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&q=80",
      "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=400&q=80"
    ],
    title: "Rustic Treehouse Retreat",
    location: "Portland, Oregon",
    host: "Emma",
    dates: "Nov 15-20",
    price: 180,
    rating: 4.95,
    reviewCount: 203,
    isSuperhost: true
  },
  {
    id: "4",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80"
    ],
    title: "Luxury Downtown Loft",
    location: "New York, New York",
    host: "David",
    dates: "Nov 8-12",
    price: 320,
    rating: 4.7,
    reviewCount: 156,
    isSuperhost: false
  },
  {
    id: "5",
    images: [
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=400&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80"
    ],
    title: "Desert Oasis Dome",
    location: "Joshua Tree, California",
    host: "Luna",
    dates: "Dec 10-15",
    price: 195,
    rating: 4.85,
    reviewCount: 74,
    isSuperhost: true
  },
  {
    id: "6",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80"
    ],
    title: "Lakeside Log Cabin",
    location: "Lake Tahoe, Nevada",
    host: "James",
    dates: "Nov 22-27",
    price: 275,
    rating: 4.92,
    reviewCount: 98,
    isSuperhost: true
  },
  {
    id: "7",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80"
    ],
    title: "Historic Brownstone",
    location: "Boston, Massachusetts",
    host: "Rachel",
    dates: "Dec 5-9",
    price: 285,
    rating: 4.6,
    reviewCount: 142,
    isSuperhost: false
  },
  {
    id: "8",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80"
    ],
    title: "Coastal Cottage",
    location: "Cape Cod, Massachusetts",
    host: "Oliver",
    dates: "Nov 18-23",
    price: 220,
    rating: 4.88,
    reviewCount: 167,
    isSuperhost: true
  }
];

export default function PropertyGrid() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProperties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </div>
  );
}