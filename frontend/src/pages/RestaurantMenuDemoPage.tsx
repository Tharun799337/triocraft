import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Utensils, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SITE_WHATSAPP } from '../config/site';

interface MenuItem {
  id: string;
  name: string;
  category: 'Starters' | 'Biryani & Mains' | 'Breads & Sides' | 'Beverages';
  price: number;
  isVeg: boolean;
  description: string;
}

const SAMPLE_MENU: MenuItem[] = [
  {
    id: 'paneer-tikka',
    name: 'Tandoori Paneer Tikka',
    category: 'Starters',
    price: 260,
    isVeg: true,
    description: 'Char-grilled cottage cheese marinated in hung curd & spices.',
  },
  {
    id: 'chicken-65',
    name: 'Hyderabadi Chicken 65',
    category: 'Starters',
    price: 290,
    isVeg: false,
    description: 'Crispy fried chicken tossed with curry leaves & green chillies.',
  },
  {
    id: 'dum-biryani',
    name: 'Nizami Chicken Dum Biryani',
    category: 'Biryani & Mains',
    price: 340,
    isVeg: false,
    description: 'Slow-cooked saffron basmati rice layered with spiced chicken.',
  },
  {
    id: 'veg-biryani',
    name: 'Subz Zafrani Dum Biryani',
    category: 'Biryani & Mains',
    price: 270,
    isVeg: true,
    description: 'Aromatic basmati rice cooked with seasonal vegetables & mint.',
  },
  {
    id: 'butter-naan',
    name: 'Garlic Butter Naan',
    category: 'Breads & Sides',
    price: 75,
    isVeg: true,
    description: 'Soft tandoor-baked flatbread brushed with roasted garlic butter.',
  },
  {
    id: 'irani-chai',
    name: 'Irani Chai & Osmania Biscuit',
    category: 'Beverages',
    price: 60,
    isVeg: true,
    description: 'Classic Hyderabad-style creamy tea served with 2 biscuits.',
  },
];

const CATEGORIES = ['All', 'Starters', 'Biryani & Mains', 'Breads & Sides', 'Beverages'] as const;

export const RestaurantMenuDemoPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? SAMPLE_MENU
      : SAMPLE_MENU.filter((item) => item.category === activeCategory);

  const buildOrderLink = (item: MenuItem) => {
    const text = `Hi! I'd like to order from Sample - Spice Route Kitchen (demo):\n- ${item.name} (₹${item.price})`;
    return `${SITE_WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <SEO
        title="Sample Restaurant Digital Menu Demo | TrioCraft"
        description="Interactive sample digital menu by TrioCraft with categories, veg/non-veg indicators, and instant WhatsApp ordering."
      />

      <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/restaurant-websites"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-muted hover:text-forest"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Restaurant Websites</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay-tint border border-sand text-clay-ink text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sample Menu by TrioCraft</span>
          </span>
        </div>

        <div className="rounded-3xl bg-forest-deep text-linen p-6 sm:p-10 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sand">
            <Utensils className="w-4 h-4" />
            <span>SAMPLE BUILD — FICTIONAL DEMO RESTAURANT</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold">
            Sample — Spice Route Kitchen (Demo)
          </h1>
          <p className="text-sm text-sand max-w-2xl">
            Tap any dish below to test instant WhatsApp ordering. This is a live sample of what TrioCraft builds for Hyderabad restaurants.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-forest-deep text-linen'
                  : 'bg-linen border border-line text-muted hover:text-forest'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-linen border border-line p-5 flex flex-col justify-between gap-4 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 ${
                        item.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                      title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      />
                    </span>
                    <h2 className="font-display font-bold text-forest text-base">
                      {item.name}
                    </h2>
                  </div>
                  <span className="font-mono font-bold text-clay-ink text-sm shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">{item.description}</p>
              </div>

              <a
                href={buildOrderLink(item)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-tint border border-sand text-sage-ink hover:bg-forest-deep hover:text-linen transition-colors text-xs font-mono font-bold uppercase tracking-wider"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
