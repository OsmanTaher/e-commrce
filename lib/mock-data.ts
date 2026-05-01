import { Product, Order } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Experience premium sound quality with industry-leading noise cancellation.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/800/800',
    featured: true,
  },
  {
    id: '2',
    name: 'Minimalist Leather Backpack',
    description: 'A sleek, durable backpack perfect for daily commutes or weekend getaways.',
    price: 149.50,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/backpack/800/800',
    featured: true,
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    description: 'Track your health, workouts, and notifications right from your wrist.',
    price: 199.00,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/watch/800/800',
  },
  {
    id: '4',
    name: 'Ceramic Pour-Over Coffee Maker',
    description: 'Brew the perfect cup of coffee with this elegant ceramic pour-over set.',
    price: 45.00,
    category: 'Home & Kitchen',
    image: 'https://picsum.photos/seed/coffee/800/800',
    featured: true,
  },
  {
    id: '5',
    name: 'Organic Cotton T-Shirt',
    description: 'Breathable, sustainable, and incredibly soft organic cotton tee.',
    price: 28.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/tshirt/800/800',
  },
  {
    id: '6',
    name: 'Noise-Isolating Earbuds',
    description: 'Compact and powerful earbuds with deep bass and clear trebles.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/earbuds/800/800',
  },
  {
    id: '7',
    name: 'Classic Aviator Sunglasses',
    description: 'Timeless style meets UV protection with these classic aviators.',
    price: 115.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/sunglasses/800/800',
    featured: true,
  },
  {
    id: '8',
    name: 'Stainless Steel Water Bottle',
    description: 'Keep your drinks cold for 24 hours or hot for 12 hours.',
    price: 35.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/bottle/800/800',
  },
];

export const mockCategories = ['Electronics', 'Accessories', 'Home & Kitchen', 'Apparel'];

export const mockOrders: Order[] = [
  {
    id: 'ORD-4029',
    date: '2023-10-15',
    total: 344.99,
    status: 'Delivered',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[3], quantity: 1 },
    ],
  },
  {
    id: 'ORD-4102',
    date: '2023-11-02',
    total: 149.50,
    status: 'Shipped',
    items: [
      { product: mockProducts[1], quantity: 1 },
    ],
  },
];

export const getFeaturedProducts = () => mockProducts.filter((p) => p.featured);
export const getProductById = (id: string) => mockProducts.find((p) => p.id === id);
