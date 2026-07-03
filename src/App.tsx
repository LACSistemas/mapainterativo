import { useEffect, useMemo, useState } from 'react'
import type { FeatureCollection } from 'geojson'
import { EsMap } from './components/EsMap'
import { MunicipioPanel } from './components/MunicipioPanel'
import { Legend } from './components/Legend'
import { Filters } from './components/Filters'
import { buildMacroAliancaIndex, buildMunicipioIndex, loadDadosEs, loadMunicipiosGeoJson } from './data/municipios'
import type { DadosEs, MacroAlianca, Municipio } from './types'
import './App.css'

const ORDEM_NIVEL = ['muito_alto', 'alto', 'medio_alto', 'medio', 'baixo']

export default function App() {
  const [dados, setDados] = useState<DadosEs | null>(null)
  const [geojson, setGeojson] = useState<FeatureCollection | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const [selectedCodigo, setSelectedCodigo] = useState<string | null>(null)
  const [niveisAtivos, setNiveisAtivos] = useState<Set<string>>(new Set())
  const [categoriasAtivas, setCategoriasAtivas] = useState<Set<string>>(new Set())

  useEffect(() => {
    Promise.all([loadDadosEs(), loadMunicipiosGeoJson()])
      .then(([dadosCarregados, geojsonCarregado]) => {
        setDados(dadosCarregados)
        setGeojson(geojsonCarregado)
      })
      .catch((err: Error) => setErro(err.message))
  }, [])

  const municipioIndex = useMemo<Map<string, Municipio>>(
    () => (dados ? buildMunicipioIndex(dados) : new Map()),
    [dados],
  )
  const macroAliancaIndex = useMemo<Map<string, MacroAlianca>>(
    () => (dados ? buildMacroAliancaIndex(dados) : new Map()),
    [dados],
  )

  const niveisDisponiveis = useMemo(() => {
    if (!dados) return []
    const presentes = new Set(dados.municipios.map((m) => m.nivel_conflito))
    return ORDEM_NIVEL.filter((nivel) => presentes.has(nivel))
  }, [dados])

  const categoriasDisponiveis = useMemo(
    () => (dados ? Object.keys(dados.categorias_mapa) : []),
    [dados],
  )

  const selectedMunicipio = selectedCodigo ? municipioIndex.get(selectedCodigo) ?? null : null

  function toggleSet(set: Set<string>, valor: string): Set<string> {
    const novo = new Set(set)
    if (novo.has(valor)) novo.delete(valor)
    else novo.add(valor)
    return novo
  }

  if (erro) {
    return <div className="app-erro">Erro ao carregar dados: {erro}</div>
  }

  if (!dados || !geojson) {
    return <div className="app-carregando">Carregando mapa do Espírito Santo…</div>
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Mapeamento territorial — Espírito Santo</h1>
        <p>{dados.metadata.uso_previsto}</p>
      </header>

      <div className="app__body">
        <div className="app__mapa">
          <EsMap
            geojson={geojson}
            municipioIndex={municipioIndex}
            selectedCodigo={selectedCodigo}
            onSelectMunicipio={setSelectedCodigo}
            niveisAtivos={niveisAtivos}
            categoriasAtivas={categoriasAtivas}
          />
        </div>

        <div className="app__lateral">
          <Filters
            niveisDisponiveis={niveisDisponiveis}
            categoriasDisponiveis={categoriasDisponiveis}
            categorias={dados.categorias_mapa}
            niveisAtivos={niveisAtivos}
            categoriasAtivas={categoriasAtivas}
            onToggleNivel={(nivel) => setNiveisAtivos((atual) => toggleSet(atual, nivel))}
            onToggleCategoria={(categoria) => setCategoriasAtivas((atual) => toggleSet(atual, categoria))}
            onLimpar={() => {
              setNiveisAtivos(new Set())
              setCategoriasAtivas(new Set())
            }}
          />
          <Legend categorias={dados.categorias_mapa} />
          <MunicipioPanel
            municipio={selectedMunicipio}
            macroAliancaIndex={macroAliancaIndex}
            metadata={dados.metadata}
            onClose={() => setSelectedCodigo(null)}
          />
        </div>
      </div>
    </div>
  )
}
