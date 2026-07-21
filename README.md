# Apartamento Lombardía

Experiencia de una sola página con datos **100% locales** (sin Supabase ni backend).

Animaciones: GSAP + Lenis + AutoAnimate.

## Setup

```bash
npm install
npm run dev
```

## Contenido local

1. Coloca los medios en `public/media/`:
   - `tour.mp4` — video vertical del recorrido
   - `poster.jpg` — portada del hero
   - `gallery/01.jpg`, `02.jpg`, … — fotos

2. Edita textos, precio, contacto y marcadores en:

```
src/data/property.js
```

## Secciones

1. Hero  
2. Recorrido (video enmarcado + scroll)  
3. Galería  
4. Detalles / Contacto  

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Desarrollo |
| `npm run build` | Build producción |
| `npm run preview` | Vista previa del build |
