import type { CategoriaMapaInfo } from '../types'
import { CATEGORIA_COLORS } from '../utils/colors'

interface FiltersProps {
  niveisDisponiveis: string[]
  categoriasDisponiveis: string[]
  categorias: Record<string, CategoriaMapaInfo>
  niveisAtivos: Set<string>
  categoriasAtivas: Set<string>
  onToggleNivel: (nivel: string) => void
  onToggleCategoria: (categoria: string) => void
  onLimpar: () => void
}

function formatarNivel(nivel: string): string {
  return nivel.replace(/_/g, ' ')
}

export function Filters({
  niveisDisponiveis,
  categoriasDisponiveis,
  categorias,
  niveisAtivos,
  categoriasAtivas,
  onToggleNivel,
  onToggleCategoria,
  onLimpar,
}: FiltersProps) {
  const filtrosAtivos = niveisAtivos.size > 0 || categoriasAtivas.size > 0

  return (
    <section className="filtros">
      <div className="filtros__header">
        <h3>Filtros</h3>
        {filtrosAtivos && (
          <button className="filtros__limpar" onClick={onLimpar}>
            Limpar
          </button>
        )}
      </div>

      <div className="filtros__grupo">
        <h4>Nível de conflito</h4>
        {niveisDisponiveis.map((nivel) => (
          <label key={nivel} className="filtros__item">
            <input
              type="checkbox"
              checked={niveisAtivos.has(nivel)}
              onChange={() => onToggleNivel(nivel)}
            />
            {formatarNivel(nivel)}
          </label>
        ))}
      </div>

      <div className="filtros__grupo">
        <h4>Categoria</h4>
        {categoriasDisponiveis.map((categoria) => (
          <label key={categoria} className="filtros__item">
            <input
              type="checkbox"
              checked={categoriasAtivas.has(categoria)}
              onChange={() => onToggleCategoria(categoria)}
            />
            <span
              className="filtros__swatch"
              style={{ backgroundColor: CATEGORIA_COLORS[categoria] }}
            />
            {categorias[categoria]?.label ?? categoria}
          </label>
        ))}
      </div>
    </section>
  )
}
