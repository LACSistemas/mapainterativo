A melhor escolha é: Leaflet/React-Leaflet + GeoJSON oficial dos municípios do ES pelo IBGE.

Para esse caso, não pensa em “API de coordenadas de cidade” tipo Google Maps. O que você precisa é do polígono real de cada município. Aí o hover funciona certinho em cima do território da cidade, não só em cima de um ponto central.

Stack recomendada

Mapa interativo:
Leaflet ou React-Leaflet.

Base cartográfica dos municípios:
IBGE Malhas Territoriais / Malha Municipal do ES. O IBGE disponibiliza as malhas oficiais dos municípios, feitas com base territorial/legal oficial.

Jeito mais fácil de obter em código:
Usar geobr, que baixa dados espaciais oficiais do Brasil e funciona em Python e R. Ele permite baixar todos os municípios de um estado usando code_muni="ES" ou o código do estado.

Minha recomendação prática

Use isto:

pip install geobr geopandas

Depois gere o GeoJSON do ES:

from geobr import read_municipality

gdf = read_municipality(code_muni="ES", year=2024, simplified=True)

# garante coordenadas em latitude/longitude para web maps
gdf = gdf.to_crs(epsg=4326)

# salva para usar no frontend
gdf.to_file("public/es_municipios.geojson", driver="GeoJSON")

Se year=2024 der ruim por alguma versão/local, usa year=2022 ou baixa direto a malha municipal 2024 do IBGE e converte para GeoJSON. O arquivo certo no IBGE normalmente vem como algo tipo:

ES_Municipios_2024.zip
Como juntar com seu JSON

O pulo do gato: não faça join pelo nome da cidade.

Faça pelo código IBGE do município, porque nome pode vir com acento, caixa diferente, hífen, abreviação etc.

Seu JSON deveria ficar tipo:

[
  {
    "codigo_ibge": "3205309",
    "municipio": "Vitoria",
    "faccao_predominante": "Dado X",
    "boletins_ocorrencia": 123,
    "fonte": "..."
  }
]

No GeoJSON do IBGE/geobr, normalmente vai ter uma coluna tipo code_muni, name_muni, abbrev_state, etc. Aí no React você cruza:

const dadosPorMunicipio = Object.fromEntries(
  dadosJson.map(item => [String(item.codigo_ibge), item])
);

E no hover:

onEachFeature={(feature, layer) => {
  const codigo = String(feature.properties.code_muni);
  const dados = dadosPorMunicipio[codigo];

  layer.on({
    mouseover: () => {
      layer.bindTooltip(`
        <strong>${feature.properties.name_muni}</strong><br/>
        Facção predominante: ${dados?.faccao_predominante ?? "Sem dado"}<br/>
        BOs: ${dados?.boletins_ocorrencia ?? "Sem dado"}
      `).openTooltip();
    },
    mouseout: () => {
      layer.closeTooltip();
    }
  });
}}

Leaflet já tem exemplo oficial de mapa coroplético/interativo usando GeoJSON e eventos de interação, então é exatamente o tipo de ferramenta para esse webapp.

Sobre APIs gratuitas de mapa/base visual

Para o “fundo” do mapa, você pode usar:

Opção 1 — OpenStreetMap tiles

Serve para protótipo/dev, mas cuidado com volume. O serviço público do OSM/Nominatim tem restrições de uso e não é para bulk/geocoding pesado. A política do Nominatim fala em limite absoluto de 1 request por segundo e exige User-Agent/Referer válido.

Opção 2 — OpenFreeMap

Boa opção gratuita para tiles/base map. Diz permitir uso gratuito, sem API key e sem limite de views/requests na instância pública, mas sem SLA garantido.

Opção 3 — Sem base map

Para seu caso, talvez nem precise de mapa de ruas. Você pode renderizar só o contorno do Espírito Santo com os municípios coloridos. Fica mais limpo, mais rápido e sem depender de provedor externo.

Resumo da call

Use:

React + React-Leaflet + GeoJSON dos municípios do ES via IBGE/geobr

Não use Google Maps nem Mapbox para isso, porque você não precisa pagar/billar por coordenadas. O dado importante é o polígono oficial municipal, e isso o IBGE/geobr resolve melhor.

Para Claude Code, manda ele construir com essa lógica:

Use React + React-Leaflet. Load /public/es_municipios.geojson generated from IBGE/geobr. Load /public/dados_es.json. Join both datasets by codigo_ibge/code_muni, not by city name. Render each municipality polygon. On hover, highlight the polygon and show a tooltip/card with municipality name, facção predominante, and important information from the .JSON and source/date fields from the JSON. Do not geocode city names. Use the official municipality polygons.

Os dados estão presentes em dados_mapa_es.json e principalmente o relatorio_analitico_es.json
