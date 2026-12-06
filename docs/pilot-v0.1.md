# Banco piloto v0.1 — Mosaic Tone Lab
Status: formato de arquivo comprovado em ToneCommand 1.3.6 pelo teste MTL TESTE 01; três novos presets gerados e validados estruturalmente, ainda aguardando teste de som e importação individual.

## Ambiente
- Guitarra HSS; afinação E Standard; saída Party (AMP e CAB ligados).
- Banco recomendado P19A/B/C (slots de arquivo 54/55/56, indexação zero). Confirmar destino vazio ou dispensável antes de importar.
- Volume inicial de preset 65; começar com Master e volume da caixa baixos. Igualar volume percebido tocando a mesma frase em cada canal.
- Importar individualmente; se AMP/IR correspondentes já existirem no dispositivo, desmarcar Import AMP / Distortion e Import IR. Confirmar seleção de modelos e salvar. Não atualizar firmware, não restaurar fábrica.

## Valores de projeto [HIPÓTESE]
| Bloco | MTL CLEAN | MTL CRUNCH | MTL HEAVY |
|---|---|---|---|
| FX1 Gate | OFF; Threshold -80 dB | ON; -80 dB | ON; -70 dB |
| EQ | OFF | OFF | OFF |
| FX2 scream | OFF; Gain 0.00, Tone 50, Level 80 | OFF; Gain 0.00, Tone 55, Level 80 | ON; Gain 0.04, Tone 55, Level 78 |
| AMP | Fd65Dk; Gain 0.26; Bass -1 dB; Mid +0.5 dB; Treble +1 dB; Level 72 | Mar8001; 0.55; -1 dB; +2 dB; +1 dB; 58 | MesR2; 0.66; -1.5 dB; +1 dB; +0.5 dB; 55 |
| CAB | FdTR212; Low Cut 85 Hz; High Cut 8 kHz; Level 80 | Mar412A; 100 Hz; 7 kHz; 80 | Mes412A; 115 Hz; 6.5 kHz; 80 |
| DEL/MOD/REV | OFF | OFF | OFF |
| Preset Volume | 65 | 65 | 65 |

Cadeia FX1 → EQ → FX2 → AMP → CAB → DEL → MOD → REV, preservada do template importado. Valores de DEL, MOD, REV, EQ desativados permanecem idênticos ao template nativo; nomes/faixas de campos adicionais não confirmados, portanto não publicar conversões supostas. Release do Gate observado em 50 ms no teste; não gravado explicitamente no template. AMP Level: escala exibida no editor, sem unidade indicada, diverge da escala dB do manual; CAB Level não consta no manual original, mas aparece na tela atual. Conversão 0–100 inferida; verificar extremos e arredondamento no hardware. Cortes CAB normalizados logaritmicamente, coerentes com 133 Hz e 6,9 kHz observados no teste. Sem Presence ou Master no AMP. Nenhuma promessa de equivalência exata às gravações.

## Uso do gerador
`python tools/generate_pilot.py CAMINHO_DO_BACKUP.npreset pasta_nova`
O gerador exige exportação nativa compatível, preserva campos desconhecidos, seleciona apenas os modelos necessários e copia seus assets sem alterações. Verifica formato, faixas normalizadas, integridade ZIP e IR, igualdade dos assets à fonte. Não comunica com o hardware. Não publicar backups nem EAD/IR proprietários; usuários geram arquivos localmente com seu próprio backup.

## Fontes e atribuição
- [MANUAL] MOSAIC User Manual, seção Effect List (AMP, CAB, FX1 e FX2).
- [PESQUISA] https://www.livtramusic.com/downloads — notas de versão ToneCommand 1.3.6; suporte a firmware Mosaic 1.2 desde 1.3.5.
- [PESQUISA] https://www.livtramusic.com/products/mosaic/content-en.html — cadeia, slots e compatibilidade.
- [REFERÊNCIA INDEPENDENTE] https://github.com/lucanenni/livtra-nanocore-editor — editor comunitário de Luca Nenni; inspiração técnica, implementação do gerador própria.
- [VALIDAÇÃO PRÁTICA] capturas do ToneCommand 1.3.6 recebidas privadamente, importação do MTL TESTE 01 confirmada pelo usuário. Não são distribuídas pelo repositório.
- [HIPÓTESE] escolhas de timbragem e volume dos três canais: avaliação auditiva pendente.
