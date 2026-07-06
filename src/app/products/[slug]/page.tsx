'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Star, Minus, Plus, ShoppingBag, Ruler, Truck, RotateCcw,
  Shield, ChevronRight, Box, Play,
} from 'lucide-react';
import { getProduct, getRelatedProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.id, 4);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-vera-gray mb-6">
        <Link href="/" className="hover:text-vera-dark">Home</Link>
        <ChevronRight size={12} />
        <Link href={`/collection/${product.categorySlug}`} className="hover:text-vera-dark">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="text-vera-dark">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="hidden md:flex flex-col gap-3 w-20 flex-shrink-0">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                  activeImage === i ? 'border-vera-green' : 'border-transparent'
                }`}
              >
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
            <div className="aspect-square rounded-xl border border-vera-border flex flex-col items-center justify-center gap-1 text-vera-gray">
              <Box size={20} strokeWidth={1.5} />
              <span className="text-[9px]">360°</span>
            </div>
            <div className="aspect-square rounded-xl border border-vera-border flex flex-col items-center justify-center gap-1 text-vera-gray">
              <Play size={20} strokeWidth={1.5} />
              <span className="text-[9px]">AR</span>
            </div>
          </div>

          {/* Main Image */}
          <div className="flex-1">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-vera-cream"
            >
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </motion.div>
            {/* Mobile Thumbnails */}
            <div className="flex md:hidden gap-3 mt-3 overflow-x-auto no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 ${
                    activeImage === i ? 'border-vera-green' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Info */}
        <div>
          {product.badge && (
            <span className="inline-block px-3 py-1 rounded-full bg-vera-green-light text-vera-green-dark text-xs font-semibold mb-3">
              {product.badge}
            </span>
          )}
          <h1 className="font-serif text-3xl font-bold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={15}
                  className={s <= Math.floor(product.rating) ? 'fill-vera-amber text-vera-amber' : 'text-vera-border'}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-vera-gray">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-3xl font-bold">€{product.price}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-vera-gray line-through">€{product.compareAtPrice}</span>
            )}
            {product.compareAtPrice && (
              <span className="px-2 py-0.5 rounded-full bg-vera-amber-light text-vera-amber-dark text-xs font-semibold">
                Save {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
              </span>
            )}
          </div>
          <p className="text-xs text-vera-gray mb-6">
            or 4 interest-free payments of €{product.klarnaPrice} with{' '}
            <span className="font-semibold text-vera-dark">Klarna</span>
          </p>

          {/* Description */}
          <p className="text-sm text-vera-gray leading-relaxed mb-6">{product.description}</p>

          {/* Colors */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">Color</span>
              <span className="text-sm text-vera-gray">{product.colors[selectedColor].name}</span>
            </div>
            <div className="flex gap-3">
              {product.colors.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === i
                      ? 'border-vera-green ring-2 ring-vera-green/20 scale-110'
                      : 'border-vera-border'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex gap-3 mb-4">
            <div className="flex items-center border border-vera-border rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-11 h-11 flex items-center justify-center text-vera-gray hover:text-vera-dark"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-11 h-11 flex items-center justify-center text-vera-gray hover:text-vera-dark"
              >
                <Plus size={16} />
              </button>
            </div>
            <button className="flex-1 h-11 bg-vera-dark text-white rounded-full font-semibold text-sm hover:bg-vera-green transition-colors flex items-center justify-center gap-2">
              <ShoppingBag size={16} /> Add to Cart — €{product.price * quantity}
            </button>
          </div>
          <button className="w-full h-11 bg-[#FFA8CD] text-[#17120F] rounded-full font-semibold text-sm hover:bg-[#FF90BF] transition-colors mb-6">
            Buy with Klarna — 4× €{(product.klarnaPrice * quantity).toFixed(2)}
          </button>

          {/* Trust */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { icon: Truck, text: 'Free delivery, 3-5 days' },
              { icon: RotateCcw, text: '30-day free returns' },
              { icon: Shield, text: '2-year warranty' },
              { icon: Ruler, text: 'View size guide' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-vera-gray">
                <item.icon size={16} className="text-vera-green" strokeWidth={1.5} />
                {item.text}
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="border-t border-vera-border pt-6">
            <h3 className="text-sm font-semibold mb-3">Key Features</h3>
            <ul className="space-y-2">
              {product.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-vera-gray">
                  <span className="w-1.5 h-1.5 rounded-full bg-vera-green mt-1.5 flex-shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 border-t border-vera-border pt-8">
        <div className="flex gap-6 mb-6 border-b border-vera-border">
          {[
            { key: 'description', label: 'Description' },
            { key: 'specs', label: 'Specifications' },
            { key: 'reviews', label: `Reviews (${product.reviewCount})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
                activeTab === tab.key
                  ? 'border-vera-green text-vera-dark'
                  : 'border-transparent text-vera-gray hover:text-vera-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="max-w-2xl text-sm text-vera-gray leading-relaxed">
            <p className="mb-4">{product.description}</p>
            <p>
              Every VeraWell piece is designed with real life in mind. We use Chinese supply chain
              efficiency to bring you European-quality furniture at honest prices. No retail markups,
              no middlemen — just great design, delivered to your door.
            </p>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="max-w-2xl">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Materials', product.materials],
                  ['Dimensions', product.dimensions],
                  ['Weight', product.weight],
                  ['Assembly', product.assembly],
                  ['Warranty', '2 years'],
                  ['Certifications', 'FSC, REACH, EPR registered'],
                  ['HS Code', '9403.60'],
                ].map(([key, val]) => (
                  <tr key={key} className="border-b border-vera-border">
                    <td className="py-3 font-semibold text-vera-dark w-40">{key}</td>
                    <td className="py-3 text-vera-gray">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="max-w-2xl">
            <div className="flex items-center gap-6 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold">{product.rating}</div>
                <div className="flex gap-0.5 my-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={13} className="fill-vera-amber text-vera-amber" />
                  ))}
                </div>
                <div className="text-xs text-vera-gray">{product.reviewCount} reviews</div>
              </div>
              <div className="flex-1 space-y-1">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs text-vera-gray w-3">{star}</span>
                    <Star size={10} className="fill-vera-amber text-vera-amber" />
                    <div className="flex-1 h-2 bg-vera-cream rounded-full overflow-hidden">
                      <div
                        className="h-full bg-vera-amber rounded-full"
                        style={{ width: `${star === 5 ? 72 : star === 4 ? 18 : star === 3 ? 6 : star === 2 ? 2 : 2}%` }}
                      />
                    </div>
                    <span className="text-xs text-vera-gray w-8 text-right">
                      {star === 5 ? '72%' : star === 4 ? '18%' : star === 3 ? '6%' : '2%'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {[
              { name: 'Marco B.', rating: 5, date: '2 weeks ago', text: 'Exactly as described. Quality exceeds the price point. Delivery to Munich took 4 days.' },
              { name: 'Anna L.', rating: 5, date: '1 month ago', text: 'Beautiful design, solid construction. The color is exactly as shown. Very happy with this purchase.' },
              { name: 'Pieter J.', rating: 4, date: '1 month ago', text: 'Great product, minor assembly confusion but customer service helped immediately. Would buy again.' },
            ].map((review, i) => (
              <div key={i} className="border-b border-vera-border py-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{review.name}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={11} className={s <= review.rating ? 'fill-vera-amber text-vera-amber' : 'text-vera-border'} />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-vera-gray">{review.date}</span>
                </div>
                <p className="text-sm text-vera-gray">{review.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold mb-6">You may also like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
