# Visor interactivo — Relieve de Campos de Hielo Norte

Visor web 2D (MapLibre GL JS) del mapa de relieve de **Campos de Hielo Norte**
(Región de Aysén, Chile).

Todas las capas son **tiles XYZ renderizados desde el proyecto QGIS original** con su
simbología real: la rampa hipsométrica de altitud, la rampa de pendiente, las curvas de
nivel y el estilo de los glaciares son exactamente los del proyecto.

## Contenido

| Capa | Fuente |
|---|---|
| Altitud (−19 a 4.021 m s.n.m.) | DEM Copernicus GLO-30 (ESA) |
| Pendiente (0–90°) | derivada del DEM |
| Curvas de nivel, equidistancia 100 m | derivadas del DEM |
| Glaciares (4.722 polígonos) | Inventario Público de Glaciares 2022, DGA |

## Interacciones

- Encender/apagar capas y ajustar su opacidad; reordenar el dibujo con ▲▼.
- Cortina *swipe* para comparar el relieve desnudo con pendiente, curvas y glaciares.
- Popups con los atributos de cada glaciar (área, alturas, pendiente, orientación).
- Cambio de mapa base: sin fondo (solo relieve), satélite Esri u OpenStreetMap.

## Reproducir

Desde el proyecto GIS (`relieve-campos-hielo-norte/`):

```bash
source scripts/qgis_env.sh
"$PYTHON_QGIS" -u scripts/exportar_visor_web.py                             # tiles + GeoJSON
python3 scripts/limpiar_geojson_visor.py                                    # atributos del popup
"$PYTHON_QGIS" -u scripts/optimizar_tiles.py layouts/visor-relieve-campos-hielo-norte/tiles
```

Autor: **Beatriz Alegría**
