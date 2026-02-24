import Link from 'next/link';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ScoreBadge } from '@/components/ScoreBadge';
import { ArrowLeft } from 'lucide-react';

export default function StyleGuide() {
  return (
    <div className="min-h-screen bg-parchment pb-16">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="inline-flex items-center gap-2 text-cocoa hover:text-espresso transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to home</span>
        </Link>

        <h1 className="font-serif text-4xl text-espresso mb-3">Style Guide</h1>
        <p className="text-cocoa mb-12">Design system for Dhaka Eats restaurant review platform</p>

        {/* Colors */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Color Palette</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div>
              <div className="h-24 bg-parchment border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Parchment</p>
              <p className="text-xs text-cocoa">#FCFAF7</p>
              <p className="text-xs text-oat">Background</p>
            </div>
            <div>
              <div className="h-24 bg-cream border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Cream</p>
              <p className="text-xs text-cocoa">#FFFDF9</p>
              <p className="text-xs text-oat">Surface/Card</p>
            </div>
            <div>
              <div className="h-24 bg-warm-sand border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Warm Sand</p>
              <p className="text-xs text-cocoa">#E9E1D6</p>
              <p className="text-xs text-oat">Border</p>
            </div>
            <div>
              <div className="h-24 bg-butter-cream border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Butter Cream</p>
              <p className="text-xs text-cocoa">#F3E6C8</p>
              <p className="text-xs text-oat">Chip fill</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="h-24 bg-espresso border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Espresso</p>
              <p className="text-xs text-cocoa">#1F1B16</p>
              <p className="text-xs text-oat">Primary text</p>
            </div>
            <div>
              <div className="h-24 bg-cocoa border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Cocoa</p>
              <p className="text-xs text-cocoa">#6B5E53</p>
              <p className="text-xs text-oat">Secondary text</p>
            </div>
            <div>
              <div className="h-24 bg-oat border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Oat</p>
              <p className="text-xs text-cocoa">#A89A8D</p>
              <p className="text-xs text-oat">Muted</p>
            </div>
            <div>
              <div className="h-24 bg-terracotta border border-warm-sand rounded-[14px] mb-2"></div>
              <p className="text-sm font-medium text-espresso">Terracotta</p>
              <p className="text-xs text-cocoa">#C35A3A</p>
              <p className="text-xs text-oat">Accent</p>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Typography</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8 space-y-6">
            <div>
              <p className="text-xs text-oat mb-2">HEADINGS - Fraunces (Serif)</p>
              <h1 className="mb-2">Heading 1 - 3.5rem/56px</h1>
              <h2 className="mb-2">Heading 2 - 2.25rem/36px</h2>
              <h3 className="mb-2">Heading 3 - 1.875rem/30px</h3>
              <h4>Heading 4 - 1.5rem/24px</h4>
            </div>
            
            <div className="border-t border-warm-sand pt-6">
              <p className="text-xs text-oat mb-2">BODY - Inter (Sans-serif)</p>
              <p className="mb-3">
                Regular paragraph text with comfortable line height (1.7). Perfect for editorial content 
                and long-form reviews. This is what most of the body text will look like.
              </p>
              <p className="text-sm text-cocoa">
                Smaller secondary text for supporting information, captions, and metadata.
              </p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Buttons</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8">
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
            <div className="mt-6 text-sm text-cocoa space-y-1">
              <p>• Primary: Terracotta fill, cream text - for main actions</p>
              <p>• Secondary: Cream fill with border - for secondary actions</p>
              <p>• Ghost: Text only - for tertiary/inline actions</p>
            </div>
          </div>
        </section>

        {/* Chips */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Chips & Tags</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8">
            <div className="flex flex-wrap gap-3 mb-6">
              <Chip>Default State</Chip>
              <Chip active>Active State</Chip>
              <Chip>Bengali</Chip>
              <Chip>Kebab</Chip>
              <Chip>৳৳</Chip>
              <Chip>Banani</Chip>
            </div>
            <p className="text-sm text-cocoa">
              Used for filters, tags, and categorical labels. Active state uses terracotta tint background 
              with terracotta border. Default uses butter cream fill.
            </p>
          </div>
        </section>

        {/* Score Badges */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Score Badges</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8">
            <div className="flex flex-wrap gap-6 items-center mb-6">
              <ScoreBadge score={9.2} size="sm" />
              <ScoreBadge score={8.5} size="md" />
              <ScoreBadge score={7.8} size="lg" />
            </div>
            <p className="text-sm text-cocoa">
              Terracotta fill with cream text. Three sizes available: small (cards), medium (general), 
              large (detail pages). Always shows one decimal place.
            </p>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Cards</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
              <h3 className="font-serif text-xl text-espresso mb-3">Standard Card</h3>
              <p className="text-cocoa mb-4">
                Cream background with warm sand border. 14px border radius for soft, modern feel.
                Subtle shadow on hover.
              </p>
              <div className="flex gap-2">
                <Chip>Tag 1</Chip>
                <Chip>Tag 2</Chip>
              </div>
            </div>

            <div className="bg-terracotta-tint border border-terracotta/20 rounded-[14px] p-6">
              <h3 className="font-serif text-xl text-espresso mb-3">Highlight Card</h3>
              <p className="text-cocoa italic">
                Used for pull quotes, important notes, or featured content. Terracotta tint background 
                with subtle terracotta border.
              </p>
            </div>
          </div>
        </section>

        {/* Form Elements */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Form Elements</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8 space-y-4">
            <div>
              <label className="block text-sm text-cocoa mb-2">Text Input</label>
              <input
                type="text"
                placeholder="Enter text here..."
                className="w-full px-4 py-2.5 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta"
              />
            </div>

            <div>
              <label className="block text-sm text-cocoa mb-2">Text Area</label>
              <textarea
                placeholder="Enter longer text here..."
                rows={3}
                className="w-full px-4 py-3 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-cocoa mb-2">Select Dropdown</label>
              <select className="w-full px-4 py-2.5 bg-parchment border border-warm-sand rounded-[14px] text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta/30">
                <option>Option 1</option>
                <option>Option 2</option>
                <option>Option 3</option>
              </select>
            </div>

            <p className="text-sm text-cocoa pt-4">
              All inputs use warm border, terracotta focus ring, and comfortable padding. Background is 
              slightly lighter than the card surface for depth.
            </p>
          </div>
        </section>

        {/* Spacing & Layout */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl text-espresso mb-6">Spacing & Layout</h2>
          
          <div className="bg-cream border border-warm-sand rounded-[14px] p-8 space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-espresso">Border Radius</p>
              <p className="text-cocoa">14px standard radius for soft, modern corners</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-espresso">Shadows</p>
              <p className="text-cocoa">Soft, low-contrast shadows for subtle depth</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-espresso">Whitespace</p>
              <p className="text-cocoa">Generous spacing for clean, breathable layouts</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-espresso">Grid</p>
              <p className="text-cocoa">2-3 column grid for restaurant cards, responsive breakpoints</p>
            </div>
          </div>
        </section>

        {/* Design Principles */}
        <section>
          <h2 className="font-serif text-3xl text-espresso mb-6">Design Principles</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
              <h3 className="font-serif text-xl text-espresso mb-3">Warm Minimal</h3>
              <p className="text-cocoa text-sm">
                Whitespace-heavy layouts with warm neutrals create a calm, inviting experience. 
                Focus on content, not decoration.
              </p>
            </div>

            <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
              <h3 className="font-serif text-xl text-espresso mb-3">Editorial Focus</h3>
              <p className="text-cocoa text-sm">
                Typography and readability are paramount. Comfortable line heights, generous spacing, 
                and clear hierarchy.
              </p>
            </div>

            <div className="bg-cream border border-warm-sand rounded-[14px] p-6">
              <h3 className="font-serif text-xl text-espresso mb-3">Restrained Accent</h3>
              <p className="text-cocoa text-sm">
                Terracotta is used sparingly for CTAs and score badges only. Most of the UI uses 
                warm neutrals for a cozy feel.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
