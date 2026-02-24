'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { restaurants } from '@/data/restaurants';
import { ScoreBadge } from '@/components/ScoreBadge';
import { Chip } from '@/components/Chip';
import { MapPin, Phone, Clock, DollarSign, ArrowLeft } from 'lucide-react';

export default function RestaurantDetails() {
  const params = useParams();
  const id = params.id as string;
  const restaurant = restaurants.find(r => r.id === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'menu' | 'review' | 'photos'>('overview');

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-parchment flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-espresso mb-2">Restaurant not found</h2>
          <Link href="/" className="text-terracotta hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment pb-20 md:pb-8">
      {/* Back Button */}
      <div className="max-w-5xl mx-auto px-6 pt-6">
        <Link href="/" className="inline-flex items-center gap-2 text-cocoa hover:text-espresso transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to explore</span>
        </Link>
      </div>

      {/* Header */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <div className="aspect-[21/9] rounded-[14px] overflow-hidden mb-6">
          <img
            src={restaurant.coverImage}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-espresso mb-3">
              {restaurant.name}
            </h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {restaurant.cuisine.map(cuisine => (
                <Chip key={cuisine}>{cuisine}</Chip>
              ))}
              <Chip>{restaurant.priceRange}</Chip>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-cream border border-warm-sand rounded-[14px] p-5">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-oat mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-oat">Area</p>
                <p className="text-sm text-espresso">{restaurant.area}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-oat mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-oat">Hours</p>
                <p className="text-sm text-espresso">{restaurant.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <DollarSign className="w-4 h-4 text-oat mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-oat">Price</p>
                <p className="text-sm text-espresso">{restaurant.priceRange}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-oat mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-oat">Phone</p>
                <p className="text-sm text-espresso">{restaurant.phone}</p>
              </div>
            </div>
          </div>

          {/* Scores */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
              <ScoreBadge score={restaurant.criticScore} size="lg" />
              <p className="text-cocoa mt-3 italic">&quot;{restaurant.criticVerdict}&quot;</p>
            </div>
            <div className="bg-cream border border-warm-sand rounded-[14px] p-6 flex flex-col justify-center">
              <p className="text-oat text-sm mb-2">Audience Score</p>
              <div className="inline-flex items-center gap-2 bg-butter-cream text-cocoa px-5 py-2.5 rounded-full border border-warm-sand w-fit">
                <span className="text-sm">Launching soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-5xl mx-auto px-6 pb-6 border-b border-warm-sand">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <Chip
            active={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </Chip>
          <Chip
            active={activeTab === 'menu'}
            onClick={() => setActiveTab('menu')}
          >
            Menu Ratings
          </Chip>
          <Chip
            active={activeTab === 'review'}
            onClick={() => setActiveTab('review')}
          >
            Review
          </Chip>
          <Chip
            active={activeTab === 'photos'}
            onClick={() => setActiveTab('photos')}
          >
            Photos
          </Chip>
        </div>
      </section>

      {/* Tab Content */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="prose max-w-none">
              <p className="text-cocoa leading-relaxed">{restaurant.overview}</p>
            </div>

            <div className="bg-terracotta-tint border border-terracotta/20 rounded-[14px] p-6">
              <p className="text-espresso italic leading-relaxed">
                &quot;{restaurant.vibeSummary}&quot;
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif text-xl text-espresso mb-3">Best time to visit</h3>
                <p className="text-cocoa">{restaurant.bestTime}</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-espresso mb-3">Who it&apos;s for</h3>
                <p className="text-cocoa">{restaurant.whoItsFor}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="space-y-6">
            {restaurant.menuRatings.map(category => (
              <div key={category.category} className="bg-cream border border-warm-sand rounded-[14px] p-6">
                <h3 className="font-serif text-xl text-espresso mb-4">{category.category}</h3>
                <div className="space-y-3">
                  {category.dishes.map(dish => (
                    <div key={dish.name} className="flex items-start justify-between gap-4 pb-3 border-b border-warm-sand last:border-0 last:pb-0">
                      <div className="flex-1">
                        <p className="text-espresso font-medium mb-1">{dish.name}</p>
                        <p className="text-sm text-cocoa">{dish.note}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <ScoreBadge score={dish.rating} label="" size="sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'review' && (
          <div className="space-y-8">
            <div className="prose max-w-none">
              <div className="text-cocoa leading-relaxed space-y-4">
                {restaurant.review.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="bg-terracotta-tint border border-terracotta/20 rounded-[14px] p-6">
              <p className="text-espresso italic text-lg leading-relaxed">
                &quot;{restaurant.criticVerdict}&quot;
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
                <h3 className="font-serif text-xl text-espresso mb-4">What works</h3>
                <ul className="space-y-2">
                  {restaurant.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-terracotta mt-1">✓</span>
                      <span className="text-cocoa">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
                <h3 className="font-serif text-xl text-espresso mb-4">Room for improvement</h3>
                <ul className="space-y-2">
                  {restaurant.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-oat mt-1">○</span>
                      <span className="text-cocoa">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {restaurant.photos.map((photo, index) => (
              <div key={index} className="aspect-[4/3] rounded-[14px] overflow-hidden">
                <img
                  src={photo}
                  alt={`${restaurant.name} photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
