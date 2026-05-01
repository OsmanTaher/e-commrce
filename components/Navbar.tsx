"use client";

import Link from 'next/link';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems());
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] border-b border-gray-200 bg-white flex-shrink-0">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-xl font-bold tracking-tight text-blue-600">
            MODERN<span className="text-gray-900 uppercase ml-0.5">Store</span>
          </Link>
          
          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <Link href="/products" className="hover:text-gray-900 transition-colors">
              All Products
            </Link>
            <Link href="/products?category=Electronics" className="hover:text-gray-900 transition-colors">
              Electronics
            </Link>
            <Link href="/products?category=Apparel" className="hover:text-gray-900 transition-colors">
              Apparel
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-6 text-gray-500">
          <div className="relative hidden lg:block w-64">
            <input type="text" placeholder="Search products..." className="w-full pl-4 pr-10 py-1.5 bg-gray-100 border-transparent rounded-full text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            <div className="absolute right-3 top-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-gray-700">
            <Link href="/account" className="hidden md:block hover:text-gray-900">
              <User size={20} />
              <span className="sr-only">Account</span>
            </Link>
            <Link href="/cart" className="relative hover:text-gray-900">
              <ShoppingCart size={20} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Link>
            <button 
              className="md:hidden text-gray-600 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-[64px] left-0 w-full bg-white border-b border-gray-200 py-4 px-8 space-y-4 shadow-lg md:hidden">
          <Link href="/products" className="block text-sm font-medium text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>All Products</Link>
          <Link href="/products?category=Electronics" className="block text-sm font-medium text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>Electronics</Link>
          <Link href="/products?category=Apparel" className="block text-sm font-medium text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>Apparel</Link>
          <Link href="/account" className="block text-sm font-medium text-gray-600 hover:text-gray-900" onClick={() => setIsMenuOpen(false)}>My Account</Link>
        </div>
      )}
    </header>
  );
}
