import Link from 'next/link';
import { Search } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-parchment/95 backdrop-blur-sm border-b border-warm-sand">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-terracotta rounded-lg flex items-center justify-center">
            <span className="text-cream text-lg font-bold">D</span>
          </div>
          <span className="font-serif font-semibold text-lg text-espresso">Dhaka Eats</span>
        </Link>

        <div className="hidden md:flex items-center gap-1 flex-1 max-w-xl mx-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-oat" />
            <input
              type="text"
              placeholder="Search restaurants, dishes, areas…"
              className="w-full pl-10 pr-4 py-2 bg-cream border border-warm-sand rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm text-cocoa hover:text-espresso transition-colors">
            Explore
          </Link>
          <Link href="/" className="text-sm text-cocoa hover:text-espresso transition-colors">
            Top Rated
          </Link>
          <Link href="/" className="text-sm text-cocoa hover:text-espresso transition-colors">
            New
          </Link>
          <Link href="/style-guide" className="text-sm text-cocoa hover:text-espresso transition-colors">
            Style Guide
          </Link>
          <Link href="/add-review" className="text-sm text-terracotta hover:text-terracotta/80 transition-colors">
            Add Review
          </Link>
        </div>
      </div>
    </nav>
  );
}