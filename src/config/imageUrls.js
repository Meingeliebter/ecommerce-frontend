/**
 * URLs confiables de imágenes de demostración
 * Estas imágenes están verificadas y funcionan de Unsplash
 */

export const RELIABLE_DEMO_IMAGES = {
  beauty_general: [
    "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1586495777744-4413c210a989?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=600&fit=crop&q=80",
  ],
  skincare: [
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1556229010-6c3f2c9ca121?w=600&h=600&fit=crop&q=80",
  ],
  makeup: [
    "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1586495777744-4413c210a989?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&q=80",
  ],
  haircare: [
    "https://images.unsplash.com/photo-1562322503-54e1e1c0e1a7?w=600&h=600&fit=crop&q=80",
    "https://images.unsplash.com/photo-1546527868-ccada7ee7dba?w=600&h=600&fit=crop&q=80",
  ],
};

/**
 * Obtiene una imagen de demostración aleatoria para una categoría
 * @param {string} category - Categoría del producto
 * @returns {string} URL de imagen
 */
export function getRandomDemoImage(category = 'beauty_general') {
  const images = RELIABLE_DEMO_IMAGES[category] || RELIABLE_DEMO_IMAGES.beauty_general;
  return images[Math.floor(Math.random() * images.length)];
}

/**
 * Obtiene todas las imágenes de demostración para una categoría
 * @param {string} category - Categoría del producto
 * @returns {string[]} Array de URLs
 */
export function getDemoImages(category = 'beauty_general') {
  return RELIABLE_DEMO_IMAGES[category] || RELIABLE_DEMO_IMAGES.beauty_general;
}

/**
 * Obtiene imágenes de demostración combinadas (para llenar gaps si faltan imágenes)
 * @param {number} count - Número de imágenes deseadas
 * @returns {string[]} Array de URLs
 */
export function getCombinedDemoImages(count = 5) {
  const allImages = Object.values(RELIABLE_DEMO_IMAGES).flat();
  const result = [];
  
  for (let i = 0; i < count; i++) {
    result.push(allImages[i % allImages.length]);
  }
  
  return result;
}
