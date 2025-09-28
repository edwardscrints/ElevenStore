# ELEVEN STORE APP

Proyecto Ionic-Angular  
**E11StoreApp:** Vitrina tipo Boutique Online para dispositivos Android / iOS

🛍️ Proyecto Tienda Online  
(Ionic + Angular | Hybrid | Android | iOS | PWA)  
Una aplicación móvil híbrida construida con Ionic + Angular que muestra un catálogo de productos, control de geolocalización y permite comprar productos y servicios de belleza.

Esta app funciona para dispositivos Android (Android 10 en adelante), iOS y como PWA.

---

## 🚀 Características

- 🔐 Inicia sesión con credenciales registradas
- 📱 Construida con Ionic y Angular
- 🛒 Catálogo de productos y servicios de belleza
- 📦 Gestión de carrito de compras
- 📍 Geolocalización para servicios
- 🌐 Soporte multiplataforma (Android, iOS, PWA)
- 🎨 Fondo animado en login con Lottie
- 🧑‍💼 Gestión de usuarios y autenticación
- 🌈 Temas personalizables (colores y estilos)

---

## 🔌 Plugins de Ionic/Capacitor Utilizados

Estos son algunos de los plugins integrados en la app:

- **@capacitor/core**  
  Funcionalidad base de Capacitor para acceder a APIs nativas.

- **@capacitor/android**  
  Soporte para plataforma Android.

- **@capacitor/geolocation**  
  Acceso a la ubicación del dispositivo.

- **@capacitor/storage**  
  Almacenamiento local seguro.

- **@capacitor/app**  
  Gestión del ciclo de vida de la app.

- **@capacitor/haptics**  
  Vibración y retroalimentación háptica.

- **@capacitor/toast**  
  Notificaciones tipo toast nativas.

- **@ionic/angular**  
  Componentes UI y utilidades de Ionic para Angular.

- **lottie-web**  
  Soporte para animaciones Lottie en el login.

> **Nota:** Puedes consultar la lista completa y versiones exactas en el archivo `package.json`.

---

## 🛠️ Tecnologías y Versiones

- **Ionic Framework:** v6.x
- **Angular:** v16.x
- **Capacitor:** v5.x
- **Node.js:** v18.x
- **npm:** v9.x
- **LottieFiles:** Para animaciones en login
- **Android Studio:** Para pruebas en dispositivos Android
- **Sass:** Para estilos personalizados
- **TypeScript:** v5.x

> **Nota:** Consulta el archivo `package.json` para ver las versiones exactas de cada dependencia.

---

## ⚙️ Instalación y Uso

1. Clona el repositorio:
    Ubica el repositorio en bitbucket

   ```sh
   git clone https://github.com/edwardscrints/ElevenStore.git
   cd E11StoreApp
   ```

2. Instala las dependencias:
   ```sh
   npm install
   ```

3. Ejecuta la app en el navegador:
   ```sh
   ionic serve
   ```

4. Para compilar en Android:
   ```sh
   ionic build
   npx cap sync android
   npx cap open android
   ```

---

## 📁 Estructura del Proyecto

- `src/app/` - Código fuente de la aplicación
- `src/assets/` - Imágenes, animaciones Lottie, etc.
- `src/global.scss` - Estilos globales
- `src/environments/` - Configuración de entornos

---

## 📝 Notas adicionales

- El fondo animado del login se encuentra en `src/assets/fondo-login.json` y se puede cambiar por cualquier animación Lottie.
- Los colores de los botones y temas se configuran en `src/theme/variables.scss`.
- Para cambiar la URL de la API, edita los archivos en `src/environments/`.

- Se dejan algunas capturas de ejecucion en dispositivo `src/assetscaptures/`

---

## 📄 Licencia

Proyecto open-source bajo licencia MIT.

---

## 👨‍💻 Autor

Desarrollado por [Edward Gabriel].
