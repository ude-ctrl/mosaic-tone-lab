# Braço Livre · Direção Executiva · 23/12/2026

**Primeira rodada · Diagnóstico parcial · Referência V20 em 2a27969**

A prioridade da V21 é fazer o aluno ouvir a nota no tempo certo e ler a altura correta. O player de tablaturas segue no escopo. Podemos especificar sua integração enquanto a Engenharia investiga os dois defeitos. A referência V20 permanece preservada.

## Material recebido

| Frente | Evidência | Parecer da Direção |
| --- | --- | --- |
| TM-001 | [Parecer](../TM-001/TM-001_Parecer.md) e [28 casos](../TM-001/TM-001_Casos.json) | Diagnóstico musical recebido. Há 13 achados atuais, sendo 1 P0, 9 P1 e 3 P2. A aula BL-001 tem as quatro terças corretas. A ergonomia ainda requer instrumento. |
| SD-001 | [Parecer](../SD-001/SD-001_Parecer.md) e [protocolo](../SD-001/SD-001_Protocolo.md) | Diagnóstico técnico parcial. A inteligibilidade da melodia com a banda precisa de escuta em navegador. |
| Ensaios complementares | [Parecer adicional](../SD-001/SD-001_Parecer_Ensaios.md) e [protocolo de ensaios](../SD-001/SD-001_Protocolo_Ensaios.md) | Produzidos na conversa de Engenharia durante uma atribuição inicial de áudio. Manter como evidência auxiliar de SD e contar os achados coincidentes uma única vez. |
| EI-001 | [Missão de Engenharia](../Braco_Livre_EI01_Contexto_v1.0.md) | Ainda faltam o plano de integração, o exemplo de eventos e os testes de importação e transporte. |

Os arquivos de texto foram adaptados para remover a identificação pessoal no repositório público. Os pacotes de bancada e as comparações de áudio citadas nos protocolos permanecem nos arquivos de trabalho. Esta consolidação inclui os pareceres, os protocolos, a matriz musical e a reprodução dos dois P0 pela Direção.

## O que reproduzimos

Em `braco-livre/`, execute `node tests.cjs` e `node DE-01/reproduzir-p0.cjs`. O primeiro conjunto continua passando com 336 acordes e 2.412 percursos. Ele verifica alturas sem a grafia das oitavas e não exercita a partida conjunta. O segundo caracteriza os dois defeitos conhecidos da V20. Seu sucesso significa que eles foram reproduzidos. Consulte o [script](reproduzir-p0.cjs) e os [resultados](resultado-p0-v20.json).

### P0 · Partida conjunta

Com “Tudo”, BPM vinculado, clique de escala ativo, balada e transporte parado, o motor agenda o acorde no primeiro tempo e pede o próximo tempo para a escala. O clique inicial também fica de fora.

| BPM | Base em ms | Escala e clique em ms | Atraso em ms |
| --- | --- | --- | --- |
| 60 | 60 | 1.060 | 1.000 |
| 100 | 60 | 660 | 600 |
| 200 | 60 | 360 | 300 |

São instantes agendados em relógio simulado. A medição não inclui alto-falantes, latência de hardware ou avaliação humana.

**Aceite para a candidata** — Na partida conjunta, preparar os canais antes de agendar o primeiro evento. Para a balada usada no teste, exigir o mesmo instante inicial para acorde, primeira nota e um único clique acentuado. Preservar a entrada no próximo tempo quando a base já estiver tocando. Verificar os três BPM, pausa, retomada, troca de velocidade, reprodução isolada, BPM independente e recuperação após atraso do navegador.

### P0 · Oitava escrita

Em Mi♭ menor natural, com piano em bloco e tríade de Dó♭ no sexto grau, o inspetor escreve Cb3 – Gb4 – Cb4 – Eb5. O correto é Cb4 – Gb4 – Cb5 – Eb5. MIDI 59 pode ser escrito Si3 ou Dó♭4. O número da oitava depende da grafia escolhida.

**Aceite para a candidata** — Corrigir a identificação das oitavas das vozes e do baixo mantendo os eventos MIDI. No inventário de TM, conferir os 61 rótulos de vozes em 42 configurações e os 12 casos de baixo separadamente. Reexecutar as 672 configurações de vozes e as 336 descrições de baixo. Incluir testes de fronteira para Si♯ e Dó♭.

## Encaminhamento a EI-01 · Completar EI-001

Assuma exclusivamente a Engenharia do Braço Livre. Retome a missão EI-001 a partir desta consolidação e do contexto de Engenharia. Aproveite TM e SD sem repetir as auditorias. Entregue na pasta `braco-livre/EI-001/` os seguintes itens.

1. **EI-001_Integracao.md** — Localize as causas dos dois P0. Descreva como corrigir a partida conjunta e a grafia preservando os demais modos. Mapeie o relógio compartilhado, o cursor, o braço e a conservação do histórico por música.
2. **EI-001_Eventos.json** — Modele a BL-001 e um bloco sem ritmo conhecido. Guarde a corda, a casa e o texto de origem. Separe duração musical de duração audível. Sinalize explicitamente o ritmo aproximado.
3. **EI-001_Testes.md e testes executáveis** — Registre o comportamento atual e o esperado. Cubra os P0, tabs sem título, cifras C7M e Bm7(b5), casas com dois dígitos e eventos simultâneos. Inclua o ensaio A–B dos compassos 2 e 3 a 60 BPM, oito segundos por volta, seguido de 62, 64, 66 e 66 BPM e saída para o quarto compasso.

Use cópias isoladas para contraprovas. Preserve o diagnóstico da V20 e crie testes de aceite separados para a candidata. Informe o SHA, os arquivos, a cobertura efetiva e as pendências à Direção. A ordem cobre diagnóstico, especificação e ensaios. A integração da V21 e o deploy permanecem pendentes.

## Próxima revisão da Direção

- **Primeiro** — Conferir o retorno de EI e a eliminação dos dois P0 em cópia experimental.
- **Em seguida** — Separar digitação simultânea de acorde e percurso melódico, padronizar a grafia e separar avisos harmônicos do controle de BPM. Preservar as cifras e as tablaturas sem título na importação.
- **Piloto** — Testar C → G → Am → F em CAGED, forma A, camada escala. Ouvir Mi → Si → Dó → Lá no primeiro tempo. Comparar a mixagem original com a base reduzida. A sustentação e o equilíbrio finais dependem de escuta. O player A–B permanece requisito de desenvolvimento.
