'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, Plus } from 'lucide-react';
import type { Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-vera-cream hover-lift">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-vera-dark backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {/* Quick Add */}
          <button className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <Plus size={18} className="text-vera-dark" strokeWidth={2} />
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-3 px-1">
        <div className="flex items-center gap-1 mb-1">
          <Star size={13} className="fill-vera-amber text-vera-amber" />
          <span className="text-xs text-vera-gray">{product.rating}</span>
          <span className="text-xs text-vera-gray/60">({product.reviewCount})</span>
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-vera-dark leading-snug group-hover:text-vera-green transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm font-semibold text-vera-dark">€{product.price}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-vera-gray line-through">€{product.compareAtPrice}</span>
          )}
        </div>
        <p className="text-[11px] text-vera-gray mt-0.5">
          or 4× €{product.klarnaPrice} with Klarna
        </p>
      </div>
    </div>
  );
}
