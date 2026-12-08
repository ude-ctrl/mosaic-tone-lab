# Mosaic Tone Lab — coleção v0.1 (08/12/2026)
**Status: candidato; não aprovado sonoramente.** 40 presets únicos: 8 multiuso + 9 de artistas anteriores + 23 novos. 19 bandas, 57 associações. O mapa artista → preset é muitos-para-muitos, sem duplicar arquivos. Prioridade: protótipo completo do catálogo, seguido de calibração auditiva.
 
## Fontes e método
- [MANUAL] MOSAIC User Manual: FX1, FX2, AMP, CAB, DEL, MOD, REV e EQ. Não republicar o PDF sem licença.
- [OBSERVADO] Backups Mosaic, schema nanocore.preset.bundle 1, preset v8, 8 módulos; ToneCommand 1.3.6. Firmware exato não confirmado.
- [PESQUISA] Para cada banda, fatos, fontes e aproximações estão em data/site-catalog-v0.1.json; fontes de rig não implicam ajustes de estúdio. Rig BR parcialmente confirmado: classificações funcionais, não equipamento comprovado.
- [HIPÓTESE] Valores novos são pontos de partida para HSS, E Standard, Party. Não reproduzem a mix de guitarras de estúdio. Bandas em afinações baixas não são reproduzidas integralmente em E Standard. Nenhum Pitch automático.
- [VALIDAÇÃO] 23 novos bundles criados e comparados em dois backups recentes: manifests idênticos exceto timestamp; EAD exportados podem variar em bytes, cada arquivo conserva os assets de sua fonte. ZIP CRC, IR CRC/length, asset byte equality, layout, slots, chain order, ranges normalizados e TLVs preservados conferidos. 17 arquivos anteriores revisados estruturalmente e preservados. Nenhuma nova importação física ou audição confirmada.
 
## Visualização
O catálogo data/site-catalog-v0.1.json é a fonte de verdade da página. Campos knobs trazem somente conversões sustentadas; raw_normalized retém a totalidade dos parâmetros, inclusive adicionais não identificados. Não inventar unidade, nome, faixa, nem mapear variant 11 MOD para efeito não identificado. Níveis AMP/CAB 0–100 são inferência do editor, não dB; CAB filtros logarítmicos inferidos do teste.

## Razão dos blocos
- FX1: gate/auto gate preservados dos templates para controle de ruído em ritmos; desligados em certos cleans para dinâmica.
- FX2: scream em alguns high gains como boost baixo, DS2 e PIFUZZ em Nirvana para contraste; Klone em alguns leads. SOAD sem drive externo conforme referência live.
- AMP: famílias verificadas, ganho moderado, médios específicos por uso; sem Presence ou Master fictício.
- CAB: filtros moderados, adequação inicial à Party. CAB e AMP ligados.
- DEL/MOD/REV: desativados em ritmos secos; em lead/clean, parâmetros nativos preservados, exceto mix BBD GNR LD reduzido para 15.
- EQ: novos candidatos sem EQ; anteriores preservados. Todos os estados e valores registrados.

## Ajuste por ouvido
Volume baixo inicialmente. Comparar mesma frase/captador e mesmo volume percebido; ajustar volume do preset, não Gain para igualar níveis. Em HB ponte, se embolar, aumentar Low Cut 10–15 Hz ou reduzir Bass 0,5 dB. Se fino, reverter Low Cut ou aumentar Mid 0,5 dB. Se escuro, subir High Cut 500 Hz. Se áspero, baixar High Cut 500 Hz. Singles: começar pelo ajuste de ganho/volume da guitarra. Gate só se houver ruído entre frases; se sustain desaparecer, reduzir threshold (mais negativo). Uma mudança por vez.

## Arquivos
Reproduzir 23 novos: python tools/generate_artist_collection.py BACKUP.npreset data/banks/artist-collection-v0.1.json saida. Backups recentes compatíveis exigidos, assinatura do template verificada. Os anteriores têm geradores/documentos próprios; não substituir revisões. Binários privados não ficam no GitHub público. Download .npreset somente quando arquivo real disponível com autorização ou gerado localmente de backup fornecido e validado. 
