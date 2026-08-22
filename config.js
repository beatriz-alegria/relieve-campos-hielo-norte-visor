// Configuración del visor — Relieve de Campos de Hielo Norte.
// Las capas ráster son tiles XYZ renderizados por QGIS con la simbología REAL del proyecto
// relieve_campos_hielo_norte.qgz (ver scripts/exportar_visor_web.py): la rampa hipsométrica
// de altitud, la rampa de pendiente y el estilo de curvas y glaciares son los del proyecto.
window.VISOR_CONFIG = {
  titulo: "Relieve de Campos de Hielo Norte",
  subtitulo: "Región de Aysén · DEM Copernicus GLO-30 · CRS de trabajo EPSG:32718 · 4.722 glaciares (IPG-DGA 2022)",

  bounds: [[-73.92019, -47.32212], [-72.45314, -46.27797]],

  basemapDefault: "ninguno",
  basemaps: {
    ninguno:  { name: "Sin fondo (solo relieve)", tiles: null, background: "#0b0e14" },
    satelite: { name: "Satélite (Esri)",
                tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
                attribution: "Esri, Maxar, Earthstar Geographics" },
    osm:      { name: "OpenStreetMap", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
                attribution: "© OpenStreetMap contributors" }
  },

  // Orden abajo → arriba, igual que el proyecto QGIS.
  rasters: [
    { id: "altitud", name: "Altitud (m s.n.m.)", tiles: ["tiles/altitud/{z}/{x}/{y}.png"],
      opacity: 1.0, minzoom: 8, maxzoom: 13,
      legend: [
        { color: "#064a6b", label: "−19 m (mar / lagos)" },
        { color: "#22643c", label: "0 m" },
        { color: "#489142", label: "250 m" },
        { color: "#a0be5a", label: "600 m" },
        { color: "#e6dc78", label: "1.000 m" },
        { color: "#d2aa6e", label: "1.500 m" },
        { color: "#966946", label: "2.000 m" },
        { color: "#785f5a", label: "2.600 m" },
        { color: "#d2d2d7", label: "3.100 m" },
        { color: "#ffffff", label: "3.600 m" },
        { color: "#e1f0fa", label: "4.021 m (máx.)" }
      ] },

    { id: "pendiente", name: "Pendiente (°)", tiles: ["tiles/pendiente/{z}/{x}/{y}.png"],
      opacity: 0.55, minzoom: 8, maxzoom: 13,
      legend: [
        { color: "#ffffb2", label: "10°" },
        { color: "#fecc5c", label: "25°" },
        { color: "#fd8d3c", label: "40°" },
        { color: "#e31a1c", label: "60°" },
        { color: "#800026", label: "90°" }
      ] },

    { id: "curvas_nivel", name: "Curvas de nivel (100 m)", tiles: ["tiles/curvas_nivel/{z}/{x}/{y}.png"],
      opacity: 1.0, minzoom: 8, maxzoom: 13,
      legend: [{ color: "#5a3c1e", label: "Equidistancia 100 m", symbol: "line" }] },

    { id: "glaciares", name: "Glaciares (IPG-DGA, 2022)", tiles: ["tiles/glaciares/{z}/{x}/{y}.png"],
      opacity: 1.0, minzoom: 8, maxzoom: 13,
      legend: [{ color: "#e1f0fa", label: "Glaciares inventariados (4.722)" }] }
  ],

  // Capa invisible, solo para popups al hacer clic sobre un glaciar.
  vectors: [
    { id: "glaciares_pop", name: "Glaciar", data: "data/glaciares.geojson",
      type: "fill", opacity: 0, outline: "rgba(0,0,0,0)", popupOnly: true,
      popupFields: [["nombre", "Nombre"], ["tipo", "Tipo"], ["area_km2", "Área (km²)"],
                    ["altura_max", "Altura máx. (m)"], ["altura_min", "Altura mín. (m)"],
                    ["altura_media", "Altura media (m)"], ["pendiente_grados", "Pendiente (°)"],
                    ["orientacion", "Orientación"], ["comuna", "Comuna"], ["codigo", "Código IPG"]] }
  ],

  // Cortina: relieve desnudo ↔ relieve con pendiente, curvas y glaciares.
  swipe: {
    left:  ["altitud"],
    right: ["altitud", "pendiente", "curvas_nivel", "glaciares"]
  },

  creditos: "Autor: Beatriz Alegría<br>Fuentes: DEM Copernicus GLO-30 (ESA); " +
            "Inventario Público de Glaciares 2022, DGA.<br>" +
            "Simbología renderizada desde el proyecto QGIS original."
};
