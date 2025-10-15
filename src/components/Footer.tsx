import { Globe, Facebook, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">AirCover</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Anti-discrimination</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Disability support</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Cancellation options</a></li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Hosting</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Airbnb your home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">AirCover for Hosts</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Hosting resources</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Community forum</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Hosting responsibly</a></li>
            </ul>
          </div>

          {/* Airbnb */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Airbnb</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Newsroom</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">New features</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Careers</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Investors</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Gift cards</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Privacy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Sitemap</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Contact</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>© 2024 Airbnb, Inc.</span>
            <span>·</span>
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:text-gray-900">Terms</a>
            <span>·</span>
            <a href="#" className="hover:text-gray-900">Sitemap</a>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
              <Globe className="h-4 w-4 mr-2" />
              English (US)
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
              $ USD
            </Button>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}