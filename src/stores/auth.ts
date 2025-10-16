// src/stores/auth.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { Preferences } from '@capacitor/preferences';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  const isAuthenticated = ref(false);
  const biometricsAvailable = ref(false);

  // Getters
  const getUser = computed(() => user.value);
  const getToken = computed(() => token.value);
  const isAuth = computed(() => isAuthenticated.value);

  // Actions
  const initializeAuth = async () => {
    // Check for stored token
    const { value } = await Preferences.get({ key: 'auth_token' });
    if (value) {
      token.value = value;
      await validateToken(value);
    }

    // Biometrics not available in this setup
    biometricsAvailable.value = false;
  };

  const validateToken = async (authToken: string) => {
    try {
      // Mock API call - replace with actual validation
      const userData = await mockValidateToken(authToken);
      user.value = userData;
      isAuthenticated.value = true;
    } catch (error) {
      await logout();
    }
  };

  const login = async (credentials: { email: string; password: string }) => {
    try {
      const response = await mockLogin(credentials);
      token.value = response.token;
      user.value = response.user;
      isAuthenticated.value = true;

      // Store token securely
      await Preferences.set({ key: 'auth_token', value: response.token });

      return response;
    } catch (error) {
      throw error;
    }
  };

  const loginWithBiometrics = async () => {
    throw new Error('Biometrics not available in this setup');
  };

  const logout = async () => {
    user.value = null;
    token.value = null;
    isAuthenticated.value = false;

    await Preferences.remove({ key: 'auth_token' });
  };

  // Initialize on store creation
  initializeAuth();

  return {
    user,
    token,
    isAuthenticated,
    biometricsAvailable,
    getUser,
    getToken,
    isAuth,
    login,
    loginWithBiometrics,
    logout,
    initializeAuth
  };
});

// Mock functions
async function mockLogin(credentials: any) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: '1',
          email: credentials.email,
          name: 'John Doe',
          phone: '+1234567890'
        }
      });
    }, 1500);
  });
}

async function mockValidateToken(token: string) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: '1',
        email: 'john@example.com',
        name: 'John Doe',
        phone: '+1234567890'
      });
    }, 500);
  });
}
