# Beauty — Frontend E-commerce

Tienda online de cosméticos y cuidado personal construida con React + Vite + Tailwind CSS.

## Funcionalidades

- Home con hero, categorías, productos destacados, promociones y blog preview
- Catálogo con filtros por categoría, marca, precio, tono y tipo de piel
- Detalle de producto con variantes, tabs y SEO
- Carrito, checkout, wishlist y perfil de usuario
- Búsqueda y soporte para idioma español/inglés

## Stack

- React 19 + Vite 8
- React Router 7
- Tailwind CSS 4
- Axios
- Lucide React
- React Helmet Async

## Desarrollo

```bash
cd ecommerce-frontend
npm install
npm run dev
```

Abre http://localhost:5173.

## Configuración de la API

El frontend usa la variable de entorno `VITE_API_URL` para apuntar al backend. Si no se establece, usa `http://localhost:8080/api`.

```bash
VITE_API_URL=http://localhost:8080/api npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Rutas principales

| Ruta | Página |
|---|---|
| `/` | Home |
| `/productos` | Catálogo |
| `/productos/:category` | Catálogo filtrado |
| `/productos/:category/:slug` | Detalle producto |
| `/carrito` | Carrito |
| `/checkout` | Checkout |
| `/wishlist` | Favoritos |
| `/buscar?q=` | Búsqueda |
| `/cuenta` | Perfil |
| `/blog` | Blog |
| `/blog/:slug` | Artículo |
