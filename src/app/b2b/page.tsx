'use client';

import { motion } from 'framer-motion';
import {
  Package, Percent, CreditCard, Truck, UserCheck, ArrowRight,
  Check, FileText, Building2,
} from 'lucide-react';

export default function B2BPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[420px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1920&q=80"
          alt="B2B Wholesale"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vera-dark/80 to-vera-dark/40" />
        <div className="relative z-10 max-w-2xl px-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-vera-amber/30 text-vera-amber-light text-xs font-semibold mb-4">
              B2B Wholesale Portal
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              From 1 sample to 200+ containers.
            </h1>
            <p className="text-base text-white/80 mb-6 max-w-lg">
              Unlock wholesale pricing, tiered quantity discounts, sample orders, and Net 30/60 terms.
              Direct from Chinese factories to your European warehouse.
            </p>
            <a
              href="#apply"
              className="inline-flex items-center gap-2 px-6 py-3 bg-vera-amber text-white rounded-full font-semibold text-sm hover:bg-vera-amber-dark transition-colors"
            >
              Apply for Wholesale Access <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-vera-border">
        <div className="max-w-[1280px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '150+', label: 'B2B clients' },
            { value: '40+', label: 'containers/month' },
            { value: '38-45%', label: 'gross margin' },
            { value: '3-5', label: 'day EU delivery' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-vera-gray mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tiered Pricing */}
      <section className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-bold mb-2">Tiered Wholesale Pricing</h2>
          <p className="text-sm text-vera-gray">The more you order, the more you save. Example: Nordic Round Coffee Table</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            { tier: '1–10 units', label: 'Sample', price: '€55', discount: '30% off retail', color: 'amber' },
            { tier: '11–50 units', label: 'Starter', price: '€42', discount: '47% off retail', color: 'green' },
            { tier: '51–200 units', label: 'Growth', price: '€35', discount: '56% off retail', color: 'blue' },
            { tier: '200+ units', label: 'Strategic', price: '€28', discount: '65% off retail', color: 'dark' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`rounded-2xl p-6 border-2 ${
                i === 1 ? 'border-vera-green bg-vera-green-light' : 'border-vera-border bg-white'
              }`}
            >
              <div className="text-xs text-vera-gray mb-1">{item.label}</div>
              <div className="font-semibold text-vera-dark mb-3">{item.tier}</div>
              <div className="text-3xl font-bold mb-1">{item.price}</div>
              <div className="text-xs text-vera-gray mb-4">per unit</div>
              <div className={`text-xs font-semibold ${
                i === 1 ? 'text-vera-green-dark' : 'text-vera-amber-dark'
              }`}>{item.discount}</div>
              {i === 1 && (
                <div className="mt-3 text-[10px] text-vera-green-dark font-semibold uppercase tracking-wide">
                  Most Popular
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-vera-blue-light text-sm text-vera-blue-dark flex items-center gap-3">
          <Percent size={18} className="flex-shrink-0" />
          Retail price: €79. Supply chain cost: €18. B2B margin at 200+ units: 36%.
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Package,
              title: 'Sample Orders',
              desc: 'Any product at 30% off retail, up to 5 units. Try before you commit. Sample bundle pack (coffee table + dining chair + nightstand) at €199, shipping included.',
            },
            {
              icon: CreditCard,
              title: 'Net 30/60 Terms',
              desc: 'Qualified businesses can apply for payment terms. Submit company registration and trade references. Approved within 5 business days.',
            },
            {
              icon: Truck,
              title: 'Flexible Logistics',
              desc: 'FOB from Chinese factory, DAP to European warehouse, or DDP door-to-door. Partner warehouses in Duisburg (DE) and Warsaw (PL).',
            },
            {
              icon: UserCheck,
              title: 'Dedicated Account Manager',
              desc: 'Orders above €5,000 get a dedicated account manager with direct WhatsApp access. Reordering, custom requests, issue resolution — handled.',
            },
            {
              icon: FileText,
              title: 'Full Compliance',
              desc: 'EPR registered (DE/FR/IT/ES), REACH compliant materials, FSC-certified wood, CE marked where applicable. HS Code 9403 series. VAT invoices provided.',
            },
            {
              icon: Building2,
              title: 'Custom OEM/ODM',
              desc: 'Volume orders (500+ units) can customize colors, materials, packaging, and labels. Co-develop exclusive designs with our factory team.',
            },
          ].map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 border border-vera-border hover-lift"
            >
              <feat.icon size={24} className="text-vera-green mb-3" strokeWidth={1.5} />
              <h3 className="font-semibold text-vera-dark mb-2">{feat.title}</h3>
              <p className="text-sm text-vera-gray leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Client Types */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl font-bold mb-2">Who We Serve</h2>
          <p className="text-sm text-vera-gray">From local retailers to property developers</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-vera-border">
                <th className="py-3 px-4 text-left font-semibold text-vera-dark">Client Type</th>
                <th className="py-3 px-4 text-left font-semibold text-vera-dark">Order Size</th>
                <th className="py-3 px-4 text-left font-semibold text-vera-dark">Decision Cycle</th>
                <th className="py-3 px-4 text-left font-semibold text-vera-dark">Bestsellers</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Local furniture retailers', '€2,000–15,000', '2–4 weeks', 'Coffee tables, dining chairs'],
                ['Airbnb / short-stay operators', '€3,000–20,000', '1–3 weeks', 'Sofa beds, nightstands'],
                ['Co-working spaces', '€5,000–50,000', '1–2 months', 'Office chairs, standing desks'],
                ['Apartment developers', '€10,000–100,000', '2–3 months', 'Full furnishing sets'],
                ['Online resellers', '€1,000–5,000', '1–2 weeks', 'Trending small items'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-vera-border">
                  {row.map((cell, j) => (
                    <td key={j} className="py-3 px-4 text-vera-gray">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4">Apply for Wholesale Access</h2>
            <p className="text-sm text-vera-gray mb-6">
              Fill out the form and our B2B team will get back to you within 2 business days.
              Approved accounts gain immediate access to wholesale pricing and the sample order portal.
            </p>
            <div className="space-y-3">
              {[
                'Review your application (1–2 business days)',
                'Verify business credentials & trade references',
                'Activate your wholesale account',
                'Place your first sample order at 30% off',
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-vera-green text-white text-xs font-semibold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-sm text-vera-dark">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-vera-border">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-vera-dark mb-1 block">First Name *</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green" placeholder="John" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-vera-dark mb-1 block">Last Name *</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green" placeholder="Smith" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-vera-dark mb-1 block">Company Name *</label>
                <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green" placeholder="Smith Furniture GmbH" />
              </div>
              <div>
                <label className="text-xs font-semibold text-vera-dark mb-1 block">Business Email *</label>
                <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green" placeholder="john@smithfurniture.de" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-vera-dark mb-1 block">Country *</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green bg-white">
                    <option>Germany</option>
                    <option>France</option>
                    <option>Netherlands</option>
                    <option>United Kingdom</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-vera-dark mb-1 block">Monthly Volume</label>
                  <select className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green bg-white">
                    <option>1–10 units</option>
                    <option>11–50 units</option>
                    <option>51–200 units</option>
                    <option>200+ units</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-vera-dark mb-1 block">Tell us about your business</label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-vera-border text-sm outline-none focus:border-vera-green resize-none"
                  placeholder="We are a furniture retailer in Berlin with 3 showrooms..."
                />
              </div>
              <button className="w-full py-3 bg-vera-dark text-white rounded-full font-semibold text-sm hover:bg-vera-green transition-colors">
                Submit Application
              </button>
              <p className="text-[11px] text-vera-gray text-center">
                By submitting, you agree to our Privacy Policy. We respond within 2 business days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1280px] mx-auto px-6 pb-16">
        <div className="rounded-3xl gradient-bg p-10 md:p-14 text-center">
          <h2 className="font-serif text-2xl font-bold mb-2">Have questions before applying?</h2>
          <p className="text-sm text-vera-gray mb-6">Our B2B team is available in English, German, and French.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="mailto:b2b@verawell.eu" className="px-6 py-3 bg-white text-vera-dark rounded-full font-semibold text-sm hover:bg-vera-green hover:text-white transition-colors">
              Email: b2b@verawell.eu
            </a>
            <a href="#" className="px-6 py-3 bg-vera-dark text-white rounded-full font-semibold text-sm hover:bg-vera-green transition-colors">
              WhatsApp +49 ...
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
