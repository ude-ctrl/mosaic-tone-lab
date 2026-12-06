# Classic/Southern Rock — banco P21 v0.1

Status: candidato estruturalmente validado, importação e avaliação sonora pendentes. Destinos P21A/B/C (60/61/62 no manifesto), ausentes no backup de referência; confirmar no aparelho. Perfil HSS, E Standard, Party; AMP/CAB ligados. Não pressupor resposta plana.

## Evidências e tradução
| Referência | Rig documentado | Aproximação Mosaic e diferença |
|---|---|---|
| Lynyrd Skynyrd — Sweet Home Alabama | Ed King relata Stratocaster 1972 com captadores de baixa saída, Marshall 50 W elevado, eventualmente pouco reverb. | Mar8001 (JCM800 1) + Mar96412B (1960B 4x12 B); captura de outro Marshall, não reproduz exatamente o amp de King. Ganho reduzido, single e ataque claro. |
| Steppenwolf — Born to Be Wild | Michael Monarch relata Fender Esquire e Fender Concert Amp 4x10 levado à saturação, sem precisar de efeitos; há incerteza retrospectiva sobre alguns detalhes do equipamento. | Fd59Bm (Bassman) + Fd59BM410; mesma configuração geral 4x10, circuito e voicing diferentes do Concert. Saturação de amp, sem fuzz/pedal adicionais. |
| Lynyrd Skynyrd — linguagem de leads | Gary Rossington descreve Les Paul, Peavey Mace e Marshalls; pré alto, volume da guitarra mais baixo para base, aberto para solos. | Mar8001 + Mar412A (Marshall V30 4x12); não existe Mace equivalente exato no manual. Aproximação dinâmica de amp britânico com médios e sustain. Não atribuir a Rossington o solo específico de Free Bird. |

[PESQUISA] Fontes primárias de entrevista:
- https://guitar-muse.com/lynyrd-skynyrds-ed-king-sweet-home-alabama-8150
- https://www.michaelmonarch.com/interviews/
- https://www.guitarworld.com/artists/guitarists/steppenwolf-guitarist-that-defined-the-bands-career
- https://www.michaelmonarch.com/message-board/ (incerteza retrospectiva sobre a gravação)
- https://www.premierguitar.com/artists/lynyrd-skynyrds-gary-rossington-simple-man-big-tone

[MANUAL] Mosaic User Manual, FX1, FX2, AMP, CAB, REV. [HIPÓTESE] parâmetros abaixo são escolhas iniciais, não settings reais dos artistas.

## Configuração
Cadeia comprovada FX1 → EQ → FX2 → AMP → CAB → DEL → MOD → REV.
| Parâmetro | SKY CLN | WOLF CRN | SKY LEAD |
|---|---:|---:|---:|
| FX1 Gate | OFF | OFF | OFF |
| Threshold armazenado | -80 dB | -80 dB | -80 dB |
| EQ | OFF | OFF | OFF |
| FX2 scream | OFF | OFF | OFF |
| Gain/Tone/Level armazenados | 0.00 / 61 / 100 | 0.00 / 61 / 100 | 0.00 / 61 / 100 |
| AMP | Mar8001 (10) | Fd59Bm (5) | Mar8001 (10) |
| Gain | 0.20 | 0.74 | 0.68 |
| Bass | -0.5 dB | -0.5 dB | -0.5 dB |
| Mid | +0.8 dB | +1.5 dB | +2 dB |
| Treble | +1.5 dB | +0.5 dB | +0.8 dB |
| Level | 70 | 58 | 55 |
| CAB | Mar96412B (11) | Fd59BM410 (6) | Mar412A (8) |
| Low Cut | 85 Hz | 95 Hz | 95 Hz |
| High Cut | 8 kHz | 7.2 kHz | 7 kHz |
| Level | 80 | 80 | 80 |
| DEL | OFF | OFF | OFF |
| MOD | OFF | OFF | OFF |
| REV | room nativo ON | OFF | room nativo ON |
| Preset Volume | 65 | 65 | 65 |

FX1/EQ/FX2 desativados para preservar dinâmica e saturação do amp. CAB ativo para Party, cortes conservadores. DEL/MOD desligados para evitar mascarar ataque. Room nativo ComWarm (slot 28, variant 0) é copiado intacto em A/C, seco B para referência do amp cranked. Manual Room Decay 0.5–12 s, Pre Delay 0–80 ms, Tone/Mod/Mix 0–100; params normalizados [0.074,0.064,0.377,0.093,0.158,1.0]; sexto campo e conversões exatas ainda não confirmados. Não atribuir nomes ou unidades inventados. Inativos DEL variant0 [0.158,0.264,0.5,0.476,0.8]; MOD variant0 [0.5,0.5,0.8]; EQ variant0 [0.5,0.5,0.467,0.611,0.59,0.505,0.5,0.5,0.5,0.5]; REV B variant6 [0.55,0.75,0.4,0.26,0.5,1.0]. Valores arredondados apenas para documentação; arquivo mantém float nativo. Gate Release 50 ms observado no teste antigo, não armazenado explicitamente no template; Level AMP/CAB escala inferida 0–100, manual divergente/omisso; confirmar na interface.

## Audição / ajustes
A single meio ou braço+meio; HB se necessário, volume guitarra 7–8 e Gain AMP 0.15. Se fino, Bass +0.5 dB ou Low Cut 75 Hz; se áspero High Cut 7 kHz. B preferir single meio para aproximação Esquire; HB ponte com volume reduzido para obter corpo. Se excessivo Gain 0.62; se não satura, testar 0.85 (controlar volume), só depois considerar drive. C HB ponte, volume 5–7 para base, aberto para lead; se single e faltar sustain, Gain 0.74. Se embolado, Low Cut 115 Hz ou Gain 0.60; se escuro subir High Cut 7.5 kHz; se chiado usar Gate apenas quando necessário. Comparar mesma frase e ajustar preset Volume; todos 65 não garantem volume percebido idêntico. Começar com Master/saída baixos. Importar individualmente e escolher slots livres, preservar AMP/IR já presentes; conferir editor e SAVE.

## Validação e reprodução
Gerador local offline: python tools/generate_bank.py BACKUP.npreset data/banks/classic-southern-v0.1.json NOVA_PASTA
Verificados ZIP/schema/versões/slots, assets idênticos ao backup, CRC/length IR, valores normalizados 0–1, parâmetros inativos/TLVs preservados, Room nativo intacto. Sem firmware, USB ou distribuição dos assets proprietários. Regressão RHCP executada; nenhum resultado auditivo presumido.
