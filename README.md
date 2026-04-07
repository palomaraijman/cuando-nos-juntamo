# ¿Cuándo nos juntamos? 📅

App de calendario compartido para coordinar con amigas.

## Cómo deployar en Vercel (paso a paso)

### Paso 1: Subir el código a GitHub

1. Creá una cuenta en **github.com** si no tenés
2. Hacé click en el botón "+" (arriba a la derecha) → "New repository"
3. Nombre del repo: `cuando-nos-juntamos`
4. Dejalo en "Public" y hacé click en "Create repository"
5. En la página siguiente, hacé click en "uploading an existing file"
6. Arrastrá TODOS los archivos de esta carpeta (incluyendo la carpeta `api` y `public`)
7. Click en "Commit changes"

### Paso 2: Conectar con Vercel

1. Andá a **vercel.com** e iniciá sesión con tu cuenta de GitHub
2. Click en "Add New Project"
3. Seleccioná el repositorio `cuando-nos-juntamos`
4. Click en "Deploy" (sin cambiar nada)
5. Esperá 1-2 minutos... ¡listo!

### Paso 3: Agregar la base de datos (KV Storage)

1. En tu proyecto de Vercel, click en "Storage" (en el menú de arriba)
2. Click en "Create Database"
3. Elegí "KV" (Vercel KV)
4. Nombre: `cuando-nos-juntamos-kv`
5. Click en "Create"
6. Después click en "Connect to Project" y elegí tu proyecto
7. Vercel va a agregar las variables de entorno automáticamente

### Paso 4: ¡Compartir!

1. En tu proyecto de Vercel vas a ver una URL como `cuando-nos-juntamos.vercel.app`
2. ¡Copiá esa URL y mandásela a tus amigas por WhatsApp!
3. Dentro de la app también hay un botón de WhatsApp 🎉

## Uso de la app

- Cada una entra con su nombre y un emoji
- Hacé click en los horarios en que podés
- Los colores muestran cuántas pueden en ese horario:
  - 🟡 Claro = pocas personas
  - 🟠 Naranja = varias personas  
  - 🟢 Verde = ¡pueden casi todas! 🎉
- El borde rojo muestra TUS horarios marcados
- La app se actualiza automáticamente cada 15 segundos
