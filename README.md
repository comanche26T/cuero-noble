# Cuero Noble

Catálogo ecommerce estático para botines y botas CAT para hombre. Está preparado para GitHub Pages y no usa backend: las consultas de disponibilidad, talla y pedido se coordinan por WhatsApp.

## Archivos principales

- `index.html`: estructura de la tienda.
- `styles.css`: diseño responsive y animaciones.
- `products.js`: datos editables de productos, precios, tallas e imágenes.
- `app.js`: filtros, tarjetas, enlaces de WhatsApp y chatbot FAQ.
- `assets/placeholder-boot.png`: respaldo general si una imagen externa no carga.
- `assets/fallback-*.png`: respaldos visuales por modelo para que ninguna tarjeta quede vacía.

## Funcionalidades

- Catálogo responsive con filtros por búsqueda, modelo, precio y talla.
- Galería de fotos por producto con miniaturas y vista ampliada.
- Botones de WhatsApp con mensaje personalizado por modelo.
- Sección para consultar modelos CAT que aún no están publicados.
- Chatbot FAQ sin backend.

## Ver en localhost

Para abrir el proyecto en local:

### Opción 1: con Python

1. Abrir la carpeta del proyecto en VS Code.
2. Abrir la terminal.
3. Ejecutar:
   ```bash
   python -m http.server 5500
   ```
4. Abrir en el navegador:
   ```text
   http://localhost:5500
   ```

### Opción 2: con Live Server

1. Instalar la extensión Live Server en VS Code.
2. Abrir `index.html`.
3. Clic derecho y seleccionar “Open with Live Server”.
4. Abrir el enlace local que genere VS Code.

## Publicar en GitHub Pages

1. Crear un repositorio en GitHub.
2. Subir estos archivos a la rama principal (`main`).
3. Entrar a `Settings` > `Pages`.
4. En `Build and deployment`, seleccionar `Deploy from a branch`.
5. Elegir la rama `main` y la carpeta `/root`.
6. Guardar y esperar a que GitHub genere la URL pública.

## Editar productos

Los productos están en `products.js`. Para cada producto puedes ajustar:

- `name`
- `listPrice`
- `sizes`
- `material`
- `color`
- `images`

Si un producto no tiene precio confirmado, mantener:

```js
listPrice: null
```

La web mostrará “Consultar disponibilidad” y no romperá el diseño.

## Fuentes referenciales

Las imágenes y datos base se tomaron de las páginas proporcionadas de Falabella y Oechsle. Si un CDN externo bloquea o deja de servir una imagen, la web usa un respaldo visual local del modelo correspondiente.

## Cálculo de descuento

La función `calculateDiscountPrice(listPrice)` aplica el 35% de descuento propio de Cuero Noble:

```js
precioFinal = precioLista * 0.65
```

El resultado se redondea al sol más cercano y se muestra con dos decimales.

## WhatsApp

Cada producto usa este mensaje personalizado:

```js
Hola Cuero Noble, estoy interesado en el modelo [NOMBRE DEL PRODUCTO]. Quisiera consultar disponibilidad, tallas y precio actual. Estoy en [indicar ciudad o distrito].
```

WhatsApp principal: `929502963`.
