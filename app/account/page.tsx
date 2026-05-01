import { mockOrders } from '@/lib/mock-data';
import Link from 'next/link';
import { Package, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Profile details */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-4 mb-6 pt-2 text-gray-400">
               <div className="h-16 w-16 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 text-gray-400">
                  <User size={32} />
               </div>
               <div>
                  <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                  <p className="text-sm text-gray-500">john.doe@example.com</p>
               </div>
            </div>
            
            <div className="space-y-3 pt-6 border-t border-gray-100">
              <Button variant="outline" className="w-full justify-start rounded-lg shadow-sm border-gray-200 font-bold">Edit Profile</Button>
              <Button variant="outline" className="w-full justify-start rounded-lg shadow-sm border-gray-200 font-bold">Manage Addresses</Button>
              <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg font-bold">Log out</Button>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="md:col-span-8">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Package size={20} className="mr-2 text-gray-500" />
              Order History
            </h2>
            
            <div className="space-y-6">
              {mockOrders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase">Order number</p>
                      <p className="text-sm font-semibold text-gray-900">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase">Date placed</p>
                      <p className="text-sm font-semibold text-gray-900">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase">Total amount</p>
                      <p className="text-sm font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                         order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                         order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                         'bg-blue-100 text-blue-700'
                       }`}>
                         {order.status}
                       </span>
                    </div>
                  </div>
                  
                  <div className="px-6 py-4 bg-white">
                    <ul className="divide-y divide-gray-100">
                      {order.items.map((item, i) => (
                        <li key={i} className="py-4 flex gap-4">
                          <div className="h-16 w-16 shrink-0 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                             <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 flex justify-between">
                            <div>
                               <p className="text-sm font-bold text-gray-900">
                                 <Link href={`/products/${item.product.id}`} className="hover:text-blue-600 transition-colors">
                                    {item.product.name}
                                 </Link>
                               </p>
                               <p className="text-xs text-gray-500 mt-1 font-medium">Qty: {item.quantity}</p>
                            </div>
                            <p className="text-sm font-bold text-gray-900">
                               ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
