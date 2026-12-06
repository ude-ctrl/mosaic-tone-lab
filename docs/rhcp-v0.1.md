# MTL • Banco P20 — RHCP / Frusciante (v0.1 experimental)
06/12/2026 | HSS · E Standard · Party | estrutura validada, importação e áudio pendentes.

## Referência e limites
- [PESQUISA] Dave Lee, técnico de John, descreveu o Marshall Major com grande margem limpa e o Silver Jubilee com leve saturação, usando pedais para obter distorção: https://www.jfeffects.com.br/2020/01/dave-lee-disse-que-as-maos-de.html
- [PESQUISA] Dave Lee (2003), rig com Major e Jubilee em paralelo via CE-1: https://www.jfeffects.com.br/2016/07/amps-dave-lee-guitarist-magazine-uk.html
- [PESQUISA] entrevista de 2006, gear de Stadium Arcadium inclui Strats, Major, Jubilee, DS-2, Big Muff e CE-1: https://www.musicradar.com/news/classic-interview-john-frusciante-red-hot-chili-peppers
- [PESQUISA] dinâmica ao vivo em Can't Stop e The Zephyr Song: https://www.jfeffects.com.br/2017/04/dave-mail-72-cant-stop-and-zephyr-song.html
- [PESQUISA] BOSS DS-2 real tem dois modos Turbo: https://www.boss.info/BR/products/ds-2/
- [MANUAL] páginas PDF 12–16: Gate, FX2 DS2 (Gain 0–1, Tone e Level 0–100), AMP Mar8001 (JCM800 preamp tone 1), CAB Mar96412B (Marshall 1960B 4x12 B). O manual não declara modo Turbo no DS2 digital. Não supor modo II.
- [OBSERVADO] Mar8001 está no índice zero-based 9 (exibição 10) e Mar96412B em 10 (exibição 11); ambos constam no backup. NEON DST, slot 30, usa FX2 variant 3 / fx2Slot 33 com três parâmetros e cadeia padrão. Metal e Nirvana também usam esse par. A associação com DS2 decorre da sequência documentada e dos registros nativos; confirmar o nome no editor. Não é validação física do DS2.
- [HIPÓTESE] usar um JCM800 regulado com pouco ganho como aproximação britânica: o Major e o Jubilee exatos não constam na lista original de 30 amplificadores. Não há alegação de que o modelo reproduza o par em paralelo; nem de que o IR seja dos mesmos falantes/microfones. O desenvolvimento parte do rig geral 2002–2006, não da configuração de estúdio de cada música.

## Banco e cadeia
P20 A/B/C (índices 57,58,59), ausentes no backup de referência — conferir se continuam disponíveis no aparelho. NEON DST preservado como template, sem alterações no original.
FX1 → FX2 → AMP → CAB → DEL → MOD → REV → EQ (ordem nativa).
DEL/MOD/REV/EQ desligados nos três, valores e variantes nativos preservados. Sem CE-1, wah, fuzz, ambiência ou simulação de dois amps simultâneos nesta primeira versão.

| Parâmetro | A RHCP CLN | B RHCP CRN | C RHCP LED |
|---|---:|---:|---:|
| FX1 Gate | OFF | OFF | ON |
| Threshold | nativo inativo | nativo inativo | -80 dB |
| FX2 DS2 (a confirmar no editor) | OFF | OFF | ON |
| Gain / Tone / Level FX2 | nativo inativo | nativo inativo | 0.55 / 52 / 50 |
| AMP Mar8001 | ON | ON | ON |
| Gain | 0.15 | 0.32 | 0.22 |
| Bass | -0.5 dB | -1 dB | -1.5 dB |
| Mid | +0.5 dB | +1.5 dB | +2 dB |
| Treble | +1 dB | +1 dB | +0.5 dB |
| AMP Level | 70 | 62 | 58 |
| CAB Mar96412B | ON | ON | ON |
| Low Cut | 85 Hz | 95 Hz | 105 Hz |
| High Cut | 7.5 kHz | 7.2 kHz | 6.8 kHz |
| CAB Level | 80 | 80 | 80 |
| Volume do preset | 65 | 65 | 65 |

Todos os valores ativos são hipóteses de timbragem. Nativos inativos: Gate ~-61 dB pela conversão linear; FX2 [0.5,0.625,0.453000009] normalizados. Gate Release não está serializado nesse template; não afirmar valor. AMP Gain 0–1, EQ do AMP ±10 dB, cortes CAB 20–500 Hz e 2–20 kHz, Gate -100–0 dB. AMP/CAB Level seguem escala aparente 0–100 do editor, não dB/porcentagem; extremos não confirmados. Cortes codificados logaritmicamente conforme piloto. FX2 DS2 sem parâmetro Turbo documentado.

## Como tocar e ajustar
- A: referência de audição The Zephyr Song, base clara; single braço ou braço+meio. Gate desligado para manter dinâmica. Se saturar demais, reduzir Gain AMP em passos de 0.03; se fino, Bass +0.5 dB por vez.
- B: referência Can't Stop ao vivo; single meio ou braço, ataque firme e abafamento das cordas não tocadas. Leve saturação do AMP ao atacar forte, sem pedal. Se embolar, subir Low Cut em passos de 10 Hz; se limpo demais, Gain AMP +0.03 por vez.
- C: lead rock inspirado na paleta Stadium Arcadium, não reprodução do solo de uma música. Single braço inicialmente; HB ponte como alternativa (reduzir FX2 Gain 0.05 por vez se ficar comprimido). Mais médios para destacar notas, filtro mais fechado para a Party. Se estridente, Tone FX2 -5 ou High Cut -0.5 kHz, um de cada vez. Se Gate cortar cauda, baixar Threshold (mais negativo) ou desligá-lo.
- HB em A/B: testar volume da guitarra reduzido, depois diminuir Gain AMP se necessário. Singles com pouco sinal no C: testar mais Gain FX2 em passos pequenos. Evitar alterar Input Gain global sem avaliar impacto sobre todos os presets.
- Equilíbrio: MASTER e Party baixos antes da importação, mesma frase e captador para comparar A/B/C, compensar volume de preset em passos de 2–3 unidades. Nível igual no arquivo não garante volume percebido igual. Evitar clipping. Conferir nível final também em uso com os captadores recomendados.

## Importação e validação
Backup preservado. Importar um por vez, confirmar posição P20 e nome dos modelos; se os assets já estiverem corretos no aparelho, não reimportar nem sobrescrever slots. Confirmar especificamente FX2 DS2 e a ordem de módulos. Se houver divergência de parâmetros, exportar de volta antes de qualquer ajuste adicional. Salvar e testar persistência.
Gerar: `python tools/generate_bank.py BACKUP.npreset data/banks/rhcp-v0.1.json NOVA_PASTA`.
Arquivos privados contêm somente AMP/IR necessários, byte a byte do backup autorizado do usuário; não colocar no GitHub. Código e dados autorais são separados. Validar ZIP, metadados, CRC e comprimento IR, faixas, cadeia, switches, destinos, asset equality e TLVs preservados. Importação e áudio exigem teste físico.
