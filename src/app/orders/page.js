"use client";

import { useStore } from '@/store/useStore';
import OrderCard from '@/components/orders/OrderCard';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

function OrdersContent() {
  const allOrders = useStore((state) => state.orders);
  const searchParams = useSearchParams();
  const success = searchParams.get('success');

  const [filter, setFilter] = useState('All');

  // Filter logic
  const filteredOrders = allOrders.filter(order => {
    if (filter === 'Active') return order.status === 'PENDING' || order.status === 'IN_PROGRESS';
    if (filter === 'Completed') return order.status === 'COMPLETED';
    return true; // 'All'
  });

  // Empty state messages
  const getEmptyMessage = () => {
    if (allOrders.length === 0) return "You haven't placed any orders yet.";
    if (filter === 'Active') return "You don't have any active orders.";
    if (filter === 'Completed') return "You haven't completed any orders yet.";
    return "No orders found.";
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {success && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-md border border-green-200 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
          </svg>
          Order placed successfully!
        </div>
      )}

      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Your Orders</h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage your recent orders, complete them, and leave reviews.
        </p>

        {/* Filters */}
        <div className="mt-6 flex space-x-4">
          {['All', 'Active', 'Completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === tab 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
        {filteredOrders.length === 0 && (
          <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-200">
            {getEmptyMessage()}
          </div>
        )}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading orders...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
