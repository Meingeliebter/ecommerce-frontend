# Integración de API de Imágenes de Productos

## Descripción
Este proyecto utiliza la **Unsplash API** para obtener imágenes de alta calidad para los productos de belleza de forma dinámica.

## Características

- ✅ **Imágenes dinámicas**: Las imágenes se obtienen en tiempo real basadas en el nombre del producto
- ✅ **Caché local**: Las imágenes obtenidas se almacenan en caché para evitar solicitudes duplicadas
- ✅ **Imágenes de respaldo**: Si la API falla, se usan imágenes de Lorem Picsum
- ✅ **Búsquedas inteligentes**: Utiliza múltiples consultas de búsqueda para obtener resultados relevantes
- ✅ **Carga paralela**: Las imágenes se cargan en paralelo para optimizar el rendimiento

## Configuración

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:8080/api
VITE_UNSPLASH_ACCESS_KEY=7nzwNHNwXfTh1L5Y9zJYqEXFRCb1QFkVYaJpU_zPy_8
PORT=5173
```

**Nota**: La API key actual es una demo. Para usar en producción:

1. Regístrate en [Unsplash Developers](https://unsplash.com/developers)
2. Crea una aplicación
3. Copia tu `Access Key`
4. Reemplaza el valor en tu archivo `.env`

## Funciones Disponibles

### `fetchProductImages(query, count)`
Obtiene imágenes de una búsqueda específica.

```javascript
import { fetchProductImages } from '@/api/images';

const images = await fetchProductImages('vitamin c serum', 5);
// Retorna array de objetos con: url, thumb, alt, photographer, photographerUrl
```

### `fetchSingleProductImage(query)`
Obtiene una única imagen.

```javascript
const image = await fetchSingleProductImage('beauty cream');
// Retorna string con la URL de la imagen
```

### `fetchEnhancedProductImages(productName, category, maxImages)`
Búsqueda inteligente con múltiples consultas.

```javascript
const images = await fetchEnhancedProductImages('Rose Lipstick', 'makeup', 5);
```

### `generateFallbackImages(id, count)`
Genera URLs de respaldo usando Lorem Picsum.

```javascript
const fallback = generateFallbackImages('product-1', 3);
```

## Integración en Productos

El servicio de productos (`src/api/products.js`) automáticamente:

1. **Enriquece** los productos con imágenes de la API
2. **Cachea** los resultados para optimizar
3. **Utiliza respaldos** si la API no está disponible
4. **Carga en paralelo** máximo 3 productos a la vez

## Estructura de Datos

```javascript
{
  url: "https://images.unsplash.com/...",
  thumb: "https://images.unsplash.com/...",
  alt: "Descripción de la imagen",
  photographer: "Nombre del fotógrafo",
  photographerUrl: "https://unsplash.com/@photographer"
}
```

## Limitaciones de la API Gratuita

- **50 solicitudes/hora** (sin autenticación)
- **5000 solicitudes/mes** (con aplicación registrada)

## Alternativas

Si deseas usar otras APIs de imágenes:

### Pexels API
```javascript
// Reemplazar endpoint en images.js
const PEXELS_BASE_URL = "https://api.pexels.com/v1";
const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
```

### Pixabay API
```javascript
// Similar a Pexels
const PIXABAY_BASE_URL = "https://pixabay.com/api";
const PIXABAY_API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;
```

## Rendimiento

- Carga de imágenes: **~500ms por producto**
- Cache: **Eliminadas solicitudes duplicadas**
- Paralelo: **Máximo 3 productos simultáneamente**

## Solución de Problemas

### No se cargan las imágenes

1. Verifica que tengas Internet
2. Comprueba que la API key sea válida
3. Revisa la consola para errores
4. Las imágenes de respaldo deberían cargarse automáticamente

### Error 403 (Forbidden)

- La API key es inválida o ha expirado
- Reemplázala con una nueva desde Unsplash

### Rate limit excedido

- Espera una hora antes de hacer más solicitudes
- O usa una API key de producción (mayor límite)

## Créditos

- **Imágenes**: [Unsplash](https://unsplash.com)
- **Respaldos**: [Lorem Picsum](https://picsum.photos)
