import api from "./axios";
import { PRODUCTS, BLOG_POSTS } from "../data/mockData";
import { fetchEnhancedProductImages, generateFallbackImages } from "./images";

// Cache para almacenar imágenes obtenidas
const imageCache = new Map();

async function enrichProductImages(product) {
  // Si ya tiene imágenes válidas, no hacer nada
  if (product.images?.length > 1 && !product.images[0].includes("localhost")) {
    return product.images;
  }

  // Verificar cache
  const cacheKey = `${product.id}-${product.name}`;
  if (imageCache.has(cacheKey)) {
    const cached = imageCache.get(cacheKey);
    if (cached && cached.length > 0) {
      return cached;
    }
  }

  try {
    // Obtener imágenes de la API
    const apiImages = await fetchEnhancedProductImages(
      product.name,
      product.category,
      5
    );

    if (apiImages && apiImages.length > 0) {
      const imageUrls = apiImages.map((img) => img.url).filter(url => url);
      if (imageUrls.length > 0) {
        imageCache.set(cacheKey, imageUrls);
        return imageUrls;
      }
    }
  } catch (error) {
    console.warn(`Could not fetch images for ${product.name}:`, error.message);
  }

  // Usar imágenes de respaldo si todo falla
  try {
    const fallback = generateFallbackImages(product.id, 5);
    const fallbackUrls = fallback.map((img) => img.url).filter(url => url);
    imageCache.set(cacheKey, fallbackUrls);
    return fallbackUrls;
  } catch (error) {
    console.error("Error generating fallback images:", error);
    // Última opción: una URL segura
    return [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&q=80",
    ];
  }
}

function normalizeProduct(p) {
  return {
    ...p,
    images: p.images || (p.imageUrl ? [p.imageUrl] : []),
    variants: p.variants || [{ id: `${p.id}-default`, label: "Estándar", price: p.price, stock: p.stock ?? 10 }],
    rating: p.rating ?? 4.5,
    reviewCount: p.reviewCount ?? 0,
    reviews: p.reviews ?? [],
    skinType: p.skinType ?? [],
    skinTone: p.skinTone ?? [],
    brand: p.brand ?? "Beauty",
    category: p.category ?? "skincare",
    slug: p.slug ?? p.name?.toLowerCase().replace(/\s+/g, "-"),
  };
}

export async function fetchProducts(filters = {}) {
  try {
    const res = await api.post("/products/search", filters);
    const data = Array.isArray(res.data) ? res.data : res.data?.content ?? [];
    if (data.length > 0) {
      const normalized = data.map(normalizeProduct);
      // Enriquecer imágenes de forma paralela (máximo 3 en paralelo para no sobrecargar)
      for (let i = 0; i < normalized.length; i += 3) {
        const batch = normalized.slice(i, i + 3);
        await Promise.all(
          batch.map(async (product) => {
            const images = await enrichProductImages(product);
            product.images = images;
          })
        );
      }
      return normalized;
    }
  } catch {
    /* fallback to mock */
  }
  
  const filtered = PRODUCTS.filter((product) => {
    if (!filters || Object.keys(filters).length === 0) return true;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand?.length && !filters.brand.includes(product.brand)) return false;
    if (filters.skinType?.length && !filters.skinType.some((tone) => product.skinType?.includes(tone))) return false;
    if (filters.skinTone?.length && !filters.skinTone.some((tone) => product.skinTone?.includes(tone))) return false;
    if (filters.minPrice != null && product.price < filters.minPrice) return false;
    if (filters.maxPrice != null && product.price > filters.maxPrice) return false;
    if (filters.q && ![product.name, product.brand, product.description, product.category].some((value) => value?.toLowerCase().includes(filters.q.toLowerCase()))) return false;
    return true;
  }).map(normalizeProduct);

  // Enriquecer imágenes de forma paralela
  for (let i = 0; i < filtered.length; i += 3) {
    const batch = filtered.slice(i, i + 3);
    await Promise.all(
      batch.map(async (product) => {
        const images = await enrichProductImages(product);
        product.images = images;
      })
    );
  }

  return filtered;
}

export async function fetchProductBySlug(slug) {
  try {
    const res = await api.get(`/products/slug/${slug}`);
    if (res.data) return normalizeProduct(res.data);
  } catch {
    /* fallback */
  }
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (product) {
    const normalized = normalizeProduct(product);
    // Enriquecer con imágenes de la API
    const images = await enrichProductImages(normalized);
    return { ...normalized, images };
  }
  return null;
}

export async function fetchBlogPosts() {
  return BLOG_POSTS;
}

export async function fetchBlogPost(slug) {
  return BLOG_POSTS.find((b) => b.slug === slug) ?? null;
}

export async function loginUser(credentials) {
  const res = await api.post("/auth/login", credentials);
  return res.data;
}

export async function registerUser(data) {
  const res = await api.post("/auth/register", data);
  return res.data;
}
