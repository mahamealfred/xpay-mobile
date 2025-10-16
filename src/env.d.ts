// src/env.d.ts
/// <reference types="vite/client" />

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $capacitor: any;
  }
}

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string
  readonly VITE_STRIPE_PUBLISHABLE_KEY: string
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}