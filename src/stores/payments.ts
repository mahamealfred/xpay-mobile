// src/stores/payments.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'wallet';
  last4?: string;
  brand?: string;
  expiry?: string;
  isDefault: boolean;
}

interface Transaction {
  id: string;
  amount: number;
  type: 'sent' | 'received' | 'payment' | 'refund';
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  recipient?: string;
  sender?: string;
}

export const usePaymentsStore = defineStore('payments', () => {
  const paymentMethods = ref<PaymentMethod[]>([]);
  const transactions = ref<Transaction[]>([]);
  const balance = ref(1250.75);
  const isLoading = ref(false);

  // Getters
  const getPaymentMethods = computed(() => paymentMethods.value);
  const getDefaultPaymentMethod = computed(() => 
    paymentMethods.value.find(method => method.isDefault)
  );
  const getRecentTransactions = computed(() => {
    return [...transactions.value]
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);
  });

  // Actions
  const initializePayments = async () => {
    await loadPaymentMethods();
    await loadTransactions();
  };

  const loadPaymentMethods = async () => {
    isLoading.value = true;
    try {
      // Mock API call
      const methods = await mockFetchPaymentMethods();
      paymentMethods.value = methods;
    } catch (error) {
      console.error('Failed to load payment methods:', error);
    } finally {
      isLoading.value = false;
    }
  };

  const loadTransactions = async () => {
    try {
      // Mock API call
      const txns = await mockFetchTransactions();
      transactions.value = txns;
    } catch (error) {
      console.error('Failed to load transactions:', error);
    }
  };

  const sendPayment = async (paymentData: {
    amount: number;
    recipient: string;
    description?: string;
    paymentMethodId: string;
  }) => {
    isLoading.value = true;
    
    try {
      // Haptic feedback
      await Haptics.impact({ style: ImpactStyle.Medium });

      // Mock API call
      const result = await mockProcessPayment(paymentData);
      
      // Update local state
      balance.value -= paymentData.amount;
      transactions.value.unshift({
        id: result.id,
        amount: -paymentData.amount,
        type: 'sent',
        description: paymentData.description || `Payment to ${paymentData.recipient}`,
        date: new Date().toISOString(),
        status: 'completed',
        recipient: paymentData.recipient
      });

      // Success haptic
      await Haptics.notification({ type: 'success' });
      
      return result;
    } catch (error) {
      // Error haptic
      await Haptics.notification({ type: 'error' });
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  const requestPayment = async (requestData: {
    amount: number;
    from: string;
    description?: string;
  }) => {
    try {
      // Mock API call
      const result = await mockRequestPayment(requestData);
      
      transactions.value.unshift({
        id: result.id,
        amount: requestData.amount,
        type: 'received',
        description: requestData.description || `Request from ${requestData.from}`,
        date: new Date().toISOString(),
        status: 'pending',
        sender: requestData.from
      });

      return result;
    } catch (error) {
      throw error;
    }
  };

  // Initialize on store creation
  initializePayments();

  return {
    paymentMethods,
    transactions,
    balance,
    isLoading,
    getPaymentMethods,
    getDefaultPaymentMethod,
    getRecentTransactions,
    sendPayment,
    requestPayment,
    loadPaymentMethods,
    loadTransactions
  };
});

// Mock functions
async function mockFetchPaymentMethods(): Promise<PaymentMethod[]> {
  return [
    {
      id: 'pm_1',
      type: 'card',
      last4: '4242',
      brand: 'visa',
      expiry: '12/25',
      isDefault: true
    },
    {
      id: 'pm_2',
      type: 'card',
      last4: '8888',
      brand: 'mastercard',
      expiry: '08/24',
      isDefault: false
    }
  ];
}

async function mockFetchTransactions(): Promise<Transaction[]> {
  return [
    {
      id: 'tx_1',
      amount: -50.00,
      type: 'sent',
      description: 'Coffee shop',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
      recipient: 'Starbucks'
    },
    {
      id: 'tx_2',
      amount: 100.00,
      type: 'received',
      description: 'Payment from John',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: 'completed',
      sender: 'john@example.com'
    }
  ];
}

async function mockProcessPayment(data: any) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: 'tx_' + Date.now() });
    }, 2000);
  });
}

async function mockRequestPayment(data: any) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: 'req_' + Date.now() });
    }, 1000);
  });
}
