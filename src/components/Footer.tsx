import Link from 'next/link';
import { Leaf, Truck, Shield, Recycle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-vera-dark text-white/80 mt-20">
      {/* Trust Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Fast Delivery', desc: '3-5 days from EU warehouse' },
            { icon: Shield, title: '2-Year Warranty', desc: 'On all furniture' },
            { icon: Leaf, title: 'FSC Certified', desc: 'Sustainable materials' },
            { icon: Recycle, title: '30-Day Returns', desc: 'No questions asked' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon size={24} strokeWidth={1.5} className="text-vera-green flex-shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <div className="text-xs text-white/60">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="font-serif text-2xl font-bold text-white mb-3">VeraWell</div>
            <p className="text-sm text-white/60 max-w-xs">
              Designed to be Lived In. Furniture that looks like 500€ and costs 200€.
              Made with Chinese supply chain efficiency and European design sensibility.
            </p>
            <div className="flex gap-3 mt-4">
              {['TikTok', 'Instagram', 'Pinterest', 'LinkedIn'].map((social) => (
                <span key={social} className="text-xs px-3 py-1 rounded-full border border-white/20 text-white/60">
                  {social}
                </span>
              ))}
            </div>
          </div>

          {[
            { title: 'Shop', links: ['Living Room', 'Dining', 'Bedroom', 'Office', 'Sofa Bed'] },
            { title: 'Company', links: ['About Us', 'Sustainability', 'Design Team', 'Press'] },
            { title: 'Support', links: ['Shipping', 'Returns', 'Warranty', 'Contact'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-xs text-white/60 hover:text-vera-green transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © 2026 VeraWell. A DigitWalk brand. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <Link href="#" className="hover:text-white/70">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/70">Terms of Service</Link>
            <Link href="#" className="hover:text-white/70">EPR Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
