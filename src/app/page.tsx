'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Truck, ShieldCheck, Star } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1920&q=80"
          alt="VeraWell living room scene"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />

        <div className="relative z-10 text-center text-white max-w-2xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-[3px] uppercase text-white/80 mb-4">
              Designed to be Lived In
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Furniture that looks like 500€.
              <br />
              <span className="text-vera-green">Priced like 200€.</span>
            </h1>
            <p className="text-base text-white/80 mb-8 max-w-lg mx-auto">
              Scandinavian design. Chinese supply chain efficiency. European warehouse delivery.
              The furniture your home deserves, at the price it should be.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/collection/living-room"
                className="px-7 py-3.5 bg-white text-vera-dark rounded-full font-semibold text-sm hover:bg-vera-green hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/b2b"
                className="px-7 py-3.5 bg-vera-amber text-white rounded-full font-semibold text-sm hover:bg-vera-amber-dark transition-all duration-300"
              >
                B2B Wholesale
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b border-vera-border">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {[
            { icon: Truck, text: '3-5 day EU delivery' },
            { icon: ShieldCheck, text: '2-year warranty' },
            { icon: Leaf, text: 'FSC-certified materials' },
            { icon: Star, text: '4.7★ from 2,000+ reviews' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-vera-gray">
              <item.icon size={16} className="text-vera-green" strokeWidth={1.5} />
              {item.text}
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-bold mb-2">Shop by Room</h2>
          <p className="text-sm text-vera-gray">Find the perfect piece for every space</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link href={`/collection/${cat.slug}`} className="group block">
                <div className="relative aspect-square rounded-2xl overflow-hidden hover-lift">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold text-sm">{cat.name}</h3>
                    <p className="text-[11px] text-white/70">{cat.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-1">Bestsellers</h2>
            <p className="text-sm text-vera-gray">Loved by 2,000+ European homes</p>
          </div>
          <Link
            href="/collection/living-room"
            className="text-sm font-medium text-vera-green hover:text-vera-green-dark flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* B2B Banner */}
      <section className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-10 md:p-14 bg-gradient-to-br from-vera-amber-light to-vera-amber/20">
              <span className="inline-block px-3 py-1 rounded-full bg-vera-amber/20 text-vera-amber-dark text-xs font-semibold mb-4">
                B2B Wholesale
              </span>
              <h2 className="font-serif text-3xl font-bold mb-4 text-vera-dark">
                Unlock wholesale pricing.
                <br />
                From 1 sample to 200+ containers.
              </h2>
              <p className="text-sm text-vera-gray mb-6 max-w-md">
                Tiered pricing, sample orders at 30% off, Net 30/60 terms for qualified buyers.
                Direct from Chinese factories to your European warehouse.
              </p>
              <Link
                href="/b2b"
                className="inline-flex items-center gap-2 px-6 py-3 bg-vera-amber text-white rounded-full font-semibold text-sm hover:bg-vera-amber-dark transition-colors"
              >
                Apply for Wholesale <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative h-64 md:h-full min-h-[300px]">
              <Image
                src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80"
                alt="B2B wholesale"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="rounded-3xl bg-vera-green-light p-10 md:p-14">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <Leaf className="text-vera-green mb-3" size={28} strokeWidth={1.5} />
              <h3 className="font-semibold text-vera-green-dark mb-2">FSC-Certified Wood</h3>
              <p className="text-sm text-vera-gray">
                Every wooden component comes from responsibly managed forests. Full chain of custody.
              </p>
            </div>
            <div>
              <Recycle className="text-vera-green mb-3" size={28} strokeWidth={1.5} />
              <h3 className="font-semibold text-vera-green-dark mb-2">Recyclable Packaging</h3>
              <p className="text-sm text-vera-gray">
                We use 90% recycled cardboard and soy-based ink. EPR registered in DE, FR, IT.
              </p>
            </div>
            <div>
              <ShieldCheck className="text-vera-green mb-3" size={28} strokeWidth={1.5} />
              <h3 className="font-semibold text-vera-green-dark mb-2">Low VOC & REACH</h3>
              <p className="text-sm text-vera-gray">
                All materials meet EU REACH standards. Low VOC emissions for healthier indoor air.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews / UGC */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-bold mb-2">Loved in 15+ countries</h2>
          <div className="flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={18} className="fill-vera-amber text-vera-amber" />
            ))}
            <span className="text-sm text-vera-gray ml-2">4.7 / 5 from 2,341 reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Sophie M.',
              location: 'Berlin, Germany',
              text: 'The coffee table arrived in 4 days. Quality is insane for €79 — it looks like something from hom24 at a third of the price. Assembly was genuinely tool-free.',
              product: 'Nordic Round Coffee Table',
            },
            {
              name: 'Thomas K.',
              location: 'Amsterdam, Netherlands',
              text: 'Bought 6 dining chairs for our Airbnb. Guests constantly ask where they\'re from. Stain-resistant fabric survived red wine already. Will order more.',
              product: 'Soft Curve Dining Chair',
            },
            {
              name: 'Élodie R.',
              location: 'Paris, France',
              text: 'I was skeptical about buying a sofa online. The tech fabric is gorgeous, conversion to bed takes 10 seconds, and it survived my toddler. Impressive.',
              product: 'Convertible Sofa Bed',
            },
          ].map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6 border border-vera-border hover-lift"
            >
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-vera-amber text-vera-amber" />
                ))}
              </div>
              <p className="text-sm text-vera-dark mb-4 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-vera-dark">{review.name}</div>
                  <div className="text-xs text-vera-gray">{review.location}</div>
                </div>
                <span className="text-[11px] px-2 py-1 rounded-full bg-vera-green-light text-vera-green-dark">
                  {review.product}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="rounded-3xl gradient-bg p-10 md:p-14 text-center">
          <h2 className="font-serif text-2xl font-bold mb-2">Get 10% off your first order</h2>
          <p className="text-sm text-vera-gray mb-6">Join 15,000+ subscribers for new drops, styling tips, and exclusive deals.</p>
          <div className="flex max-w-md mx-auto gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full border border-vera-border bg-white text-sm outline-none focus:border-vera-green"
            />
            <button className="px-6 py-3 bg-vera-dark text-white rounded-full font-semibold text-sm hover:bg-vera-green transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Recycle(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 24}
      height={props.size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth || 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
      <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
    </svg>
  );
}
