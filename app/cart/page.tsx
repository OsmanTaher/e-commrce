"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, updateQuantity, removeItem, totalPrice } = useCartStore();

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="p-8 text-center">Loading cart...</div>;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center space-y-6">
        <div className="p-6 bg-zinc-100 rounded-full">
          <ShoppingBag size={48} className="text-zinc-400" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Your cart is empty</h1>
        <p className="text-zinc-500 max-w-md text-center">Look like you haven't added anything to your cart yet.</p>
        <Button size="lg" asChild className="mt-4">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="flex flex-col sm:flex-row items-start sm:items-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="h-24 w-24 relative rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="mt-4 sm:mt-0 sm:ml-6 flex-1 w-full">
                <div className="flex justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">
                    <Link href={`/products/${item.product.id}`}>{item.product.name}</Link>
                  </h3>
                  <p className="text-sm font-bold text-gray-900 ml-4">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
                <p className="mt-1 text-xs text-gray-500">{item.product.category}</p>
                
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-0.5">
                    <button 
                      className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900 rounded-md hover:bg-white hover:shadow-sm transition-all"
                      onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                    <button 
                      className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-900 rounded-md hover:bg-white hover:shadow-sm transition-all"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.product.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Order summary</h2>
            
            <div className="flex justify-between text-sm text-gray-600 pt-4">
              <p>Subtotal</p>
              <p className="font-semibold text-gray-900">${totalPrice().toFixed(2)}</p>
            </div>
            
            <div className="flex justify-between text-sm text-gray-600 pb-4 border-b border-gray-100">
              <p>Shipping estimate</p>
              <p className="font-semibold text-gray-900">$5.00</p>
            </div>
            
            <div className="flex justify-between text-base font-bold text-gray-900 pt-2">
              <p>Order total</p>
              <p>${(totalPrice() + 5).toFixed(2)}</p>
            </div>
            
            <Button size="lg" className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm" asChild>
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-400 pb-2">or</p>
              <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                Continue Shopping &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
