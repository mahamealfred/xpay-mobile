<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Transactions</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="transactions-container">
        <h1>Transactions</h1>
        <p>View your transaction history</p>
        <!-- Transactions list would go here -->
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.transactions-container {
  padding: 20px;
}
</style>