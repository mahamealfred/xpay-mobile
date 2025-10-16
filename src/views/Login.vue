<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="login-container">
        <h1>Welcome to XPaywment</h1>
        <p>Please log in to continue</p>
        <!-- Login form would go here -->
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.login-container {
  padding: 20px;
  text-align: center;
}
</style>