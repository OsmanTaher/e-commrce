import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Truck } from 'lucide-react';
import { getProductById } from '@/lib/mock-data';
import { ProductActions } from '@/components/ProductActions';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);
  
  if (!product) {
    return { title: 'Product Not Found' };
  }
  
  return {
    title: `${product.name} | Modern Store`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      <Link href="/products" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" />
        Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {/* Product Images */}
        <div className="flex flex-col space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 border border-gray-100 shadow-sm">
            <Image 
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square rounded-xl bg-gray-100 overflow-hidden cursor-pointer opacity-70 hover:opacity-100 border-2 border-transparent hover:border-blue-500 transition-all">
                 <Image 
                  src={`${product.image}?v=${i}`}
                  alt={`${product.name} view ${i}`}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col py-6">
          <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-3">{product.category}</span>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
          
          <div className="mt-8 text-sm text-gray-600 leading-relaxed font-medium">
            <p>{product.description}</p>
          </div>

          <ProductActions product={product} />

          <div className="mt-12 space-y-4 rounded-xl bg-white border border-gray-100 shadow-sm p-6">
            <div className="flex items-start">
              <Truck className="h-5 w-5 text-gray-400 mt-0.5" />
              <div className="ml-3">
                <h3 className="text-sm font-bold text-gray-900">Free shipping</h3>
                <p className="mt-1 text-sm text-gray-500">On all orders over $100.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Check className="h-5 w-5 text-gray-400 mt-0.5" />
              <div className="ml-3">
                <h3 className="text-sm font-bold text-gray-900">30-day returns</h3>
                <p className="mt-1 text-sm text-gray-500">Not satisfied? Return it for a full refund.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
