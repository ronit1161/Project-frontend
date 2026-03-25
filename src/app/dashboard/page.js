"use client";

import { useStore } from '@/store/useStore';

export default function Dashboard() {
  const walletBalance = useStore((state) => state.walletBalance);
  const orders = useStore((state) => state.orders);
  
  const activeOrders = orders.filter(o => o.status === 'PENDING' || o.status === 'IN_PROGRESS').length;
  const completedOrders = orders.filter(o => o.status === 'COMPLETED').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
          Create New Gig
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center items-center hover:shadow-md transition">
          <span className="text-gray-500 font-medium mb-1">Wallet Balance</span>
          <span className="text-3xl font-bold text-gray-900">{walletBalance} Coins</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center items-center hover:shadow-md transition">
          <span className="text-gray-500 font-medium mb-1">Active Orders</span>
          <span className="text-3xl font-bold text-blue-600">{activeOrders}</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center items-center hover:shadow-md transition">
          <span className="text-gray-500 font-medium mb-1">Completed Jobs</span>
          <span className="text-3xl font-bold text-green-600">{completedOrders}</span>
        </div>
      </div>

      {/* Active Gigs mock */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Active Gigs</h2>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-8 text-center text-gray-500">
            You haven't created any gigs yet.
          </div>
        </div>
      </div>
    </div>
  );
}
