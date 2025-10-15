import { Search, Calendar, Users, MapPin, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SearchFilters() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Main Search Bar */}
        <Card className="shadow-lg border-0 mb-6">
          <CardContent className="p-0">
            <div className="flex items-center divide-x divide-gray-300 rounded-full">
              {/* Where */}
              <div className="flex-1 px-6 py-4">
                <label className="block text-xs font-semibold text-gray-900 mb-1">
                  Where
                </label>
                <Input
                  placeholder="Search destinations"
                  className="border-0 p-0 text-sm placeholder:text-gray-500 focus-visible:ring-0"
                />
              </div>

              {/* Check in */}
              <div className="flex-1 px-6 py-4">
                <label className="block text-xs font-semibold text-gray-900 mb-1">
                  Check in
                </label>
                <Button variant="ghost" className="p-0 h-auto text-sm text-gray-500 font-normal justify-start">
                  Add dates
                </Button>
              </div>

              {/* Check out */}
              <div className="flex-1 px-6 py-4">
                <label className="block text-xs font-semibold text-gray-900 mb-1">
                  Check out
                </label>
                <Button variant="ghost" className="p-0 h-auto text-sm text-gray-500 font-normal justify-start">
                  Add dates
                </Button>
              </div>

              {/* Who */}
              <div className="flex-1 px-6 py-4">
                <label className="block text-xs font-semibold text-gray-900 mb-1">
                  Who
                </label>
                <Button variant="ghost" className="p-0 h-auto text-sm text-gray-500 font-normal justify-start">
                  Add guests
                </Button>
              </div>

              {/* Search Button */}
              <div className="px-2 py-2">
                <Button className="rounded-full bg-rose-500 hover:bg-rose-600 text-white px-6 py-3">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filter Options */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="rounded-full">
              <MapPin className="h-4 w-4 mr-2" />
              Show map
            </Button>
            <Button variant="outline" className="rounded-full">
              <Calendar className="h-4 w-4 mr-2" />
              Flexible dates
            </Button>
          </div>
          
          <Button variant="outline" className="rounded-full">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>
    </div>
  );
}