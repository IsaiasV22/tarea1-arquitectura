# Tarea 1 - Arquitectura de Software

Portafolio personal de **Isaías Víquez Soto**, construido con [Nuxt 4](https://nuxt.com/) como sitio estático y desplegado en Netlify.

## 🔗 Demo en producción

**[https://tarea1-arqui-isaiasviquez.netlify.app/](https://tarea1-arqui-isaiasviquez.netlify.app/)**

## Descripción

Sitio de una sola pieza con 5 secciones/páginas:

- **Inicio** — presentación y llamada a la acción.
- **Sobre Mí** — trayectoria y experiencia (timeline).
- **Proyectos** — listado de proyectos en los que he participado.
- **Contacto** — medios de contacto (correo, teléfono, LinkedIn).
- **Blog** — listado de artículos con rutas dinámicas por post (`/blog/:id`).

Todas las páginas comparten un layout único (`app/layouts/default.vue`) con header y footer, navegación con `<NuxtLink>` y metadatos (`title`/`description`) definidos por página mediante `useHead`.

## Stack

- [Nuxt 4](https://nuxt.com/) + Vue 3 + TypeScript
- Generación estática (`nitro.preset: netlify-static`)
- Despliegue en [Netlify](https://www.netlify.com/)

## Estructura del proyecto

```
app/
├── app.vue
├── assets/css/main.css      # estilos globales
├── components/               # TheHeader, TheFooter
├── data/                     # projects.ts, posts.ts
├── layouts/default.vue       # layout compartido
└── pages/
    ├── index.vue              # Inicio
    ├── sobre-mi.vue           # Sobre Mí
    ├── proyectos.vue          # Proyectos
    ├── contacto.vue           # Contacto
    └── blog/
        ├── index.vue          # Listado del blog
        └── [id].vue           # Detalle de un post (ruta dinámica)
```

## Desarrollo local

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo en `http://localhost:3000`:

```bash
npm run dev
```

## Build y generación estática

Generar el sitio estático (carpeta `dist/`):

```bash
npm run generate
```

Previsualizar el build localmente:

```bash
npm run preview
```

## Despliegue

El sitio se despliega como estático en Netlify a partir del comando `npm run generate`, publicando el directorio `dist/`. La configuración de salida (`nitro.preset: 'netlify-static'`) está definida en `nuxt.config.ts`.
