// Paleta categórica validada (dataviz skill: 8 hues, CVD-safe, ordem fixa — não ciclar).
// Mapeamento estável pela ordem das chaves em categorias_mapa do dados_es.json.
export const CATEGORIA_COLORS: Record<string, string> = {
  disputa_pcv_cv_tcp_pcc: '#2a78d6', // blue
  tcp_afc_pcv_independentes: '#1baf7a', // aqua
  pcv_cv_resistencia_tcp: '#eda100', // yellow
  pcc_bdm: '#008300', // green
  fragmentado: '#4a3aa7', // violet
  tcp_x_pcv: '#e34948', // red
  conflito_local_independente: '#e87ba4', // magenta
  pcc_tcp_com_frente_independente_pcv: '#eb6834', // orange
}

export const SEM_DADO_FILL = '#e1e0d9'
export const SEM_DADO_BORDER = '#c3c2b7'

export const POLYGON_BORDER = 'rgba(11,11,11,0.35)'
export const POLYGON_HOVER_BORDER = '#0b0b0b'

export function corPorCategoria(categoriaMapa: string | undefined): string {
  if (!categoriaMapa) return SEM_DADO_FILL
  return CATEGORIA_COLORS[categoriaMapa] ?? SEM_DADO_FILL
}
