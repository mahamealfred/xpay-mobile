// src/utils/haptics.ts
import { Haptics, ImpactStyle } from '@capacitor/haptics';

export class HapticsService {
  static async impact(style: ImpactStyle = ImpactStyle.Medium) {
    try {
      await Haptics.impact({ style });
    } catch (error) {
      console.warn('Haptics not available:', error);
    }
  }

  static async notification(type: 'success' | 'warning' | 'error' = 'success') {
    try {
      await Haptics.notification({ type });
    } catch (error) {
      console.warn('Haptics not available:', error);
    }
  }

  static async selection() {
    try {
      await Haptics.selection();
    } catch (error) {
      console.warn('Haptics not available:', error);
    }
  }

  // Specific haptic feedback methods for payment app
  static async paymentSuccess() {
    await this.notification('success');
  }

  static async paymentError() {
    await this.notification('error');
  }

  static async buttonPress() {
    await this.impact(ImpactStyle.Light);
  }

  static async refresh() {
    await this.impact(ImpactStyle.Medium);
  }

  static async importantAction() {
    await this.impact(ImpactStyle.Heavy);
  }
}