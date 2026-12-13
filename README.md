# DroidDesk Media Catalog

Catálogo web público de solo lectura de DroidDesk Media. Los metadatos se mantienen en `catalog.json` y las imágenes incluidas son copias locales usadas por el catálogo.

## Probar localmente

Requiere Python 3 ya instalado. Para probar desde la raíz de este repositorio, ejecuta:

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8080/`. Para probar también el prefijo de GitHub Pages, inicia el mismo servidor desde la carpeta padre que contiene `droiddesk-media-catalog` y abre `http://127.0.0.1:8080/droiddesk-media-catalog/`. Detén el servidor con `Ctrl+C`.

## GitHub Pages

Los archivos del sitio usan rutas relativas. Para una página de proyecto, el catálogo y los recursos se resolverán bajo `/droiddesk-media-catalog/`. Este repositorio todavía no está publicado ni tiene Pages configurado.

## Contenido

- `index.html`: interfaz de consulta.
- `styles.css`: estilos adaptables.
- `app.js`: búsqueda, filtros, tarjetas, ficha y validación de enlaces HTTP/HTTPS.
- `catalog.json`: 15 medios y sus fuentes.
- `images/`: portadas incluidas y favicon.

No requiere dependencias ni contiene bases de datos o rutas locales de Windows. Las fuentes de reproducción enlazan a destinos externos; el sitio no descarga ni reproduce esos recursos automáticamente.
