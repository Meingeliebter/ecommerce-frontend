import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { getCombinedDemoImages } from '../config/imageUrls';

/**
 * Componente de imagen con fallback automático
 * Si la imagen no carga, intenta con la siguiente en la lista o usa una imagen de demostración
 */
export default function ResponsiveImage({
  src,
  alt = "Imagen del producto",
  className = "h-full w-full object-cover",
  fallbackImages = [],
  showError = false,
  onLoad,
  onError,
  ...props
}) {
  const [imageSrc, setImageSrc] = useState(src);
  const [imageError, setImageError] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const allFallbacks = [...(Array.isArray(fallbackImages) ? fallbackImages : []), ...getCombinedDemoImages(10)];

  const handleError = () => {
    console.warn(`Failed to load image: ${imageSrc}`);
    
    if (fallbackIndex < allFallbacks.length) {
      // Intentar con el siguiente fallback
      const nextFallback = allFallbacks[fallbackIndex];
      setImageSrc(nextFallback);
      setFallbackIndex(fallbackIndex + 1);
      console.log(`Trying fallback: ${nextFallback}`);
    } else {
      // No hay más fallbacks
      setImageError(true);
      console.error(`All image fallbacks exhausted for: ${alt}`);
      onError?.();
    }
  };

  const handleLoadSuccess = () => {
    console.log(`Successfully loaded image: ${imageSrc}`);
    setImageError(false);
    onLoad?.();
  };

  if (imageError && showError) {
    return (
      <div className={`flex items-center justify-center bg-neutral-200 dark:bg-neutral-800 ${className}`}>
        <div className="text-center p-4">
          <AlertCircle className="mx-auto mb-2 text-neutral-400" size={32} />
          <p className="text-xs text-neutral-500">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={handleError}
      onLoad={handleLoadSuccess}
      loading="lazy"
      {...props}
    />
  );
}
