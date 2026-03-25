import { useStore } from '@/store/useStore';

export const walletService = {
  checkBalance: (price) => {
    const state = useStore.getState();
    return state.walletBalance >= price;
  },
  
  deductFunds: (price) => {
    const state = useStore.getState();
    const currentBalance = state.walletBalance;
    
    if (currentBalance < price) {
      throw new Error('Insufficient wallet balance');
    }
    
    // Deduct coins to simulate HOLD (Escrow) mode
    state.setWalletBalance(currentBalance - price);
    return true;
  },

  releaseFundsToFreelancer: (freelancerId, amount) => {
    // Escrow Release: Transfer the previously held funds directly to the freelancer
    useStore.getState().addFreelancerFunds(freelancerId, amount);
    return true;
  }
};
