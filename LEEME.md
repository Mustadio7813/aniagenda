# AniAgenda: instalación

## 1. Publicar la app
1. Crea un repositorio público en GitHub y sube todos estos archivos a la raíz.
2. Settings > Pages > Deploy from a branch > main > / (root).
3. Abre la dirección que te entrega GitHub.

## 2. Instalar
- PC (Chrome o Edge): icono "Instalar" en la barra de direcciones.
- Android (Chrome): menú ⋮ > Instalar aplicación (o Agregar a pantalla principal).

## 3. Sincronizar PC y Android (Firebase, plan gratuito)
1. En console.firebase.google.com crea un proyecto y agrega una app web.
2. Copia apiKey, authDomain, projectId y appId en config.js.
3. Authentication: activa Google y, en Settings > Authorized domains, agrega TUUSUARIO.github.io
4. Firestore Database: crea la base y publica estas reglas:

    rules_version = '2';
    service cloud.firestore {
      match /databases/{db}/documents {
        match /users/{uid} {
          allow read, write: if request.auth != null && request.auth.uid == uid;
        }
      }
    }

5. Inicia sesión con la misma cuenta en ambos equipos.
