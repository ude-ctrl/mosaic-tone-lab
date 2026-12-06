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
