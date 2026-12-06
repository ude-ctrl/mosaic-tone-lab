# Reinício metodológico — calibração multiuso (06/12/2026)

O usuário sinalizou que os resultados sonoros não alcançaram o ideal e solicitou priorizar timbres multiuso antes de bancos pessoais/de artistas. Não apagar lotes existentes, não presumir aprovação. Pausar a produção temática até estabelecermos uma base auditiva. Formato de arquivo já foi comprovado, mas isso não valida timbre.

## Controle nativo
Os backups do usuário contêm referências para testar diretamente no instrumento, sem importar novos arquivos:
| Papel | Nome no backup | AMP | CAB | Gain AMP normalizado |
|---|---|---|---|---:|
| Clean | ComWarm | Fd65Dk | FdTR212 | 0.50 |
| Crunch | Pop OD | Fd59Bm | Fd59BM410 | 0.578 |
| Distorção rock | ClassRhy | MarDSL2 | Mar412A | 1.0 |
| High gain opcional | FF DST | MesR2 | Mes412A | 0.70 |

Esses presets são controles de comparação, não propostas sonoras aprovadas. Não interpretar a escala Gain como equivalente entre modelos. Não copiar ajustes de um Marshall real para um capture como se tivessem a mesma resposta.

## Protocolo
1. HSS E Standard com saída Party; conferir AMP e CAB ligados e usar entrada apropriada da caixa, equalização da caixa neutra se disponível, evitar reforço artificial de graves quando possível. Não alterar ajustes globais sem necessidade. Começar volume baixo.
2. Tocar uma mesma frase/trecho, comparar volumes percebidos e variar captador de forma controlada: clean single braço/meio, outros HB ponte. Escutar controles nativos sem editar.
3. Registrar o que agrada e o principal defeito de cada controle (magro, abafado, áspero, sem dinâmica, ganho insuficiente/excessivo, etc.). Se mesmo controles nativos soarem ruins, diagnosticar ambiente de saída e ajustes globais antes de novos timbres. Gravação opcional em mesmas condições ajuda a comparar; nenhuma hipótese de medição sem dados.
4. Derivar o primeiro banco multiuso a partir do controle mais próximo, preservando captura, cadeia e valores nativos como ponto de partida. Alterar 1–2 variáveis por revisão e comparar com o controle, com volume percebido nivelado. Isolar AMP/CAB, ganho, EQ e efeitos. Registrar hipóteses e evidências.
5. Aprovar primeiro clean, crunch e distorção rock. Expandir para high gain/lead/efeitos e só então retomar famílias de artistas e bancos pessoais. Guardar toda versão e feedback no Git; os binários privados permanecem protegidos.

Não usar números físicos em nomes de lotes. Não emitir nova proposta arbitrária antes da resposta de referência. Objetivo é convergir por teste, não acumular presets tecnicamente válidos e sonoramente desconhecidos.


## SD-001 — checkpoint de sound design (06/12/2026)

**Estado:** calibração documental concluída; referência auditiva pendente. A equipe SD trabalha somente com timbres. O acervo anterior permanece intacto. O escopo atual inclui Clean, Clean Ambient, Edge of Breakup, Creamy Overdrive, Classic Crunch, Hard Rock, High Gain e Lead (sem posições físicas vinculadas). FF DST deixa de ser opcional nesta calibração.

### Evidências e fragilidades
- Conferidos os dez ZIPs nativos: íntegros e manifestos equivalentes após remover somente a data de exportação; não são dez medições independentes.
- [OBSERVADO] ComWarm tem FX1 e FX2 desativados, AMP/CAB e REV ativos. Pop OD usa scream, AMP/CAB, DEL e REV; EQ desativado. ClassRhy utiliza FX1 auto gate (variant 1 sem parâmetros, consistente com manual), AMP/CAB; FX2 e ambiências desativados. FF DST usa FX1 gate, scream, AMP/CAB, DEL, REV e EQ; inclui campos opacos adicionais que não devem ser interpretados ou editados sem evidência.
- [OBSERVADO + CONVERSÃO INFERIDA] O piloto Clean usa o mesmo par AMP/CAB de ComWarm, mas reduz substancialmente ganho/nível de AMP, brilho e volume de preset, além de retirar ambiência. O Crunch piloto muda o modelo AMP em relação a ClassRhy, usa outro gate e reduz o ganho. Heavy usa o par AMP/CAB de FF DST, mas aplica cortes CAB muito mais estreitos e reduz níveis, retira EQ e ambiência. São diferenças de projeto, não defeitos auditivos comprovados.
- [HIPÓTESE] O modelo e seu ganho precisam ser calibrados empiricamente; reduções simultâneas de ganho, nível e largura de banda podem contribuir para sensação de som pequeno/abafado, mas a cadeia de saída e a execução podem produzir sensações semelhantes. Não “corrigir” por intuição antes do A/B.
- [OBSERVADO] O gerador piloto preserva extraTlvs do template GunsNRos mesmo ao trocar AMP/CAB; o significado dos bytes permanece desconhecido. Não atribuir falha ao campo sem teste de ida e volta no editor. Preferir edição/derivação de cada controle correspondente, conservando campos desconhecidos e evitando recriar valores não validados.
- [MANUAL] Input Gain global tem faixa -20 a +20 dB, independente do volume final. Saída analógica principal mono. Guardar a configuração vigente antes do teste; não equiparar Party a FRFR. O manual original diverge do editor observado em parâmetros adicionais e escala de Level.
- [PESQUISA] https://www.livtramusic.com/downloads — notas de versão confirmam mudanças em parâmetros/exibição (1.3.2) e compatibilidade com firmware Mosaic 1.2 (1.3.5); não provam a versão instalada.

### Teste SD-001-A (sem importação, sem salvar alterações)
1. HSS E Standard, cabo e saída Party atuais, AMP/CAB ativos, começar com master da Mosaic e volume da caixa baixos; evitar picos. Manter os globais existentes (anotar Input Gain) e a EQ da caixa constante.
2. ComWarm: single do braço, acorde aberto/arpejo, ataque leve/forte, nota sustentada. Avaliar limpeza/corpo/dinâmica.
3. Pop OD: HB ponte; riff/acorde, palhetada leve/forte, frase de notas simples. Avaliar saturação/definição.
4. ClassRhy: HB ponte; power chords, riff e bend sustentado. Avaliar corpo e caráter do drive.
5. FF DST: HB ponte; palm mutes na sexta corda, acordes e notas longas. Avaliar grave, definição, ruído e sustentação.
6. Nivelar volume percebido apenas pelo volume final do preset em edição temporária (se necessário), não pelo ganho do AMP. Registrar diferenças de volume; manter ajustes globais e caixa iguais. Repetir com a mesma frase na comparação de um controle com sua futura variante. Não sobrescrever nativos.
7. Feedback enxuto por controle: nota 0–10, o que agrada e maior defeito. Se possível, enviar trecho gravado em condições constantes; áudio USB avalia o sinal digital, não substitui a escuta da caixa Party. Sem áudio, usar relato do usuário sem alegar audição ou medição.
8. Só após retorno escolher o primeiro controle a refinar. Comparar original com uma variação de 1 fator dominante (ex.: ganho, filtro ou ambiência); não mexer em outros blocos e nivelar volume percebido. Depois de aprovação explícita, versionar e expandir para os derivados. Não publicar backups, modelos, IRs ou presets nativos.

**Próximo passo:** obter os quatro relatos; nenhuma criação de novos .npreset nesta etapa. Oito timbres planejados; nenhum novo timbre sonoramente aprovado.