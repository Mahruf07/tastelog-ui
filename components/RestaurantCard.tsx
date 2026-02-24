import Link from 'next/link';
import { Restaurant } from '../data/restaurants';
import { ScoreBadge } from './ScoreBadge';
import { Chip } from './Chip';
import { ArrowRight } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <div className="bg-cream border border-warm-sand rounded-[14px] overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={restaurant.coverImage}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        
        <div className="p-5 space-y-3">
          <div>
            <h3 className="font-serif text-xl text-espresso mb-1">{restaurant.name}</h3>
            <p className="text-sm text-cocoa">
              {restaurant.area} • {restaurant.cuisine.join(', ')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {restaurant.cuisine.map((cuisine) => (
              <Chip key={cuisine} className="cursor-default pointer-events-none">
                {cuisine}
              </Chip>
            ))}
            <Chip className="cursor-default pointer-events-none">
              {restaurant.priceRange}
            </Chip>
          </div>

          <div className="flex items-center justify-between pt-2">
            <ScoreBadge score={restaurant.criticScore} size="sm" />
            <span className="text-xs text-oat bg-butter-cream px-3 py-1 rounded-full border border-warm-sand">
              Audience: Coming soon
            </span>
          </div>

          <p className="text-sm text-cocoa italic border-l-2 border-terracotta-tint pl-3">
            {restaurant.vibeSummary}
          </p>

          <div className="flex items-center gap-2 text-terracotta text-sm pt-2 group-hover:gap-3 transition-all">
            <span>View review</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
