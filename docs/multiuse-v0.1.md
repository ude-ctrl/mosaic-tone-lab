# Protótipo 01 — multiuso v0.1

Status: oito candidatos estruturalmente validados. Importação e aprovação sonora pendentes. Entrega direta para testes, sem exigir avaliação prévia de presets nativos. Base HSS, E Standard, Party. Os nomes não indicam posições físicas.

## Receita e abordagem

As bases são presets encontrados no backup nativo fornecido; não são imitações de um artista. Preservamos AMP/CAB, ordem, variantes, TLVs e valores nativos, mudando poucas variáveis para cada finalidade.

| Preset | Base nativa | AMP | CAB | Alterações de timbragem (hipóteses) | Captador |
|---|---|---|---|---|---|
| MU CLEAN | ComWarm | Fd65Dk | FdTR212 | Treble +2.5 dB; Room preservado. | single braço ou meio |
| MU AMBIENT | SoftCho | RoJC120 | FdTR212 | Treble +2.5 dB; chorus e plate preservados. | single braço+meio |
| MU EDGE | Ride | VXAC30 | AC30212 | Mid -1 dB; sem efeitos para dinâmica. | single ou HB com volume menor |
| MU CREAM | Pop OD | Fd59Bm | Fd59BM410 | scream Gain 0.32; Treble +3 dB; High Cut 9 kHz; DEL OFF. | HB com volume reduzido ou single do braço |
| MU CRUNCH | FF OV | Mar8001 | Mar412A | DEL OFF; overdrive, gate, room e EQ do nativo preservados. | HB ponte |
| MU ROCK | ClassRhy | MarDSL2 | Mar412A | Gain AMP 0.90; Auto Gate nativo e sem ambiência. | HB ponte |
| MU HEAVY | FF DST | MesR2 | Mes412A | Low Cut 90 Hz; High Cut 8.5 kHz; DEL/REV OFF; boost/gate/EQ nativos. | HB ponte |
| MU LEAD | Nova Dst | Mar8002 | Mar412B | Gain AMP 0.88; Mid +2.2 dB; drive, delay, plate nativos. | HB ponte ou single braço |

## Parâmetros principais

AMP/CAB: Gain/Bass/Mid/Treble/Low Cut/High Cut seguem escalas manuais e mapeamento observado, Level 0–100 inferido na interface, sem unidade acrescentada. Valores arredondados apenas para leitura. Preset Volume ajustado conservadoramente; não implica volume percebido igual.

| Preset | Gain | Bass dB | Mid dB | Treble dB | AMP Level | Low Cut Hz | High Cut Hz | CAB Level | Volume |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| MU CLEAN | 0.50 | +1.7 | +1.1 | +2.5 | 78 | 89 | 11696 | 80 | 75 |
| MU AMBIENT | 0.69 | +2.1 | +1.3 | +2.5 | 66 | 105 | 7871 | 80 | 75 |
| MU EDGE | 0.49 | +2.0 | -1.0 | +3.3 | 80 | 100 | 11996 | 80 | 75 |
| MU CREAM | 0.58 | -2.3 | -0.4 | +3.0 | 69 | 85 | 9000 | 80 | 75 |
| MU CRUNCH | 0.55 | -1.0 | +3.0 | +0.9 | 75 | 91 | 9037 | 80 | 70 |
| MU ROCK | 0.90 | +1.8 | +1.1 | +4.1 | 50 | 101 | 6808 | 80 | 70 |
| MU HEAVY | 0.70 | -1.5 | +3.1 | +1.0 | 80 | 90 | 8500 | 80 | 65 |
| MU LEAD | 0.88 | +0.6 | +2.2 | +1.8 | 44 | 110 | 12532 | 80 | 70 |

## Cadeia e demais parâmetros

Cada receita JSON contém a cadeia e TODOS os valores normalizados armazenados (inclusive blocos desativados), com variant, enabled, tempoSync e valores exatos em expected_slots. EIDs: 7 FX1, 8 FX2, 1 AMP, 2 CAB, 5 DEL, 4 MOD, 3 REV, 6 EQ. Para algoritmos nativos com campos adicionais não documentados, manter representação original e validar nomes/escalas no hardware ao editar. Não inventar conversões; por exemplo Gate Release e EQ adicionais, variantes de reverb/delay e chorus. AMP e CAB ON em todos.

## Validação técnica

[MANUAL] MOSAIC User Manual, seções FX1/FX2/AMP/CAB/DEL/MOD/REV/EQ. [OBSERVADO] dados e versões dos presets no backup original; importação de MTL TESTE 01 em ToneCommand 1.3.6 anteriormente confirmada. [HIPÓTESE] os ajustes acima visam versatilidade, corpo e dinâmica; resultado auditivo não medido.

Gerador verifica SHA-256 do template original, schema, layout, faixas normalizadas, igualdade de todos os slots revisados, TLVs e cadeia, ZIP/manifesto, CRC e comprimento do IR, igualdade dos assets com a fonte. Oito presets reproduzidos de dois backups, com configuração e metadados idênticos. Não escreve em hardware. Não distribui assets proprietários publicamente.

Reproduzir: `python tools/generate_multiuse.py BACKUP.npreset data/banks/multiuse-v0.1.json pasta_nova`. É necessário backup original que contenha os templates compatíveis. Os slots de origem do arquivo não determinam onde o usuário deverá importar.

## Teste rápido

Importar os arquivos individualmente para posições livres, confirmar AMP/IR, desmarcar reimportação de assets se os corretos presentes. Começar volume baixo. Comparar CLEAN, CREAM e ROCK primeiro, depois os outros. Se perceber baixo volume, equalizar volume do preset antes de aumentar Gain. Feedback por nome: gostei/não gostei e principal defeito. Refinar poucos knobs por vez e conservar revisão anterior. Não aprovar automaticamente.
