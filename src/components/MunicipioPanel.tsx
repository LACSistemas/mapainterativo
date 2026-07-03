import type { DadosEsMetadata, MacroAlianca, Municipio } from '../types'
import { corPorCategoria } from '../utils/colors'

interface MunicipioPanelProps {
  municipio: Municipio | null
  macroAliancaIndex: Map<string, MacroAlianca>
  metadata: DadosEsMetadata
  onClose: () => void
}

export function MunicipioPanel({ municipio, macroAliancaIndex, metadata, onClose }: MunicipioPanelProps) {
  if (!municipio) {
    return (
      <aside className="painel painel--vazio">
        <p>Clique em um município colorido no mapa para ver o detalhamento territorial.</p>
      </aside>
    )
  }

  return (
    <aside className="painel">
      <button className="painel__fechar" onClick={onClose} aria-label="Fechar painel">
        ×
      </button>

      <header className="painel__header">
        <span
          className="painel__swatch"
          style={{ backgroundColor: corPorCategoria(municipio.categoria_mapa) }}
        />
        <div>
          <h2>{municipio.municipio}</h2>
          <p className="painel__subtitulo">{municipio.regiao_relatorio}</p>
        </div>
      </header>

      <p className="painel__faccao">{municipio.faccao_predominante}</p>
      <p className="painel__nivel">
        Nível de conflito: <strong>{municipio.tooltip.nivel}</strong>
      </p>

      <p className="painel__dinamica">{municipio.dinamica_resumida}</p>

      <section>
        <h3>Grupos mencionados</h3>
        <ul className="painel__chips">
          {municipio.grupos_mencionados.map((grupo) => (
            <li key={grupo}>{grupo}</li>
          ))}
        </ul>
      </section>

      {municipio.macro_blocos_presentes.length > 0 && (
        <section>
          <h3>Macro-alianças presentes</h3>
          <ul className="painel__lista">
            {municipio.macro_blocos_presentes.map((id) => {
              const alianca = macroAliancaIndex.get(id)
              if (!alianca) return null
              return (
                <li key={id}>
                  <strong>{alianca.nome}</strong>
                  <p>{alianca.descricao_resumida}</p>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {municipio.territorios_mencionados.length > 0 && (
        <section>
          <h3>Territórios mencionados</h3>
          <ul className="painel__territorios">
            {municipio.territorios_mencionados.map((territorio) => (
              <li key={territorio.nome}>
                <div className="painel__territorio-header">
                  <strong>{territorio.nome}</strong>
                  <span>{territorio.grupo_associado}</span>
                </div>
                <p className="painel__territorio-status">{territorio.status}</p>
                <p>{territorio.observacao}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="painel__footer">
        Fonte: {metadata.fonte_documento} — gerado em {metadata.gerado_em}
      </footer>
    </aside>
  )
}
