   import { CapacitorConfig } from '@capacitor/cli';

   const config: CapacitorConfig = {
     appId: 'com.e11venstore.app',
     appName: 'E11StoreApp',
     
     server: {
       androidScheme: 'https'  // ← Para prod: Usa HTTPS; para dev: 'http'
     },
     plugins: {
       // Tus plugins (ej: Camera, Geolocation)
     },
   };

   export default config;
   