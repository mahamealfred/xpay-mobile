<!-- src/App.vue -->
<template>
  <ion-app>
    <ion-split-pane content-id="main-content">
      <ion-menu content-id="main-content" type="overlay">
        <ion-content>
          <ion-list id="inbox-list">
            <ion-list-header>XPaywment</ion-list-header>
            <ion-note>Welcome, {{ authStore.user?.name }}</ion-note>

            <ion-menu-toggle auto-hide="false" v-for="(item, i) in appPages" :key="i">
              <ion-item 
                @click="selectedIndex = i" 
                router-direction="root" 
                :router-link="item.url" 
                lines="none" 
                detail="false" 
                class="hydrated"
                :class="{ selected: selectedIndex === i }"
              >
                <ion-icon aria-hidden="true" :icon="item.icon" slot="start"></ion-icon>
                <ion-label>{{ item.title }}</ion-label>
              </ion-item>
            </ion-menu-toggle>
          </ion-list>

          <ion-list>
            <ion-item @click="logout" button lines="none">
              <ion-icon aria-hidden="true" :icon="logOutOutline" slot="start"></ion-icon>
              <ion-label>Logout</ion-label>
            </ion-item>
          </ion-list>
        </ion-content>
      </ion-menu>

      <ion-router-outlet id="main-content"></ion-router-outlet>
    </ion-split-pane>
  </ion-app>
</template>

<script setup lang="ts">
import { 
  IonApp, 
  IonContent, 
  IonIcon, 
  IonItem, 
  IonLabel, 
  IonList, 
  IonListHeader, 
  IonMenu, 
  IonMenuToggle, 
  IonNote, 
  IonRouterOutlet, 
  IonSplitPane 
} from '@ionic/vue';
import { ref, computed } from 'vue';
import { 
  cardOutline, 
  homeOutline, 
  personOutline, 
  logOutOutline,
  listOutline 
} from 'ionicons/icons';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const router = useRouter();
const authStore = useAuthStore();
const selectedIndex = ref(0);

const appPages = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: homeOutline
  },
  {
    title: 'Payments',
    url: '/payment',
    icon: cardOutline
  },
  {
    title: 'Transactions',
    url: '/transactions',
    icon: listOutline
  },
  {
    title: 'Profile',
    url: '/profile',
    icon: personOutline
  }
];

const logout = async () => {
  await authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
ion-menu ion-content {
  --background: var(--ion-item-background, var(--ion-background-color, #fff));
}

ion-menu.md ion-content {
  --padding-start: 8px;
  --padding-end: 8px;
  --padding-top: 20px;
  --padding-bottom: 20px;
}

ion-menu.md ion-list {
  padding: 20px 0;
}

ion-menu.md ion-item.selected {
  --background: rgba(var(--ion-color-primary-rgb), 0.14);
}

ion-menu.md ion-item.selected ion-icon {
  color: var(--ion-color-primary);
}
</style>