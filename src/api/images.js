import api from "./axios";
import { getCombinedDemoImages, getDemoImages } from "../config/imageUrls";

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || "7nzwNHNwXfTh1L5Y9zJYqEXFRCb1QFkVYaJpU_zPy_8"; // Demo key
const UNSPLASH_BASE_URL = "https://api.unsplash.com";

/**
 * Obtiene imágenes de productos desde Unsplash API con fallback automático
 * @param {string} query - Término de búsqueda (nombre del producto)
 * @param {number} count - Número de imágenes a obtener (1-30)
 * @returns {Promise<Array>} Array de URLs de imágenes
 */
export async function fetchProductImages(query, count = 3) {
  try {
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&orientation=squarish&content_filter=high&w=600&h=600`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      console.warn(`Unsplash API error ${response.status}, usando imágenes de demostración`);
      return generateDemoImages(count);
    }

    const data = await response.json();
    
    // Si no hay resultados, usar demos
    if (!data.results || data.results.length === 0) {
      console.warn(`No results for "${query}", using demo images`);
      return generateDemoImages(count);
    }

    // Mapear resultados, asegurando URLs válidas
    const images = data.results
      .filter(photo => photo.urls?.regular) // Solo fotos con URL
      .map((photo) => ({
        url: photo.urls.regular + "?w=600&h=600&fit=crop&q=80",
        thumb: photo.urls.thumb + "?w=300&h=300&fit=crop&q=80",
        alt: photo.alt_description || query,
        photographer: photo.user?.name || "Unknown",
        photographerUrl: photo.user?.links?.html || "#",
      }))
      .slice(0, count);

    return images.length > 0 ? images : generateDemoImages(count);
  } catch (error) {
    console.warn("Error fetching from Unsplash API:", error.message);
    return generateDemoImages(count);
  }
}

/**
 * Obtiene una sola imagen de producto
 * @param {string} query - Término de búsqueda
 * @returns {Promise<string>} URL de la imagen
 */
export async function fetchSingleProductImage(query) {
  const images = await fetchProductImages(query, 1);
  return images[0]?.url || DEMO_BEAUTY_IMAGES[0];
}

/**
 * Obtiene múltiples imágenes para un producto con búsquedas alternativas
 * @param {string} productName - Nombre del producto
 * @param {string} category - Categoría del producto
 * @param {number} maxImages - Número máximo de imágenes
 * @returns {Promise<Array>} Array de URLs de imágenes
 */
export async function fetchEnhancedProductImages(
  productName,
  category = "",
  maxImages = 5
) {
  const searchQueries = [
    productName,
    `${category} beauty`,
    `${productName.split(" ")[0]} product`,
    "beauty skincare",
  ].filter(Boolean);

  const allImages = [];
  const seenUrls = new Set();

  for (const query of searchQueries) {
    if (allImages.length >= maxImages) break;

    try {
      const images = await fetchProductImages(query, maxImages - allImages.length);
      const newImages = images.filter((img) => {
        if (seenUrls.has(img.url)) return false;
        seenUrls.add(img.url);
        return true;
      });
      allImages.push(...newImages);
    } catch (error) {
      console.warn(`Error fetching images for query "${query}":`, error.message);
    }
  }

  // Si no hay resultados, usar imágenes de demostración
  if (allImages.length === 0) {
    return generateDemoImages(maxImages);
  }

  return allImages.slice(0, maxImages);
}

/**
 * Genera imágenes de demostración confiables
 * @param {number} count - Número de imágenes
 * @returns {Array} Array de imágenes con metadata
 */
function generateDemoImages(count = 3) {
  const demoUrls = getCombinedDemoImages(count);
  return demoUrls.map((url, i) => ({
    url: url,
    thumb: url + "&w=300&h=300",
    alt: `Beauty product image ${i + 1}`,
    photographer: "Unsplash",
    photographerUrl: "https://unsplash.com",
  }));
}

/**
 * Genera URLs de respaldo usando imágenes confiables
 * @param {string} id - ID único para generar URLs consistentes
 * @param {number} count - Número de imágenes
 * @returns {Array} Array de URLs
 */
export function generateFallbackImages(id, count = 3) {
  // Usar imágenes de demostración confiables en lugar de Lorem Picsum
  return generateDemoImages(count);
}
