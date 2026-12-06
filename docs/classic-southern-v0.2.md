# Classic/Southern Rock — revisão v0.2 (SKY LEAD)

O usuário relatou que os solos de Lynyrd Skynyrd precisam de timbre mais encorpado e rasgado. Revisão limitada a SKY LEAD, SKY CLN e WOLF CRN permanecem idênticos à v0.1. A receita v0.1 fica preservada. Não há aprovação auditiva da v0.2.

## Referências
- [PESQUISA] Guitar World identifica Allen Collins tocando o solo de estúdio de Free Bird em uma Gibson Explorer, com Rossington na base e slide: https://www.guitarworld.com/artists/hear-allen-collins-isolated-guitar-solo-lynyrd-skynyrds-free-bird
- [PESQUISA] Rossington relata Peavey Mace e Marshall antigo, preferindo saturação do amp e poucos pedais: https://www.guitarworld.com/features/interview-lynyrd-skynyrds-gary-rossington-discusses-last-dyin-breed ; https://www.premierguitar.com/artists/lynyrd-skynyrds-gary-rossington-simple-man-big-tone
- [MANUAL] MarDSL2 = Marshall DSL50 preamp tone 2; Mar412A = Marshall V30 4x12. Mace não consta como modelo específico. [HIPÓTESE] DSL2 é aproximação de caráter britânico saturado, não réplica do equipamento de Collins.
- [HIPÓTESE] Aumentar saturação, corpo e médios; preservar ataque e reduzir restrição do high cut, sem ligar pedal ou gate desnecessariamente.

| Parâmetro | v0.1 | v0.2 |
|---|---:|---:|
| AMP | Mar8001 | MarDSL2 |
| Gain | 0.68 | 0.80 |
| Bass | -0.5 dB | +0.5 dB |
| Mid | +2 dB | +3 dB |
| Treble | +0.8 dB | +1.3 dB |
| Level | 55 | 50 |
| CAB | Mar412A | Mar412A |
| Low Cut | 95 Hz | 90 Hz |
| High Cut | 7 kHz | 7.4 kHz |
| CAB Level | 80 | 80 |
| REV | Room nativo | Room nativo |
| Preset Volume | 65 | 65 |

FX1 Gate, EQ, FX2 scream, DEL e MOD continuam OFF. Valores nativos inativos preservados; Room copiado intacto, conversões dos campos adicionais não confirmadas. AMP/CAB Level seguem escala inferida do editor. Cadeia FX1 → EQ → FX2 → AMP → CAB → DEL → MOD → REV. Sem Presence ou Master no AMP.

Use HB ponte. Se embolar, aumentar Low Cut para 105 Hz ou reduzir Gain a 0.72, uma mudança de cada vez; se áspero, reduzir High Cut para 6.8 kHz; se magro, aumentar Bass a +1 dB. Compare volume percebido, não o número. Importar para qualquer posição livre de sua escolha, sem impor numeração de banco; o slot do manifesto é apenas posição de origem para remapeamento no ToneCommand.

Validação: gerador atual reproduziu três receitas; manifestos dos timbres A/B (preset e modelos) idênticos aos anteriores, lead só alterou AMP/CAB e seus parâmetros; TLVs, cadeia e demais slots intactos; assets iguais aos backups, CRC/length do IR e ZIP verificados. Importação e som da revisão pendentes. Receita em data/banks/classic-southern-v0.2.json. A/B anteriores continuam válidos como candidatos, sem nova entrega necessária.
