import { useState, useEffect } from 'react';
import { fetchEnhancedProductImages, generateFallbackImages } from '../api/images';

/**
 * Hook para cargar imágenes de productos desde la API
 * @param {string} productName - Nombre del producto
 * @param {string} category - Categoría del producto
 * @param {Array} defaultImages - Imágenes por defecto
 * @param {number} maxImages - Máximo de imágenes a obtener
 * @returns {Object} { images, loading, error }
 */
export function useProductImages(productName, category = '', defaultImages = [], maxImages = 5) {
  const [images, setImages] = useState(defaultImages.length > 0 ? defaultImages : null);
  const [loading, setLoading] = useState(!defaultImages || defaultImages.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si ya tenemos imágenes válidas, no hacer nada
    if (images && images.length > 0) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function loadImages() {
      try {
        setLoading(true);
        setError(null);

        // Intentar obtener imágenes de la API
        const apiImages = await fetchEnhancedProductImages(
          productName,
          category,
          maxImages
        );

        if (isMounted) {
          if (apiImages.length > 0) {
            setImages(apiImages.map(img => img.url));
          } else {
            // Usar imágenes de respaldo
            const fallback = generateFallbackImages(productName, maxImages);
            setImages(fallback.map(img => img.url));
          }
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading product images:', err);
        if (isMounted) {
          // Usar imágenes de respaldo en caso de error
          const fallback = generateFallbackImages(productName, maxImages);
          setImages(fallback.map(img => img.url));
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadImages();

    return () => {
      isMounted = false;
    };
  }, [productName, category, images, maxImages]);

  return { images, loading, error };
}

/**
 * Hook para obtener información detallada de imágenes incluyendo fotógrafos
 */
export function useProductImagesWithMetadata(productName, category = '', defaultImages = [], maxImages = 5) {
  const [imageData, setImageData] = useState(defaultImages.length > 0 ? { images: defaultImages, metadata: [] } : null);
  const [loading, setLoading] = useState(!defaultImages || defaultImages.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (imageData?.images && imageData.images.length > 0) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function loadImages() {
      try {
        setLoading(true);
        setError(null);

        const apiImages = await fetchEnhancedProductImages(
          productName,
          category,
          maxImages
        );

        if (isMounted) {
          if (apiImages.length > 0) {
            setImageData({
              images: apiImages.map(img => img.url),
              metadata: apiImages,
            });
          } else {
            const fallback = generateFallbackImages(productName, maxImages);
            setImageData({
              images: fallback.map(img => img.url),
              metadata: fallback,
            });
          }
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading product images:', err);
        if (isMounted) {
          const fallback = generateFallbackImages(productName, maxImages);
          setImageData({
            images: fallback.map(img => img.url),
            metadata: fallback,
          });
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadImages();

    return () => {
      isMounted = false;
    };
  }, [productName, category, imageData, maxImages]);

  return { imageData, loading, error };
}
