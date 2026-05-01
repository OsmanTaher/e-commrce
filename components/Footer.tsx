import Link from 'next/link';

export function Footer() {
  return (
    <footer className="h-[48px] bg-white border-t border-gray-200 px-8 flex items-center justify-between text-xs text-gray-400 flex-shrink-0 mt-auto">
      <span>&copy; {new Date().getFullYear()} MODERN Store. All rights reserved.</span>
      <div className="flex gap-6 hidden sm:flex">
        <Link href="#" className="hover:text-gray-600 text-gray-400">Privacy Policy</Link>
        <Link href="#" className="hover:text-gray-600 text-gray-400">Terms of Service</Link>
        <Link href="#" className="hover:text-gray-600 text-gray-400">Shipment Tracking</Link>
      </div>
    </footer>
  );
}
