<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Dashboard</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="dashboard-container">
        <h1>Dashboard</h1>
        <p>Welcome to your XPaywment dashboard</p>
        <!-- Dashboard content would go here -->
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}
</style>