import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      currentUser: {
        id: 'u_client_1',
        name: 'Alice Model',
        email: 'alice@example.com',
      },
      walletBalance: 1000,
      freelancerBalances: {}, // freelancerId -> amount
      orders: [],
      reviews: [],

      // Wallet Actions
      setWalletBalance: (newBalance) => set({ walletBalance: newBalance }),
      addFunds: (amount) => set((state) => ({ walletBalance: state.walletBalance + amount })),
      addFreelancerFunds: (freelancerId, amount) => set((state) => ({
        freelancerBalances: {
          ...state.freelancerBalances,
          [freelancerId]: (state.freelancerBalances[freelancerId] || 0) + amount
        }
      })),

      // Order Actions
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(order => 
          order.id === orderId ? { ...order, status } : order
        )
      })),
      markOrderReviewed: (orderId) => set((state) => ({
        orders: state.orders.map(order => 
          order.id === orderId ? { ...order, isReviewed: true } : order
        )
      })),

      // Review Actions
      addReview: (review) => set((state) => ({ reviews: [review, ...state.reviews] }))
    }),
    {
      name: 'marketplace-storage', // local storage key
    }
  )
);
