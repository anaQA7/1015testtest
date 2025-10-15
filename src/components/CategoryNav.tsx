import { Home, Mountain, Waves, TreePine, Building, Tent, Castle, Sailboat } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { icon: Home, label: "Tiny homes", active: false },
  { icon: Mountain, label: "Cabins", active: true },
  { icon: Waves, label: "Beachfront", active: false },
  { icon: TreePine, label: "Treehouses", active: false },
  { icon: Building, label: "Amazing views", active: false },
  { icon: Tent, label: "Camping", active: false },
  { icon: Castle, label: "Castles", active: false },
  { icon: Sailboat, label: "Boats", active: false },
];

export default function CategoryNav() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-8 py-4 overflow-x-auto scrollbar-hide">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className={`flex flex-col items-center space-y-2 min-w-fit px-4 py-2 rounded-lg transition-colors ${
                  category.active
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-medium whitespace-nowrap">{category.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}