"use client";

import Link from 'next/link';
import { useState } from 'react';
import { orderService } from '@/services/orderService';
import { useStore } from '@/store/useStore';

export default function OrderCard({ order }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  // Fetch reviews if any
  const reviews = useStore(state => state.reviews);
  const myReview = reviews.find(r => r.orderId === order.id);

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
  };

  const statusColor = statusColors[order.status] || 'bg-gray-100 text-gray-800';

  const handleComplete = () => {
    setIsProcessing(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    setTimeout(() => {
      const res = orderService.completeOrder(order.id);
      setIsProcessing(false);
      if (res.success) {
        setSuccessMsg(res.message);
      } else {
        setErrorMsg(res.error);
      }
    }, 500);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMsg('');

    setTimeout(() => {
      const res = orderService.submitReview(order.id, rating, comment);
      setIsProcessing(false);
      if (res.success) {
        setSuccessMsg(res.message);
        setShowReviewForm(false);
      } else {
        setErrorMsg(res.error);
      }
    }, 500);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col gap-4 hover:shadow-md transition-shadow">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-xs font-mono text-gray-500">{order.id}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
              {order.status.replace('_', ' ')}
            </span>
          </div>
          <h3 className="text-lg font-medium text-gray-900">{order.gigTitle}</h3>
          <p className="text-sm text-gray-500 mt-1">Ordered on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
          <div className="text-lg font-bold text-gray-900 mb-0 sm:mb-2">{order.price} Coins</div>
          
          {/* Action Button conditionally rendered */}
          {order.status === 'PENDING' && (
            <button 
              onClick={handleComplete}
              disabled={isProcessing}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
            >
              Mark as Completed
            </button>
          )}

          {order.status === 'COMPLETED' && !order.isReviewed && !showReviewForm && (
            <button 
              onClick={() => setShowReviewForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Leave a Review
            </button>
          )}

        </div>
      </div>

      {/* Messaging */}
      {successMsg && (
        <div className="p-3 bg-green-50 text-green-700 text-sm rounded-md border border-green-200">
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
          {errorMsg}
        </div>
      )}

      {/* Review Form expansion */}
      {showReviewForm && (
        <form onSubmit={handleReviewSubmit} className="mt-4 border-t border-gray-100 pt-4">
          <h4 className="text-md font-bold text-gray-900 mb-3">Rate your experience</h4>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
            <select 
              value={rating} 
              onChange={(e) => setRating(Number(e.target.value))}
              className="mt-1 block w-24 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm border"
            >
              {[5,4,3,2,1].map(num => (
                <option key={num} value={num}>{num} Stars</option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
            <textarea 
              rows="3" 
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="How was the freelancer's work?"
              className="shadow-sm focus:ring-blue-500 p-2 border border-gray-300 focus:border-blue-500 block w-full sm:text-sm rounded-md"
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button 
              type="button" 
              onClick={() => setShowReviewForm(false)}
              className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isProcessing}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50"
            >
              {isProcessing ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      )}

      {/* Display Submitted Review */}
      {order.isReviewed && myReview && (
        <div className="mt-2 border-t border-gray-100 pt-4">
          <h4 className="text-sm font-bold text-gray-900 mb-2">Your Review</h4>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center space-x-1 mb-2">
              <span className="text-yellow-500 font-bold">★ {myReview.rating}</span>
            </div>
            <p className="text-sm text-gray-700 italic">"{myReview.comment}"</p>
          </div>
        </div>
      )}

    </div>
  );
}
