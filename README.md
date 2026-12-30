# AniAgenda

Calendario PWA de anime (formato TV, ventana móvil de 7 días, horario de Chile `America/Santiago`) con sincronización opcional en Firebase y exportación a `.txt`.

## Abrir la app

👉 **[Abrir AniAgenda](https://mustadio7813.github.io/aniagenda/)**

## Instalar en PC y Android

### PC (Chrome o Edge)
- **Chrome:** abre [https://mustadio7813.github.io/aniagenda/](https://mustadio7813.github.io/aniagenda/) y haz clic en el ícono de **Instalar** (pantalla con flecha) en la barra de direcciones *(o menú `⋮` → **Enviar, guardar y compartir** → **Instalar página como app**)*.
- **Edge:** abre la misma URL y haz clic en el ícono de **Instalar aplicación** en la barra de direcciones *(o menú `⋯` → **Aplicaciones** → **Instalar este sitio como una aplicación**)*.

### Android (Chrome)
1. Abre [https://mustadio7813.github.io/aniagenda/](https://mustadio7813.github.io/aniagenda/) en Chrome.
2. Toca el menú **`⋮`** → **Instalar aplicación** *(o **Agregar a pantalla principal**)*.

## Sincronizar PC y Android (Firebase, plan gratuito Spark)
1. En [Firebase Console](https://console.firebase.google.com/) crea un proyecto y agrega una app web.
2. Copia `apiKey`, `authDomain`, `projectId` y `appId` en `config.js`.
3. En **Authentication**, activa el proveedor **Google** y agrega `mustadio7813.github.io` en **Settings → Authorized domains**.
4. En **Firestore Database**, crea la base de datos y publica estas reglas:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

5. Inicia sesión con la misma cuenta de Google en PC y Android.
