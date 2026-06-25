# Guía Técnica de Despliegue y Ejecución Local - VPER Media

Este proyecto ha sido desarrollado en **React 19 + Vite + TypeScript + TailwindCSS**, optimizado para ejecutarse localmente y desplegarse de manera segura en **Hostinger** como un sitio estático de alto rendimiento, **sin exponer el código fuente original**.

---

## 🚀 1. Ejecución en tu Ambiente Local

Para correr el proyecto en tu computadora localmente y realizar pruebas antes de subirlo, sigue estos sencillos pasos:

### Requisitos Previos
- Tener instalado **Node.js** (Versión 18 o superior recomendada).
- Tener instalado **npm** o **pnpm**.

### Pasos para Ejecutar
1. **Descomprimir el archivo ZIP** entregado en tu carpeta de preferencia.
2. Abre una terminal (consola) en la carpeta raíz del proyecto (`vper-media/`).
3. Instala las dependencias del proyecto ejecutando:
   ```bash
   npm install
   # o si usas pnpm:
   pnpm install
   ```
4. Inicia el servidor de desarrollo local ejecutando:
   ```bash
   npm run dev
   # o si usas pnpm:
   pnpm dev
   ```
5. Abre tu navegador e ingresa a: `http://localhost:3000/` o `http://localhost:5173/` (la terminal te indicará el puerto exacto).

---

## 📦 2. Cómo Desplegar en Hostinger (Estático y Seguro)

Hostinger permite hospedar sitios web estáticos de forma sumamente económica y rápida. Al hacer un **Build de Producción**, todo tu código React se compila, minimiza y ofusca en archivos HTML, CSS y JS planos dentro de la carpeta `dist/public/`. 

De esta forma, **tu código fuente original (.tsx, .ts, lógica de desarrollo) queda completamente protegido y no se expone al público**. Solo se suben los archivos optimizados listos para el navegador.

### Paso 1: Generar el Build de Producción
En la terminal de tu proyecto local, ejecuta el siguiente comando:
```bash
npm run build
# o si usas pnpm:
  pnpm run build
```
Este comando creará una carpeta llamada `dist/` en la raíz del proyecto. El contenido estático que debes subir a Hostinger se encuentra dentro de:
📂 **`dist/public/`**

### Paso 2: Subir los Archivos a Hostinger
1. Inicia sesión en tu panel de control de **Hostinger (hPanel)**.
2. Dirígete a **Administrador de Archivos (File Manager)** de tu dominio.
3. Entra a la carpeta raíz de tu sitio web, que usualmente es:
   📂 **`public_html/`**
4. Sube **todo el contenido que está dentro de la carpeta `dist/public/`** directamente a `public_html/`.
   * *Nota: No subas la carpeta `public` como tal, sino los archivos que están DENTRO de ella (como `index.html`, la carpeta `assets/`, etc.).*
5. ¡Listo! Tu sitio estará en línea de inmediato de forma 100% responsiva y segura.

---

## 🛠️ Detalles del Diseño y Tecnología Utilizada
- **Estilo Dark Premium**: Diseñado con un fondo negro absoluto (`#050505`) y acentos en gradiente de alta energía (Magenta a Naranja y Amarillo) que reflejan una estética de vanguardia creativa.
- **Tipografía**: Montserrat (importada directamente desde Google Fonts para garantizar máxima compatibilidad y carga rápida).
- **Imágenes Integradas**: Se extrajeron todas las imágenes y logos del Figma proporcionado y se subieron a un almacenamiento CDN seguro de alta velocidad para evitar demoras en la carga y optimizar el rendimiento (Vite las compila eficientemente).
- **Interacciones Fluidas**:
  - Carrusel automático en el Hero con transición de opacidad suave.
  - Cinta de logos infinita (ticker continuo) con pausa al pasar el cursor.
  - Galería con filtros interactivos que reorganiza dinámicamente las tarjetas (3 cards para Branding, 5 para Diseño, y las 6 completas para Campañas) según tus especificaciones del PDF.
  - Formulario de contacto responsive y estilizado de 2 columnas.
