'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ScoreBadge } from '@/components/ScoreBadge';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

interface DishRating {
  id: string;
  name: string;
  rating: number;
  note: string;
}

interface MenuCategory {
  id: string;
  category: string;
  dishes: DishRating[];
}

export default function AddReview() {
  const [restaurantName, setRestaurantName] = useState('');
  const [area, setArea] = useState('');
  const [cuisine, setCuisine] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<'৳' | '৳৳' | '৳৳৳'>('৳৳');
  const [criticScore, setCriticScore] = useState(7.5);
  const [verdict, setVerdict] = useState('');
  const [overview, setOverview] = useState('');
  const [review, setReview] = useState('');
  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>([
    {
      id: '1',
      category: '',
      dishes: [{ id: '1', name: '', rating: 7.0, note: '' }]
    }
  ]);

  const cuisineOptions = ['Bengali', 'Kebab', 'Cafe', 'Western', 'Biryani', 'Asian', 'Noodles', 'Burgers', 'Desserts'];

  const toggleCuisine = (c: string) => {
    if (cuisine.includes(c)) {
      setCuisine(cuisine.filter(item => item !== c));
    } else {
      setCuisine([...cuisine, c]);
    }
  };

  const addMenuCategory = () => {
    setMenuCategories([
      ...menuCategories,
      {
        id: Date.now().toString(),
        category: '',
        dishes: [{ id: Date.now().toString(), name: '', rating: 7.0, note: '' }]
      }
    ]);
  };

  const removeMenuCategory = (categoryId: string) => {
    setMenuCategories(menuCategories.filter(cat => cat.id !== categoryId));
  };

  const addDish = (categoryId: string) => {
    setMenuCategories(menuCategories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          dishes: [...cat.dishes, { id: Date.now().toString(), name: '', rating: 7.0, note: '' }]
        };
      }
      return cat;
    }));
  };

  const removeDish = (categoryId: string, dishId: string) => {
    setMenuCategories(menuCategories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          dishes: cat.dishes.filter(dish => dish.id !== dishId)
        };
      }
      return cat;
    }));
  };

  const updateCategory = (categoryId: string, newName: string) => {
    setMenuCategories(menuCategories.map(cat =>
      cat.id === categoryId ? { ...cat, category: newName } : cat
    ));
  };

  const updateDish = (categoryId: string, dishId: string, field: keyof DishRating, value: string | number) => {
    setMenuCategories(menuCategories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          dishes: cat.dishes.map(dish =>
            dish.id === dishId ? { ...dish, [field]: value } : dish
          )
        };
      }
      return cat;
    }));
  };

  return (
    <div className="min-h-screen bg-parchment pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Link href="/" className="inline-flex items-center gap-2 text-cocoa hover:text-espresso transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to explore</span>
        </Link>

        <h1 className="font-serif text-3xl md:text-4xl text-espresso mb-8">Add Restaurant Review</h1>

        <div className="grid lg:grid-cols-[1fr,400px] gap-8">
          {/* Left: Form */}
          <div className="space-y-8">
            {/* Restaurant Info */}
            <section className="bg-cream border border-warm-sand rounded-[14px] p-6 space-y-5">
              <h2 className="font-serif text-2xl text-espresso">Restaurant Information</h2>

              <div>
                <label className="block text-sm text-cocoa mb-2">Restaurant Name</label>
                <input
                  type="text"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  placeholder="e.g., Sultan&apos;s Dine"
                  className="w-full px-4 py-2.5 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block text-sm text-cocoa mb-2">Area</label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g., Banani"
                  className="w-full px-4 py-2.5 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block text-sm text-cocoa mb-2">Cuisine (select multiple)</label>
                <div className="flex flex-wrap gap-2">
                  {cuisineOptions.map(c => (
                    <Chip
                      key={c}
                      active={cuisine.includes(c)}
                      onClick={() => toggleCuisine(c)}
                    >
                      {c}
                    </Chip>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-cocoa mb-2">Price Range</label>
                <div className="flex gap-2">
                  {(['৳', '৳৳', '৳৳৳'] as const).map(price => (
                    <Chip
                      key={price}
                      active={priceRange === price}
                      onClick={() => setPriceRange(price)}
                    >
                      {price}
                    </Chip>
                  ))}
                </div>
              </div>
            </section>

            {/* Scores */}
            <section className="bg-cream border border-warm-sand rounded-[14px] p-6 space-y-5">
              <h2 className="font-serif text-2xl text-espresso">Critic Score</h2>

              <div>
                <label className="block text-sm text-cocoa mb-2">Score (0-10)</label>
                <div className="flex gap-4 items-center">
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.1"
                    value={criticScore}
                    onChange={(e) => setCriticScore(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-butter-cream rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-terracotta"
                  />
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={criticScore}
                    onChange={(e) => setCriticScore(parseFloat(e.target.value) || 0)}
                    className="w-20 px-3 py-2 bg-parchment border border-warm-sand rounded-[14px] text-espresso text-center focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-cocoa mb-2">Verdict (one-liner)</label>
                <input
                  type="text"
                  value={verdict}
                  onChange={(e) => setVerdict(e.target.value)}
                  placeholder="e.g., Cozy spot with excellent kebabs"
                  className="w-full px-4 py-2.5 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
                />
              </div>
            </section>

            {/* Menu Ratings */}
            <section className="bg-cream border border-warm-sand rounded-[14px] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-espresso">Menu Ratings</h2>
                <Button variant="secondary" onClick={addMenuCategory}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              </div>

              <div className="space-y-6">
                {menuCategories.map((category) => (
                  <div key={category.id} className="border border-warm-sand rounded-[14px] p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={category.category}
                        onChange={(e) => updateCategory(category.id, e.target.value)}
                        placeholder="Category name (e.g., Kebabs)"
                        className="flex-1 px-3 py-2 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                      />
                      {menuCategories.length > 1 && (
                        <button
                          onClick={() => removeMenuCategory(category.id)}
                          className="p-2 text-oat hover:text-terracotta transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      {category.dishes.map((dish) => (
                        <div key={dish.id} className="grid grid-cols-[1fr,80px,1fr,auto] gap-2 items-start bg-parchment p-3 rounded-lg">
                          <input
                            type="text"
                            value={dish.name}
                            onChange={(e) => updateDish(category.id, dish.id, 'name', e.target.value)}
                            placeholder="Dish name"
                            className="px-3 py-1.5 bg-cream border border-warm-sand rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-terracotta/30"
                          />
                          <input
                            type="number"
                            min="0"
                            max="10"
                            step="0.1"
                            value={dish.rating}
                            onChange={(e) => updateDish(category.id, dish.id, 'rating', parseFloat(e.target.value) || 0)}
                            className="px-2 py-1.5 bg-cream border border-warm-sand rounded-lg text-sm text-center focus:outline-none focus:ring-1 focus:ring-terracotta/30"
                          />
                          <input
                            type="text"
                            value={dish.note}
                            onChange={(e) => updateDish(category.id, dish.id, 'note', e.target.value)}
                            placeholder="Quick note"
                            className="px-3 py-1.5 bg-cream border border-warm-sand rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-terracotta/30"
                          />
                          {category.dishes.length > 1 && (
                            <button
                              onClick={() => removeDish(category.id, dish.id)}
                              className="p-1.5 text-oat hover:text-terracotta transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => addDish(category.id)}
                      className="text-sm text-terracotta hover:text-terracotta/80 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Add dish
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Write-up */}
            <section className="bg-cream border border-warm-sand rounded-[14px] p-6 space-y-5">
              <h2 className="font-serif text-2xl text-espresso">Write-up</h2>

              <div>
                <label className="block text-sm text-cocoa mb-2">Overview (short intro)</label>
                <textarea
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  placeholder="Brief introduction to the restaurant..."
                  rows={3}
                  className="w-full px-4 py-3 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-cocoa mb-2">Full Review</label>
                <textarea
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Write your detailed review here..."
                  rows={10}
                  className="w-full px-4 py-3 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none"
                />
              </div>
            </section>

            <div className="flex gap-4">
              <Button variant="primary" className="flex-1">
                Publish Review
              </Button>
              <Button variant="secondary">
                Save Draft
              </Button>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <h3 className="font-serif text-lg text-espresso">Preview</h3>

              <div className="bg-cream border border-warm-sand rounded-[14px] overflow-hidden">
                <div className="aspect-[4/3] bg-butter-cream flex items-center justify-center">
                  <span className="text-oat text-sm">Restaurant Photo</span>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-serif text-xl text-espresso mb-1">
                      {restaurantName || 'Restaurant Name'}
                    </h3>
                    <p className="text-sm text-cocoa">
                      {area || 'Area'} {cuisine.length > 0 && `• ${cuisine.join(', ')}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cuisine.length > 0 ? (
                      cuisine.map(c => <Chip key={c} className="cursor-default pointer-events-none">{c}</Chip>)
                    ) : (
                      <Chip className="cursor-default pointer-events-none">Cuisine</Chip>
                    )}
                    <Chip className="cursor-default pointer-events-none">{priceRange}</Chip>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <ScoreBadge score={criticScore} size="sm" />
                    <span className="text-xs text-oat bg-butter-cream px-3 py-1 rounded-full border border-warm-sand">
                      Audience: Coming soon
                    </span>
                  </div>

                  {verdict && (
                    <p className="text-sm text-cocoa italic border-l-2 border-terracotta-tint pl-3">
                      {verdict}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
