import { useMemo } from 'react'
import { MapContainer, GeoJSON } from 'react-leaflet'
import L from 'leaflet'
import type { Feature, FeatureCollection } from 'geojson'
import type { Municipio } from '../types'
import {
  corPorCategoria,
  POLYGON_BORDER,
  POLYGON_HOVER_BORDER,
  SEM_DADO_BORDER,
  SEM_DADO_FILL,
} from '../utils/colors'

interface EsMapProps {
  geojson: FeatureCollection
  municipioIndex: Map<string, Municipio>
  selectedCodigo: string | null
  onSelectMunicipio: (codigo: string) => void
  niveisAtivos: Set<string>
  categoriasAtivas: Set<string>
}

function getCodigo(feature: Feature): string {
  return String((feature.properties as { codarea?: string } | null)?.codarea ?? '')
}

export function EsMap({
  geojson,
  municipioIndex,
  selectedCodigo,
  onSelectMunicipio,
  niveisAtivos,
  categoriasAtivas,
}: EsMapProps) {
  const bounds = useMemo(() => L.geoJSON(geojson).getBounds(), [geojson])
  const filtrosAtivos = niveisAtivos.size > 0 || categoriasAtivas.size > 0

  function combinaFiltro(municipio: Municipio): boolean {
    if (!filtrosAtivos) return true
    const niveisOk = niveisAtivos.size === 0 || niveisAtivos.has(municipio.nivel_conflito)
    const categoriasOk = categoriasAtivas.size === 0 || categoriasAtivas.has(municipio.categoria_mapa)
    return niveisOk && categoriasOk
  }

  function estiloBase(feature?: Feature): L.PathOptions {
    const codigo = feature ? getCodigo(feature) : ''
    const municipio = municipioIndex.get(codigo)
    const selecionado = codigo === selectedCodigo

    if (!municipio) {
      return {
        fillColor: SEM_DADO_FILL,
        color: SEM_DADO_BORDER,
        weight: selecionado ? 3 : 1,
        fillOpacity: 0.5,
        opacity: 1,
      }
    }

    const combina = combinaFiltro(municipio)
    return {
      fillColor: corPorCategoria(municipio.categoria_mapa),
      color: selecionado ? POLYGON_HOVER_BORDER : POLYGON_BORDER,
      weight: selecionado ? 3 : 1,
      fillOpacity: combina ? 0.75 : 0.12,
      opacity: combina ? 1 : 0.25,
    }
  }

  function onEachFeature(feature: Feature, layer: L.Layer) {
    const codigo = getCodigo(feature)
    const municipio = municipioIndex.get(codigo)
    const path = layer as L.Path

    const tooltipHtml = municipio
      ? `<strong>${municipio.municipio}</strong><br/>${municipio.tooltip.linha_1}<br/>${municipio.tooltip.linha_2}<br/>Nível de conflito: ${municipio.tooltip.nivel}`
      : `<strong>Município ${codigo}</strong><br/>Sem dado disponível`

    layer.bindTooltip(tooltipHtml, { sticky: true, className: 'municipio-tooltip' })

    layer.on({
      mouseover: () => {
        path.setStyle({ weight: 3, color: POLYGON_HOVER_BORDER })
        path.bringToFront()
      },
      mouseout: () => {
        path.setStyle(estiloBase(feature))
      },
      click: () => {
        if (municipio) onSelectMunicipio(codigo)
      },
    })
  }

  return (
    <MapContainer
      bounds={bounds}
      maxBounds={bounds.pad(0.15)}
      maxBoundsViscosity={1}
      style={{ height: '100%', width: '100%', background: '#dceefb' }}
      minZoom={6}
      maxZoom={12}
    >
      <GeoJSON
        key={`${selectedCodigo ?? ''}|${[...niveisAtivos].join(',')}|${[...categoriasAtivas].join(',')}`}
        data={geojson}
        style={estiloBase}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  )
}
