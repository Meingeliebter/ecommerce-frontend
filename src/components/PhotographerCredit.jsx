import { ExternalLink } from 'lucide-react';

/**
 * Componente que muestra crédito al fotógrafo de Unsplash
 * Se muestra al pasar el mouse sobre la imagen
 */
export default function PhotographerCredit({ metadata, showInCorner = false }) {
  if (!metadata || !metadata.photographer) return null;

  if (showInCorner) {
    return (
      <a
        href={metadata.photographerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 right-0 bg-black/60 hover:bg-black/80 text-white text-xs px-2 py-1 rounded-tl-lg transition-colors flex items-center gap-1"
        title={`Foto por ${metadata.photographer}`}
      >
        <span className="hidden sm:inline">{metadata.photographer}</span>
        <ExternalLink size={12} />
      </a>
    );
  }

  return (
    <div className="text-xs text-neutral-500 mt-2">
      Foto por{' '}
      <a
        href={metadata.photographerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
      >
        {metadata.photographer}
      </a>
    </div>
  );
}
