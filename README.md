# 🌍 Sismosfera Open Seismic Catalog & Web Component

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24890204.svg)](https://doi.org/10.5281/zenodo.24890204) ![License: CC BY 4.0](https://img.shields.io/badge/Data_License-CC_BY_4.0-059669) ![Code License: MIT](https://img.shields.io/badge/Widget_Code-MIT-0284c7) [![On GitHub's Eye View](https://img.shields.io/badge/on-GitHub's_Eye_View-39d0ff)](https://johnnythetank.github.io/githubs-eye-view/#layers=sismosfera-earthquakes)

Repositorio oficial de **Ciencia Abierta, Datos Sismológicos en Tiempo Real (CSV / GeoJSON / OpenAPI 3.1)** y **Componente Web Embebible (`<sismosfera-map>`)** del ecosistema **[Sismosfera.com](https://sismosfera.com)** y **[TerremotosHoy.com](https://terremotoshoy.com)**.

---

## 🔗 Ecosistema Oficial en Tiempo Real
- 🌍 **Observatorio y Globo Sísmico 3D en Vivo:** [https://sismosfera.com](https://sismosfera.com)
- 📍 **Buscador de Sismos Cercanos a Mi Ubicación:** [https://sismosfera.com/sismo-cercano-a-mi](https://sismosfera.com/sismo-cercano-a-mi)
- 📊 **Portal de Datasets Abiertos (CSV / GeoJSON):** [https://sismosfera.com/datasets](https://sismosfera.com/datasets)
- 🚨 **Crónicas Sísmicas de Última Hora:** [https://terremotoshoy.com/cronicas](https://terremotoshoy.com/cronicas)
- ⚡ **Balance Estadístico de Energía Sísmica Mundial (30d):** [https://sismosfera.com/energia-mundial](https://sismosfera.com/energia-mundial)
- 📐 **Láminas Vectoriales Libres CC BY-SA 4.0:** [https://sismosfera.com/kit-wikimedia-cc](https://sismosfera.com/kit-wikimedia-cc)
- ✈️ **Canal Oficial de Alertas en Telegram:** [https://t.me/sismosfera](https://t.me/sismosfera)
- 🔴 **Sismógrafo Mundial 24/7 en YouTube:** [https://www.youtube.com/@sismosfera3d/live](https://www.youtube.com/@sismosfera3d/live)
- 🏛️ **DOI Científico Oficial (CERN / Zenodo):** [https://doi.org/10.5281/zenodo.24890204](https://doi.org/10.5281/zenodo.24890204)


---

## 📦 Conjuntos de Datos Incluidos (100% Fuentes Primarias Oficiales)
Actualizado automáticamente a partir de boletines instrumentales verificados (**USGS, EMSC, SSN México, CSN Chile, INPRES Argentina, IGP Perú, SGC Colombia, IG-EPN Ecuador, IGN España**). Cero datos simulados:
- `data/sismos-recientes.csv` — Últimos **500** sismos verificados en formato tabular UTF-8.
- `data/sismos-recientes.geojson` — Colección `FeatureCollection` estándar RFC 7946 (WGS84) lista para QGIS, ArcGIS, Leaflet y Python/GeoPandas.
- `data/terremotos-historicos-verificados.json` — **26** grandes terremotos históricos documentados con sistema de falla y mecanismo focal.
- `openapi/openapi-public.json` — Especificación **OpenAPI 3.1.0** para agentes de IA (ChatGPT Actions, Perplexity, Claude MCP) y sistemas de Protección Civil.

---

## 🧩 Incrustar el Monitor Sísmico 3D Gratis en Medios, Radios y Municipios

Puedes insertar el mapa sísmico en vivo en cualquier diario digital, radio, portal municipal o educativo con 2 líneas HTML:

```html
<script src="https://cdn.jsdelivr.net/gh/Guillermo-Andreae/sismosfera-open-seismic-data@main/widget/sismosfera-embed-widget.js" defer></script>
<sismosfera-map country="mexico" height="440"></sismosfera-map>
```

O mediante `<iframe>` directo desde [https://sismosfera.com/embebidos](https://sismosfera.com/embebidos).

---

## 📚 Cómo Citar (APA 7 / DataCite)
> Sismosfera Observatorio Geofísico 3D. (2026). *Sismosfera Open Seismic Catalog: Real-Time & Historical Multi-Agency Verified Seismicity Dataset* [Dataset]. Zenodo (CERN). https://doi.org/10.5281/zenodo.24890204

*Última sincronización automática verificada: `2026-12-15T07:44:08.114Z`.*
