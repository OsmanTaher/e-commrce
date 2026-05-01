"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/useCartStore';

export function ProductActions({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-8 pt-8">
      <div className="flex items-center space-x-4">
        <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
          <button 
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </button>
          <span className="w-8 text-center font-bold text-sm">{quantity}</span>
          <button 
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>
        </div>
        <Button 
          size="lg" 
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm" 
          onClick={handleAddToCart}
          disabled={added}
        >
          {added ? (
            <span className="flex items-center"><Check size={18} className="mr-2" /> Added</span>
          ) : (
            'Add to cart'
          )}
        </Button>
      </div>
      {added && (
        <p className="mt-3 text-xs font-bold text-green-600 flex items-center justify-end">
          Item added! <Link href="/cart" className="ml-1 text-blue-600 hover:underline">View Cart</Link>
        </p>
      )}
    </div>
  );
}
