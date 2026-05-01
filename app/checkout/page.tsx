"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderComplete(true);
      clearCart();
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-6">
        <CheckCircle2 size={64} className="mx-auto text-green-500" />
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Order Confirmed!</h1>
        <p className="text-lg text-zinc-500">Thank you for your purchase. We've sent a confirmation email to your inbox.</p>
        <p className="font-mono text-sm bg-zinc-100 py-2 px-4 rounded inline-block">Order #ORD-{Math.floor(1000 + Math.random() * 9000)}</p>
        <div className="pt-8">
          <Button size="lg" asChild>
            <Link href="/account">View My Orders</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-gray-200 pt-8">
        <div className="lg:col-span-7 space-y-8">
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1">Email address</label>
                  <Input type="email" id="email" required placeholder="you@example.com" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-1">First name</label>
                  <Input type="text" id="firstName" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-1">Last name</label>
                  <Input type="text" id="lastName" required />
                </div>
                <div className="col-span-2">
                  <label htmlFor="address" className="block text-sm font-bold text-gray-700 mb-1">Address</label>
                  <Input type="text" id="address" required />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="city" className="block text-sm font-bold text-gray-700 mb-1">City</label>
                  <Input type="text" id="city" required />
                </div>
                <div>
                  <label htmlFor="zip" className="block text-sm font-bold text-gray-700 mb-1">ZIP code</label>
                  <Input type="text" id="zip" required />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method <span className="text-sm font-normal text-gray-500">(Mock)</span></h2>
              <div className="grid grid-cols-2 gap-4 bg-gray-50 border border-gray-100 p-6 rounded-xl">
                <div className="col-span-2">
                  <label htmlFor="cardName" className="block text-sm font-bold text-gray-700 mb-1">Name on card</label>
                  <Input type="text" id="cardName" required placeholder="John Doe" />
                </div>
                <div className="col-span-2">
                  <label htmlFor="cardNum" className="block text-sm font-bold text-gray-700 mb-1">Card number</label>
                  <Input type="text" id="cardNum" required placeholder="0000 0000 0000 0000" />
                </div>
                <div>
                  <label htmlFor="exp" className="block text-sm font-bold text-gray-700 mb-1">Expiration date</label>
                  <Input type="text" id="exp" required placeholder="MM/YY" />
                </div>
                <div>
                  <label htmlFor="cvc" className="block text-sm font-bold text-gray-700 mb-1">CVC</label>
                  <Input type="text" id="cvc" required placeholder="123" />
                </div>
              </div>
            </section>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-xl bg-white shadow-sm p-6 sticky top-24 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order summary</h2>
            
            <ul className="space-y-4 divide-y divide-gray-100 mb-6">
              {items.map((item) => (
                <li key={item.product.id} className="flex py-4">
                  <div className="h-16 w-16 relative flex-shrink-0 overflow-hidden rounded-md border border-gray-100">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col justify-center">
                    <div className="flex justify-between text-sm font-bold text-gray-900">
                      <h3 className="line-clamp-1">{item.product.name}</h3>
                      <p className="ml-4">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">Qty {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Subtotal</p>
                <p className="text-sm font-semibold text-gray-900">${totalPrice().toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Shipping</p>
                <p className="text-sm font-semibold text-gray-900">$5.00</p>
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <p className="text-base font-bold text-gray-900">Total</p>
                <p className="text-base font-bold text-gray-900">${(totalPrice() + 5).toFixed(2)}</p>
              </div>
            </div>

            <Button 
              type="submit" 
              form="checkout-form"
              size="lg" 
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
              disabled={isSubmitting || items.length === 0}
            >
              {isSubmitting ? 'Processing...' : `Pay $${(totalPrice() + 5).toFixed(2)}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
