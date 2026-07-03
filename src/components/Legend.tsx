import type { CategoriaMapaInfo } from '../types'
import { CATEGORIA_COLORS, SEM_DADO_BORDER, SEM_DADO_FILL } from '../utils/colors'

interface LegendProps {
  categorias: Record<string, CategoriaMapaInfo>
}

export function Legend({ categorias }: LegendProps) {
  return (
    <section className="legenda">
      <h3>Legenda</h3>
      <ul>
        {Object.keys(CATEGORIA_COLORS).map((chave) => (
          <li key={chave}>
            <span className="legenda__swatch" style={{ backgroundColor: CATEGORIA_COLORS[chave] }} />
            {categorias[chave]?.label ?? chave}
          </li>
        ))}
        <li>
          <span
            className="legenda__swatch"
            style={{ backgroundColor: SEM_DADO_FILL, borderColor: SEM_DADO_BORDER }}
          />
          Sem dado
        </li>
      </ul>
    </section>
  )
}
