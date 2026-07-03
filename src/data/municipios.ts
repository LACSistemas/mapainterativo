import type { DadosEs, MacroAlianca, Municipio } from '../types'

export function buildMunicipioIndex(dados: DadosEs): Map<string, Municipio> {
  const index = new Map<string, Municipio>()
  for (const municipio of dados.municipios) {
    index.set(String(municipio.codigo_ibge), municipio)
  }
  return index
}

export function buildMacroAliancaIndex(dados: DadosEs): Map<string, MacroAlianca> {
  const index = new Map<string, MacroAlianca>()
  for (const alianca of dados.macro_aliancas) {
    index.set(alianca.id, alianca)
  }
  return index
}

export async function loadDadosEs(): Promise<DadosEs> {
  const response = await fetch('/dados_es.json')
  if (!response.ok) {
    throw new Error(`Falha ao carregar dados_es.json: ${response.status}`)
  }
  return response.json() as Promise<DadosEs>
}

export async function loadMunicipiosGeoJson(): Promise<GeoJSON.FeatureCollection> {
  const response = await fetch('/es_municipios.geojson')
  if (!response.ok) {
    throw new Error(`Falha ao carregar es_municipios.geojson: ${response.status}`)
  }
  return response.json() as Promise<GeoJSON.FeatureCollection>
}
