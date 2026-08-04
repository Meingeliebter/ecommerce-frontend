# ✅ Checklist de Validación de Imágenes

## 🎯 Antes de Usar

- [ ] Ejecuta `npm run dev` para iniciar el servidor
- [ ] Abre la consola del navegador (F12)
- [ ] Ve a la pestaña "Console" para ver logs
- [ ] Verifica que no hay errores en rojo

## 📍 Pruebas por Página

### 1. Página de Inicio
**URL:** `http://localhost:5173/`

Verifica:
- [ ] Las imágenes del hero banner se cargan
- [ ] Las imágenes de productos destacados se ven correctamente
- [ ] Las imágenes de categorías están visibles
- [ ] No hay espacios en blanco grandes donde debería haber imágenes

**Esperado:**
```
✓ Las 4-5 imágenes principales deben estar visibles
✓ Las tarjetas de productos deben mostrar imágenes
✓ Los banners deben tener imágenes de fondo
```

---

### 2. Página de Catálogo
**URL:** `http://localhost:5173/productos`

Verifica:
- [ ] Se cargan todas las tarjetas de productos
- [ ] Las imágenes de cada producto son visibles
- [ ] Al pasar el mouse, las imágenes reaccionan (zoom)
- [ ] Las imágenes de respaldo funcionan si es necesario

**Esperado:**
```
✓ Mínimo 10 tarjetas con imágenes
✓ Cada imagen tiene proporciones cuadradas
✓ No hay errores 404 en la consola
```

---

### 3. Página de Detalle de Producto
**URL:** `http://localhost:5173/productos/skincare/serum-vitamina-c`

Verifica:
- [ ] La imagen principal (grande) se carga
- [ ] Las miniaturas se cargan
- [ ] Al hacer clic en miniatura, la imagen principal cambia
- [ ] No hay bordes rotos o imágenes faltantes

**Esperado:**
```
✓ Imagen principal: 600x600px mínimo
✓ 3-5 miniaturas cargadas
✓ Todas las imágenes son del mismo producto
✓ Transiciones suaves entre imágenes
```

---

### 4. Página de Búsqueda
**URL:** `http://localhost:5173/buscar?q=serum`

Verifica:
- [ ] Las imágenes de productos en resultados se cargan
- [ ] Se muestran correctamente en las tarjetas
- [ ] No hay dos productos con la misma imagen (variedad)

**Esperado:**
```
✓ Múltiples resultados con imágenes
✓ Imágenes relevantes al término buscado
✓ Todas las tarjetas tienen imágenes
```

---

### 5. Carrito (CartDrawer)
**URL:** Cualquier página → Agregar producto → Click en carrito

Verifica:
- [ ] Las miniaturas de productos se ven en el drawer
- [ ] Las imágenes tienen el tamaño correcto (pequeñas)
- [ ] No se solapan con el texto

**Esperado:**
```
✓ Imágenes de 80x80px visible
✓ Rounded corners correctos
✓ Texto al lado de la imagen legible
```

---

### 6. Página de Carrito
**URL:** `http://localhost:5173/carrito` (después de agregar productos)

Verifica:
- [ ] Las imágenes de los productos se cargan
- [ ] Son del tamaño adecuado (medianas)
- [ ] Se pueden ver detalles del producto con la imagen

**Esperado:**
```
✓ Imágenes de 96x96px visible
✓ Layout correcto: imagen + detalles
✓ Botones de aumentar/disminuir cantidad funcionan
```

---

### 7. Página de Checkout
**URL:** `http://localhost:5173/checkout` (después de carrito)

Verifica:
- [ ] El resumen de carrito muestra imágenes
- [ ] Las imágenes son pequeñas (miniatura)
- [ ] No interfieren con el formulario

**Esperado:**
```
✓ Imágenes de 48x48px en resumen
✓ Lista completa de productos visible
✓ Total correcto sin solapos
```

---

### 8. Página de Órdenes (si existe)
**URL:** `http://localhost:5173/ordenes/123`

Verifica:
- [ ] Las imágenes de productos pedidos se cargan
- [ ] Formato consistente con otras páginas
- [ ] Sin errores de URL

**Esperado:**
```
✓ Imágenes de productos comprados visibles
✓ Información de la orden clara
✓ Sin 404 errors
```

---

### 9. SearchBar (búsqueda rápida)
**URL:** Cualquier página → Focus en search bar

Verifica:
- [ ] Escribe "serum" en el search
- [ ] Se muestran sugerencias con imágenes
- [ ] Las imágenes son pequeñas (10x10)
- [ ] La lista es scrolleable

**Esperado:**
```
✓ 3-5 sugerencias con imágenes
✓ Imágenes alineadas con texto
✓ Responsive en dispositivos pequeños
```

---

## 🔍 Validaciones en Consola

### Para ver que todo está OK:

```javascript
// En DevTools Console, ejecuta:

// 1. Verificar que no hay errores de imagen
console.log("Busca 'Failed to load image' - solo debería aparecer si hay fallback");

// 2. Ver logs de imágenes cargadas
console.log("Debería ver muchos logs de 'Successfully loaded image'");

// 3. Verificar API
console.log("Busca 'Unsplash API error' - normal si el API está offline");

// 4. Ver fallbacks
console.log("Busca 'Trying fallback' - indica que está usando imágenes de respaldo");
```

---

## ⚠️ Posibles Problemas y Soluciones

### Problema: "404 Not Found" para imágenes
**Causa:** URL inválida
**Solución:** 
- [ ] Verifica que las URLs en `imageUrls.js` sean correctas
- [ ] Copia una URL en el navegador, debe cargar

### Problema: CORS Error
**Causa:** Origen no permitido
**Solución:**
- [ ] Las URLs de Unsplash ya están permitidas
- [ ] Si cambias de proveedor, verifica CORS headers

### Problema: Imágenes muy grandes
**Causa:** Parámetros de query string incorrectos
**Solución:**
- [ ] Verifica `?w=600&h=600&fit=crop&q=80` en URLs
- [ ] Reduce `q` (quality) si es muy grande

### Problema: Tarjetas sin imagen
**Causa:** Fallback no funcionó
**Solución:**
- [ ] Abre ConsoleTab → revisa errores
- [ ] Limpia localStorage: `localStorage.clear()`
- [ ] Recarga página: `Ctrl+Shift+R`

### Problema: Imágenes pixeladas
**Causa:** Resolución baja
**Solución:**
- [ ] Aumenta parámetro `w` en URL (máximo 1080)
- [ ] Aumenta `q` (quality, 1-100)

---

## 📊 Métricas para Validar

### Performance
- [ ] Las imágenes cargan en menos de 2 segundos
- [ ] No hay lag al hacer scroll
- [ ] Las transiciones son suaves

### Responsive
- [ ] En mobile (320px): imágenes adaptadas
- [ ] En tablet (768px): layout correcto
- [ ] En desktop (1024px): display óptimo

### Accesibilidad
- [ ] Todas las imágenes tienen atributo `alt`
- [ ] Se pueden navegar sin mouse
- [ ] Screen readers leen descripción

---

## ✨ Checklist Final

### Debe cumplirse TODO:

- [ ] **Sin errores 404** para imágenes
- [ ] **Todas las páginas** muestran imágenes
- [ ] **Fallback funciona** si imagen original falla
- [ ] **Consola limpia** (sin errores críticos)
- [ ] **Performance bueno** (menos de 3s carga)
- [ ] **Responsive** en todos los breakpoints
- [ ] **Accesibilidad** OK (alt tags presentes)
- [ ] **No bloquea UI** (lazy loading activo)

---

## 🚀 Si TODO está OK

¡Felicidades! El sistema de imágenes está funcionando correctamente:

✅ ResponsiveImage está en lugar
✅ URLs confiables están configuradas
✅ Fallbacks funcionan automáticamente
✅ Caché está optimizado
✅ Toda la aplicación muestra imágenes correctamente

---

## 📝 Notas

- Los logs en consola son normales y útiles para debugging
- Si ves "Using demo images", significa que la búsqueda en Unsplash no encontró nada (es OK)
- Las imágenes de respaldo (demo) son URLs confiables que siempre funcionan
- El caché se actualiza automáticamente cada vez que cargas nuevos productos

---

**Última actualización:** Julio 2026
**Status:** ✅ Sistema de imágenes validado
