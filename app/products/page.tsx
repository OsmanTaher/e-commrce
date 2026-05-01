import { ProductCard } from '@/components/ProductCard';
import { mockProducts, mockCategories } from '@/lib/mock-data';
import Link from 'next/link';

// Use searchParams to filter list (simulated)
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams;
  const categoryParam = resolvedSearchParams.category as string | undefined;

  const filteredProducts = categoryParam
    ? mockProducts.filter((p) => p.category === categoryParam)
    : mockProducts;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/products" 
                  className={`text-sm ${!categoryParam ? 'font-bold text-blue-600' : 'text-gray-500 hover:text-gray-900 font-medium'}`}
                >
                  All Products
                </Link>
              </li>
              {mockCategories.map((cat) => (
                <li key={cat}>
                  <Link 
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className={`text-sm ${categoryParam === cat ? 'font-bold text-blue-600' : 'text-gray-500 hover:text-gray-900 font-medium'}`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          <div className="mb-6 flex items-end justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              {categoryParam ? categoryParam : 'All Products'}
            </h1>
            <p className="text-sm font-medium text-gray-500">{filteredProducts.length} items</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-gray-500 bg-white rounded-xl border border-gray-100 shadow-sm">
              No products found for this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
