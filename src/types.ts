export interface TerritorioMencionado {
  nome: string
  grupo_associado: string
  status: string
  observacao: string
}

export interface MunicipioTooltip {
  titulo: string
  linha_1: string
  linha_2: string
  nivel: string
}

export interface Municipio {
  codigo_ibge: string
  municipio: string
  uf: string
  regiao_relatorio: string
  status_predominancia: string
  faccao_predominante: string
  grupos_mencionados: string[]
  macro_blocos_presentes: string[]
  nivel_conflito: string
  categoria_mapa: string
  dinamica_resumida: string
  territorios_mencionados: TerritorioMencionado[]
  tooltip: MunicipioTooltip
  boletins_ocorrencia: unknown[]
}

export interface MacroAlianca {
  id: string
  nome: string
  grupos: string[]
  tipo: string
  descricao_resumida: string
  categoria_mapa: string
}

export interface CategoriaMapaInfo {
  label: string
  descricao: string
}

export interface DadosEsMetadata {
  titulo: string
  uf: string
  estado: string
  fonte_documento: string
  gerado_em: string
  uso_previsto: string
  chave_join_recomendada: string
  nivel_exibicao_recomendado: string
  nota_seguranca: string
  campos_omitidos: string[]
}

export interface DadosEs {
  schema_version: string
  metadata: DadosEsMetadata
  macro_aliancas: MacroAlianca[]
  municipios: Municipio[]
  categorias_mapa: Record<string, CategoriaMapaInfo>
  campos_para_frontend: {
    hover_municipio: string[]
    painel_lateral: string[]
    filtros_recomendados: string[]
  }
}
