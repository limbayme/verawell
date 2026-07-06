'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function CollectionPage() {
  const [sort, setSort] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <div className="text-xs text-vera-gray mb-4">
        Home / <span className="text-vera-dark">Living Room</span>
      </div>

      {/* Banner */}
      <div className="relative h-[280px] rounded-3xl overflow-hidden mb-8">
        <img
          src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1600&q=80"
          alt="Living Room Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <h1 className="font-serif text-3xl font-bold mb-1">Living Room</h1>
          <p className="text-sm text-white/80">Coffee tables, TV consoles, and scene-stealing pieces</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm font-medium text-vera-dark lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
        <div className="hidden lg:flex items-center gap-4">
          <span className="text-sm text-vera-gray">{products.length} products</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-vera-gray hidden sm:inline">Sort by:</span>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm border border-vera-border rounded-full bg-white cursor-pointer outline-none focus:border-vera-green"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-vera-gray" />
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-60 flex-shrink-0`}>
          <div className="sticky top-20 space-y-6">
            {[
              { label: 'Category', options: ['Coffee Tables', 'TV Consoles', 'Dining Chairs', 'Nightstands'] },
              { label: 'Price Range', options: ['Under €50', '€50–€100', '€100–€200', '€200+'] },
              { label: 'Color', options: ['Black', 'Oak', 'White', 'Green', 'Blue'] },
              { label: 'Material', options: ['Wood', 'Metal', 'Tech Fabric', 'Mesh'] },
            ].map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-semibold text-vera-dark mb-2">{group.label}</h3>
                <div className="space-y-1.5">
                  {group.options.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-3.5 h-3.5 rounded border-vera-border text-vera-green focus:ring-vera-green"
                      />
                      <span className="text-sm text-vera-gray group-hover:text-vera-dark transition-colors">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
