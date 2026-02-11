# Pixel Art Valentine's Museum

Un "sitio-juego" romántico estilo pixel art para pedirle a alguien especial que sea tu San Valentín.

## 🚀 Cómo empezar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en tu navegador:**
   Generalmente en `http://localhost:5173`

## 🎨 Assets Requeridos

Para que el proyecto se vea al 100%, necesitas agregar los siguientes archivos en la carpeta `src/assets/`:

### 1. Música (`src/assets/audio/`)
- `music.mp3`: Una canción romántica instrumental en loop.

### 2. Fuentes (`src/assets/fonts/`)
- `pixel.woff`: Una fuente pixel art (ej. "Press Start 2P" o similar).

### 3. El Gatito (`src/assets/cat/`)
- `cat.png`: Sprite del gato en reposo (idle) mirando a la derecha (64x64px recomendado).
- `catwalk.png`: Sprite del gato caminando (walking) (64x64px).

### 4. Fotos (`src/assets/photos/`)
Agrega 10 fotos con los nombres:
- `photo01.png`
- `photo02.png`
- ...
- `photo10.png`

Si no tienes las fotos aún, el sistema mostrará un placeholder.

## 📱 Notas de Diseño

- El proyecto está diseñado con **Mobile First** en mente.
- Usa unidades relativas y `clamp()` para asegurar que se vea bien en cualquier dispositivo.
- No usa Canvas, todo es DOM + CSS Transforms para máxima compatibilidad y nitidez de texto.

## ❤️ Personalización

Edita el archivo `src/data/exhibits.js` para cambiar los mensajes de cada sala.

---
¡Mucha suerte! 💘
