import { Heart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  id: string;
  images: string[];
  title: string;
  location: string;
  host: string;
  dates: string;
  price: number;
  rating: number;
  reviewCount: number;
  isSuperhost?: boolean;
}

export default function PropertyCard({
  id = "1",
  images = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80"
  ],
  title = "Cozy Mountain Cabin",
  location = "Aspen, Colorado",
  host = "Sarah",
  dates = "Nov 5-10",
  price = 245,
  rating = 4.9,
  reviewCount = 127,
  isSuperhost = true
}: PropertyCardProps) {
  return (
    <Card className="group cursor-pointer border-0 shadow-none hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-0">
        {/* Image Carousel */}
        <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full"
          >
            <Heart className="h-4 w-4" />
          </Button>
          {isSuperhost && (
            <Badge className="absolute top-3 left-3 bg-white text-gray-900 hover:bg-white">
              Superhost
            </Badge>
          )}
        </div>

        {/* Property Details */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate">{title}</h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-current text-gray-900" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-sm text-gray-500">({reviewCount})</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm">{location}</p>
          <p className="text-gray-600 text-sm">Hosted by {host}</p>
          <p className="text-gray-600 text-sm">{dates}</p>
          
          <div className="pt-1">
            <span className="font-semibold text-gray-900">${price}</span>
            <span className="text-gray-600 text-sm"> night</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}