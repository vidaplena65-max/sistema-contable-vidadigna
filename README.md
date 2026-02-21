# NotiDipurdu - Software base para emisora radial

Panel web ligero para operar una emisora radial y conectar rápidamente con redes sociales (Facebook, YouTube y TikTok).

## Funciones incluidas

- Botón directo para transmisión en línea.
- Accesos rápidos a Facebook, YouTube y TikTok.
- Tabla de programación diaria editable desde `app.js`.
- Módulos embebidos para video destacado y feed social.
- Botón para copiar enlaces sociales al portapapeles.

## Configuración rápida

Edita `app.js` y cambia:

- `config.streamUrl` para tu enlace real de streaming.
- `config.social.facebook`, `config.social.youtube`, `config.social.tiktok` con tus perfiles.
- `config.embeds.youtubeVideoId` para el video o directo de YouTube.
- `config.schedule` con tu parrilla de programación.

## Ejecutar localmente

```bash
python3 -m http.server 4173
```

Luego abre `http://localhost:4173`.
