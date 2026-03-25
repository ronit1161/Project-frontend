import { useStore } from '@/store/useStore';
import { walletService } from './walletService';

export const orderService = {
  placeOrder: (gig) => {
    // 1. Check current capabilities and hold coins (Simulated Escrow)
    try {
      walletService.deductFunds(gig.price);
    } catch (error) {
      return { success: false, error: error.message };
    }

    // 2. Format proper order structure (Note: gig model uses freelancerId)
    const newOrder = {
      id: `ORD_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      gigId: gig.id,
      freelancerId: gig.freelancerId || 'u_freelancer_mock',
      gigTitle: gig.title,
      price: gig.price,
      status: 'PENDING',
      isReviewed: false,
      createdAt: new Date().toISOString(),
    };

    // 3. Persist order into Zustand Store mapped to localStorage
    useStore.getState().addOrder(newOrder);

    return { 
      success: true, 
      order: newOrder,
      message: 'Order placed successfully!'
    };
  },

  completeOrder: (orderId) => {
    const state = useStore.getState();
    const order = state.orders.find(o => o.id === orderId);

    if (!order) {
      return { success: false, error: 'Order not found' };
    }

    if (order.status !== 'PENDING') {
      return { success: false, error: 'Only PENDING orders can be completed' };
    }

    // 1. Update status to COMPLETED
    state.updateOrderStatus(orderId, 'COMPLETED');

    // 2. Release Escrow tracking to Freelancer's Balance
    walletService.releaseFundsToFreelancer(order.freelancerId, order.price);

    return {
      success: true,
      message: `Order marked as COMPLETED.`
    };
  },

  submitReview: (orderId, rating, comment) => {
    const state = useStore.getState();
    const order = state.orders.find(o => o.id === orderId);

    if (!order) return { success: false, error: 'Order not found' };
    if (order.status !== 'COMPLETED') return { success: false, error: 'Order must be completed to review' };
    if (order.isReviewed) return { success: false, error: 'Order is already reviewed' };
    
    // Create Review Object
    const review = {
      id: `REV_${Date.now()}`,
      orderId,
      gigId: order.gigId,
      reviewerId: state.currentUser.id,
      reviewerName: state.currentUser.name,
      freelancerId: order.freelancerId,
      rating,
      comment,
      createdAt: new Date().toISOString()
    };

    state.addReview(review);
    state.markOrderReviewed(orderId);

    return { success: true, message: 'Review successfully posted!' };
  }
};
