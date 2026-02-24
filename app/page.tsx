'use client';

import { useState } from 'react';
import { restaurants } from '@/data/restaurants';
import { RestaurantCard } from '@/components/RestaurantCard';
import { Chip } from '@/components/Chip';
import { Button } from '@/components/Button';
import { SlidersHorizontal } from 'lucide-react';

const areas = ['All', 'Banani', 'Dhanmondi', 'Gulshan', 'Bashundhara', 'Uttara', 'Mirpur'];
const cuisines = ['All', 'Bengali', 'Kebab', 'Cafe', 'Biryani', 'Asian', 'Burgers', 'Desserts'];
const priceRanges = ['All', '৳', '৳৳', '৳৳৳'];

export default function Home() {
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');

  const filteredRestaurants = restaurants.filter(restaurant => {
    const areaMatch = selectedArea === 'All' || restaurant.area === selectedArea;
    const cuisineMatch = selectedCuisine === 'All' || restaurant.cuisine.includes(selectedCuisine);
    const priceMatch = selectedPrice === 'All' || restaurant.priceRange === selectedPrice;
    return areaMatch && cuisineMatch && priceMatch;
  });

  return (
    <div className="min-h-screen bg-parchment pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso mb-4">
            Warm, honest reviews of Dhaka&apos;s food.
          </h1>
          <p className="text-lg md:text-xl text-cocoa mb-8">
            Critic scores, dish-by-dish notes, and cozy recommendations.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Explore</Button>
            <Button variant="ghost" className="text-base">See top rated →</Button>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-6 pb-8 border-b border-warm-sand">
        <div className="flex items-center gap-3 mb-4">
          <SlidersHorizontal className="w-5 h-5 text-oat" />
          <span className="text-sm font-medium text-cocoa">Filters</span>
        </div>

        <div className="space-y-4">
          {/* Area Filter */}
          <div>
            <label className="text-sm text-cocoa mb-2 block">Area</label>
            <div className="flex flex-wrap gap-2">
              {areas.map(area => (
                <Chip
                  key={area}
                  active={selectedArea === area}
                  onClick={() => setSelectedArea(area)}
                >
                  {area}
                </Chip>
              ))}
            </div>
          </div>

          {/* Cuisine Filter */}
          <div>
            <label className="text-sm text-cocoa mb-2 block">Cuisine</label>
            <div className="flex flex-wrap gap-2">
              {cuisines.map(cuisine => (
                <Chip
                  key={cuisine}
                  active={selectedCuisine === cuisine}
                  onClick={() => setSelectedCuisine(cuisine)}
                >
                  {cuisine}
                </Chip>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <label className="text-sm text-cocoa mb-2 block">Price</label>
            <div className="flex flex-wrap gap-2">
              {priceRanges.map(price => (
                <Chip
                  key={price}
                  active={selectedPrice === price}
                  onClick={() => setSelectedPrice(price)}
                >
                  {price}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl text-espresso">
            {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'restaurant' : 'restaurants'}
          </h2>
          <select className="px-4 py-2 bg-cream border border-warm-sand rounded-[14px] text-sm text-cocoa focus:outline-none focus:ring-2 focus:ring-terracotta/30">
            <option>Highest rated</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-16">
            <p className="text-cocoa text-lg">No restaurants match your filters.</p>
            <button
              onClick={() => {
                setSelectedArea('All');
                setSelectedCuisine('All');
                setSelectedPrice('All');
              }}
              className="text-terracotta mt-4 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
