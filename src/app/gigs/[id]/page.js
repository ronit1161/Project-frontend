"use client";

import { use } from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { dummyGigs } from '@/lib/dummy-data';
import { orderService } from '@/services/orderService';
import Link from 'next/link';

export default function GigDetails({ params }) {
  const resolvedParams = use(params);
  const gigId = resolvedParams.id;
  const gig = dummyGigs.find((g) => g.id === gigId) || dummyGigs[0];
  const router = useRouter();
  
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleOrder = () => {
    setError('');
    setIsProcessing(true);
    
    // Slight mockup delay for UX
    setTimeout(() => {
      const result = orderService.placeOrder(gig);
      if (result.success) {
        router.push('/orders?success=true');
      } else {
        setError(result.error || 'Failed to place order');
        setIsProcessing(false);
      }
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="lg:w-2/3">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{gig.title}</h1>
          <div className="flex items-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>
              <span className="font-medium text-gray-900">{gig.freelancerName}</span>
            </div>
            <div className="h-4 w-px bg-gray-300"></div>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-yellow-500">★ {gig.rating}</span>
              <span className="text-gray-500">({gig.reviews} reviews)</span>
            </div>
          </div>

          <div className="aspect-w-16 aspect-h-9 w-full rounded-xl overflow-hidden mb-8">
            <img src={gig.thumbnail} alt={gig.title} className="w-full h-auto object-cover" />
          </div>

          <div className="prose max-w-none text-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Gig</h2>
            <p>
              I will provide you with high-quality work tailored to your needs. This gig includes 
              everything required to get your project off the ground. With over {gig.reviews} satisfied clients,
              you can expect top-tier communication, fast delivery, and professional results.
            </p>
            <p className="mt-4">
              <strong>What's included:</strong>
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>High-quality deliverables</li>
              <li>Source files (where applicable)</li>
              <li>2 Revisions</li>
              <li>Commercial Use</li>
            </ul>
          </div>
        </div>

        {/* Sidebar / Checkout */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm sticky top-24 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">Standard Package</h3>
              <span className="text-2xl font-bold text-gray-900">{gig.price} Coins</span>
            </div>
            <p className="text-gray-600 mb-6">
              A comprehensive package that covers all your basic requirements efficiently.
            </p>
            <div className="flex items-center text-gray-700 mb-2">
              <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>3 Days Delivery</span>
            </div>
            <div className="flex items-center text-gray-700 mb-8">
              <svg className="w-5 h-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>2 Revisions</span>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
                {error}
              </div>
            )}
            
            <button 
              onClick={handleOrder}
              disabled={isProcessing}
              className={`w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white transition-colors ${
                isProcessing ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isProcessing ? 'Processing... ' : `Order Now (${gig.price} Coins)`}
            </button>
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">You won't be charged yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
