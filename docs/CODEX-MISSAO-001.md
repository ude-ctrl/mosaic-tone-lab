# CODEX — MISSÃO 001 | Mosaic Tone Lab
## Objetivo
Implementar primeiro protótipo navegável HTML, em branch isolada feat/site-catalog-v01, a partir da main atual. Não editar timbres, não recalibrar áudio, não alterar receitas existentes. Entregar PR para revisão, sem merge/deploy automático.

## Dados autoritativos
- data/site-catalog-v0.1.json: 19 bandas, 40 presets únicos, 57 associações A/B/C virtuais, 8 multiuso; sources, approximation, confidence, módulos ordenados, valores normalizados, knobs com min/max/unidade/evidência, status.
- data/catalog.json e data/banks/*.json: histórico e geradores; preservar IDs e revisões.
- docs/artist-collection-v0.1.md e demais documentos técnicos.
- data/manual-reference-v0.1.json: inventário de referência e divergências.

## UX e identidade
Interface original, não clone do ToneCommand: visual de estúdio (grafite, off-white, acentos discretos âmbar/verde), tipografia legível, cards com imagem/ícone próprio ou licenciado, knobs SVG decorativos coerentes com valores, ON/OFF claramente rotulado, espaçamento editorial. Mobile-first, contraste WCAG 2.2 AA, teclado, foco visível, sem informação exclusivamente por hover, labels e números junto aos knobs. SVG próprio para amp/cab/pedais e referências de equipamentos, sem logos falsos ou hotlink sem direito. Não usar imagens sem licença.

### Navegação
1. Home: marca, busca, métricas calculadas do JSON, status geral, favoritos opcionais locais, aviso de candidato.
2. Por bandas: 19 páginas/filtros de artista + três papéis por banda; mostrar relações compartilhadas, músicas; separar fato de aproximação, fonte clicável.
3. Por timbres: filtros Clean, ambient, edge, crunch, overdrive, hard rock, punk, high gain, lead, fuzz, estilos e artistas. Ficha canônica por id.
4. Multiuso: oito candidatos.
5. Detalhe: ordem real de módulos, knobs numéricos dos dados, modelo e equipamento de referência, validação, captador, Party/HSS/E Standard, observações de ajuste, links e histórico. Campo não mapeado: “não confirmado — valor bruto”. Volume de preset separado.
6. Equipamentos/manual: inventário AMP, CAB, parâmetros e funções do hardware; distinguir manual vs firmware. Sem PDF proprietário redistribuído.
7. Download: site estático não controla hardware. Download público de receita JSON real, não vender como .npreset. Para .npreset, status pacote privado + instrução; opcional geração local futura, só após testes schema, template e assets, sem upload remoto. Nunca criar botão falso nem publicar EAD/IR ou backups. Gerador futuro: biblioteca ZIP local licenciada/pinada; reproduzir manifest e assets byte a byte a partir de backup selecionado, comparar com testes Python.

## Engenharia
HTML/CSS/JS estáticos, dependências mínimas, sem backend, sem API de acesso a pedal, sem telemetria. Dados com caminhos relativos para GitHub Pages (subpasta). Não duplicar JSON manualmente. Erro de carregamento e empty states. Home navegável, filtros combináveis, detalhes, referências, responsivo. Assets novos originais ou licenciados com créditos. Separar código/estilos/dados.

## Critérios de aceitação
- 40 IDs únicos, 19 bandas, 57 associações válidas; oito multiuso. Nenhuma ficha duplicada; busca nomes/aliases/timbres, relações compartilhadas.
- Comparar FF OV2 (VXAC30), MET RTH (MesR2, não Mark IIC+), NIR DS (DS2); ordem EQ antes de FX2 quando JSON indicar. Não exibir Presence/Master de AMP nem nomes de desconhecidos.
- Status áudio/importação pendentes preservados. Não chamar teste estrutural de validação acústica.
- Sem vazamento de dados privados (backup, EAD, IR, versão pessoal). Sem links fictícios.
- Testar desktop/celular 320/390/768/1440 px, teclado, contraste, redução de movimento, sem overflow; filtros e links, contract test dos dados, screenshots desktop/celular. GitHub Pages path; não publicar automaticamente.
- Entrega: branch, commit, PR com evidências/testes, screenshots e pendências.
