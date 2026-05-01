import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts, mockCategories } from '@/lib/mock-data';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Hero Section */}
      <section className="bg-gray-900 rounded-2xl overflow-hidden relative h-[280px] md:h-[360px] flex-shrink-0 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10 w-full md:w-2/3"></div>
        <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-12 max-w-xl">
          <span className="text-blue-400 font-bold tracking-widest text-xs uppercase mb-3">Summer Collection 2024</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
            Performance Gear for Daily Motion
          </h1>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed max-w-sm">
            Engineered with precision fabrics to keep you moving through the city with style and comfort.
          </p>
          <div className="flex gap-4">
            <Button size="default" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold border-0" asChild>
              <Link href="/products">Shop Now</Link>
            </Button>
            <Button size="default" className="bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-semibold backdrop-blur-md border-0" variant="outline" asChild>
              <Link href="/products?category=Electronics">View Catalog</Link>
            </Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-2/3 md:w-1/2 flex items-center justify-center -z-0">
          <Image 
            src="https://picsum.photos/seed/hero/1200/800" 
            alt="Hero products"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Featured Categories */}
      <section className="flex-1 mt-4">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-xl font-bold">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {mockCategories.map((category) => (
            <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="group relative h-32 md:h-40 overflow-hidden rounded-xl bg-gray-100 shadow-sm border border-gray-100">
              <Image 
                src={`https://picsum.photos/seed/${category.replace(/[^a-zA-Z]/g, '')}/400/300`} 
                alt={category}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent transition-opacity group-hover:from-gray-900/90" />
              <div className="absolute inset-0 flex items-end p-4">
                <span className="text-white font-semibold text-base">{category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="flex-1 mt-4">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Essentials</h2>
          <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-700">
            Browse All Products &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
