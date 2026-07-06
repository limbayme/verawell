'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Search, ShoppingBag, Globe } from 'lucide-react';

const navLinks = [
  { label: 'Living Room', href: '/collection/living-room' },
  { label: 'Dining', href: '/collection/living-room' },
  { label: 'Bedroom', href: '/collection/living-room' },
  { label: 'Office', href: '/collection/living-room' },
  { label: 'Sofa Bed', href: '/collection/living-room' },
  { label: 'B2B Wholesale', href: '/b2b' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-vera-border">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-tight gradient-text">
            VeraWell
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-vera-green ${
                link.label === 'B2B Wholesale'
                  ? 'text-vera-amber font-semibold'
                  : 'text-vera-dark'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-vera-dark hover:text-vera-green transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hidden md:flex items-center gap-1 text-sm text-vera-gray hover:text-vera-dark transition-colors">
            <Globe size={18} strokeWidth={1.5} />
            <span>EN</span>
          </button>
          <button className="relative text-vera-dark hover:text-vera-green transition-colors">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-vera-green text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          <button
            className="lg:hidden text-vera-dark"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="lg:hidden border-t border-vera-border bg-white">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm py-2 ${
                  link.label === 'B2B Wholesale'
                    ? 'text-vera-amber font-semibold'
                    : 'text-vera-dark'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
