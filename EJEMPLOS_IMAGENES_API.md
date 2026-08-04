/**
 * EJEMPLOS DE USO - Integración de API de Imágenes de Productos
 * 
 * Estos ejemplos muestran cómo usar la nueva integración de imágenes dinámicas
 * en diferentes partes de tu aplicación.
 */

// ============================================================
// 1. USAR EN COMPONENTES - Hook useProductImages
// ============================================================

import { useProductImages } from '../hooks/useProductImages';

function ProductCardExample() {
  const { images, loading, error } = useProductImages(
    'Vitamin C Serum',
    'skincare',
    [], // imágenes por defecto (opcional)
    5   // máximo número de imágenes
  );

  if (loading) return <div>Cargando imágenes...</div>;
  if (error) console.warn('Error:', error);

  return (
    <div>
      {images && images.map((img, idx) => (
        <img key={idx} src={img} alt="Producto" />
      ))}
    </div>
  );
}

// ============================================================
// 2. USAR CON METADATA - Hook useProductImagesWithMetadata
// ============================================================

import { useProductImagesWithMetadata } from '../hooks/useProductImages';
import PhotographerCredit from '../components/PhotographerCredit';

function ProductDetailExample() {
  const { imageData, loading } = useProductImagesWithMetadata(
    'Rose Lipstick',
    'makeup',
    [],
    5
  );

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="space-y-4">
      {imageData?.metadata.map((photo, idx) => (
        <div key={idx} className="relative">
          <img src={imageData.images[idx]} alt="Producto" />
          <PhotographerCredit metadata={photo} showInCorner />
        </div>
      ))}
    </div>
  );
}

// ============================================================
// 3. USAR API DIRECTAMENTE - fetchProductImages
// ============================================================

import { fetchProductImages } from '../api/images';

async function getProductImagesDirectly() {
  try {
    const results = await fetchProductImages('Facial Cream', 3);
    // results = [
    //   {
    //     url: "https://images.unsplash.com/...",
    //     thumb: "https://images.unsplash.com/...",
    //     alt: "Descripción",
    //     photographer: "John Doe",
    //     photographerUrl: "https://unsplash.com/@johndoe"
    //   },
    //   ...
    // ]
    
    results.forEach(img => {
      console.log(`Foto por ${img.photographer}: ${img.url}`);
    });
  } catch (error) {
    console.error('Error:', error);
  }
}

// ============================================================
// 4. USAR IMÁGENES DE RESPALDO
// ============================================================

import { generateFallbackImages } from '../api/images';

function getFallbackImages() {
  const fallback = generateFallbackImages('product-123', 5);
  // Útil cuando la API no está disponible
  fallback.forEach(img => {
    console.log(img.url); // https://picsum.photos/600/600?random=product-123-0
  });
}

// ============================================================
// 5. INTEGRACIÓN EN fetchProducts (YA IMPLEMENTADA)
// ============================================================

// El servicio ya enriquece automáticamente los productos:

import { fetchProducts } from '../api/products';

async function getProductsWithImages() {
  const products = await fetchProducts({ category: 'skincare' });
  // Cada producto ahora tiene imágenes de la API:
  // products[0].images = [
  //   "https://images.unsplash.com/...",
  //   "https://images.unsplash.com/...",
  //   ...
  // ]
}

// ============================================================
// 6. INTEGRACIÓN EN ProductCard (USO ACTUAL)
// ============================================================

// ProductCard.jsx ya usa:
// <img
//   src={product.imageUrl || product.images?.[0]}
//   alt={product.name}
// />
// Las imágenes ya se cargan automáticamente desde la API

// ============================================================
// 7. MANEJO DE CACHÉ
// ============================================================

// El caché se maneja automáticamente en images.js
// Pero si necesitas limpiar el caché manualmente:

export function clearImageCache() {
  // Descomentar si necesitas acceso a imageCache
  // imageCache.clear();
}

// ============================================================
// 8. CONFIGURAR API KEY PERSONALIZADA
// ============================================================

// En tu archivo .env:
// VITE_UNSPLASH_ACCESS_KEY=tu_api_key_aqui

// O cambiar en src/api/images.js:
// const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || "tu_api_key_por_defecto";

// ============================================================
// CASOS DE USO COMUNES
// ============================================================

/**
 * CASO 1: Página de catálogo de productos
 * - Usar fetchProducts() que ya enriquece imágenes
 * - Las imágenes se cargan automáticamente
 */

/**
 * CASO 2: Página de detalle de producto
 * - Usar useProductImagesWithMetadata para mostrar galería
 * - Mostrar crédito del fotógrafo
 */

/**
 * CASO 3: Búsqueda de productos
 * - Usar fetchProducts() con filtro de búsqueda
 * - Las imágenes se actualizan automáticamente
 */

/**
 * CASO 4: Agregar nuevo producto
 * - Llamar a fetchProductImages() con el nombre del producto
 * - Las imágenes se obtienen automáticamente
 */

// ============================================================
// VARIABLES DE ENTORNO (.env)
// ============================================================

/*
VITE_API_URL=http://localhost:8080/api
VITE_UNSPLASH_ACCESS_KEY=7nzwNHNwXfTh1L5Y9zJYqEXFRCb1QFkVYaJpU_zPy_8
PORT=5173
*/

// ============================================================
// LÍMITES Y CONSIDERACIONES
// ============================================================

/*
- Unsplash API: 50 requests/hora (sin auth), 5000/mes (con app)
- Caché local: Evita solicitudes duplicadas
- Carga paralela: Máximo 3 productos simultáneamente
- Imágenes de respaldo: Lorem Picsum automáticamente
- Formato de imagen: 600x600px (optimizado)
*/
