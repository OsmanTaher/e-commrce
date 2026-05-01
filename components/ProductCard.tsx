"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { Button } from './ui/button';
import { useCartStore } from '@/store/useCartStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <Link href={`/products/${product.id}`} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex flex-col group transition-shadow hover:shadow-md">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 mb-4 flex items-center justify-center text-gray-400">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
      <p className="text-xs text-gray-500 mb-2">{product.category}</p>
      
      <div className="mt-auto flex items-center justify-between">
        <span className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</span>
        <button 
          className="p-1.5 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
          onClick={handleAdd}
          aria-label="Add to cart"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </Link>
  );
}
