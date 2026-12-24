# Arquitetura proposta · Uma sessão de treino compartilhada

**Estado** — Proposta de engenharia para a próxima etapa. Este documento não descreve uma migração já executada.

## Decisão técnica

Manter uma aplicação web modular no navegador. Separar responsabilidades que hoje mudam juntas em `praticlab.js`. A troca de framework por si só manteria o defeito de pontuação se a sessão continuasse a avaliar a nota usando o índice da tela. Um servidor também não resolve a captura local. Considerar serviços remotos quando houver demanda por sincronização entre dispositivos, colaboração ou distribuição de conteúdo que exija controle de acesso.

Uma sessão tem uma fonte de entrada ativa, um relógio, uma revisão do estudo e uma sequência de passagens. A mesma aplicação pode abrir diferentes telas. Cada uma consulta a sessão e envia comandos. A interface pode ser redesenhada sem mudar a regra de avaliação.

## Divisão de responsabilidades

| Parte | Responsabilidade e limite | Ponto de partida |
| --- | --- | --- |
| Conteúdo e teoria | Carregar o objetivo do estudo, calcular alturas, graus, acordes e posições equivalentes. Preservar origem da tablatura e ritmo conhecido ou desconhecido. | `engine.js`, `tab.js`, contrato EI-001, conteúdo da V20 revisado por TM |
| Transporte | Converter posição musical, BPM e repetição em instantes do relógio de áudio. Agendar guia, harmonia e clique. Informar a janela vigente e as anteriores ainda pendentes. | `start` e `pump`, [proposta EI-001](../EI-001/EI-001_Integracao.md) |
| Entrada | Receber blocos do canal escolhido, mensagens MIDI ou toques virtuais. Traduzir os horários de cada origem para a referência comum. Sinalizar descontinuidade. | `devices.js`, `capture.js` experimental |
| Análise | Estimar ataque, frequência, oitava, estabilidade e perda de sinal. Distinguir som contínuo de nova palhetada. Não consultar o alvo da aula. | Comparar o leitor da PL-002 com `guitar.js` da PL-003 |
| Avaliação | Relacionar eventos e alvos, lidar com atrasos e ambiguidade, decidir uma vez e explicar. Receber entradas e devolver dados sem ler elementos da página. | Extrair `input` e `judge` |
| Apresentação | Desenhar pista, braço, dicas e placar com o resultado da mesma avaliação. Exibir leituras provisórias só no diagnóstico. | `track`, `board`, `refresh`, `flash` |
| Sessão e armazenamento | Preservar exercício, trecho, andamento, passagem, posição de pausa e referência opcional de timbre. Validar e versionar os dados locais. | `setup`, `route`, `remember`, `read`, `save` |

A V20 é fonte de conteúdo, casos de teste e recursos musicais. Reintroduzir por partes os cálculos de acordes, CAGED e acompanhamento, depois de conferir grafia, partida conjunta e créditos. Não colocar duas rotinas de reprodução ativas. O Tirador de Solo deve preservar o texto e a origem dos números. Em `5b7`, sinalizar uma técnica a revisar antes de transformar o destino do bend em outro ataque.

## Acordo de dados para EI-01, SD-01 e TM-01

Estender o [modelo musical existente](../EI-001/EI-001_Eventos.json). Manter cordas 1 a 6 na fronteira do modelo e converter uma única vez os índices internos 0 a 5. Tempos musicais continuam em semínimas. Para comparar captura e transporte, usar segundos no relógio do contexto de áudio. Uma grade sugerida não autoriza avaliar ritmo.

| Registro proposto | Campos mínimos | Regra |
| --- | --- | --- |
| Alvo | Estudo e revisão, passagem, evento, início e fim, alturas aceitas, grafia, função, regra de oitava, ritmo confirmado | Mesmo evento em outra volta recebe outra passagem. Os intervalos incluem o início e excluem o fim. |
| Entrada observada | Sessão, geração, origem, ID do ataque, instante estimado e incerteza, instante de confirmação, altura opcional, nível, qualidade e lacunas | MIDI e toque dispensam inferência acústica. Corda e casa só vêm da escolha explícita ou de fonte que as codifique. |
| Decisão | Sessão, passagem, alvo, ataque quando houver, resultado de altura, estado do tempo, motivo, efeito no placar | O mesmo ataque não altera o placar duas vezes. Descartes técnicos têm motivo e não geram erro musical. |

**Caso decisivo.** O aluno começa o Lá2 antes da troca para Dó3. A análise confirma a altura depois da troca. Se o intervalo de incerteza do ataque ficou inteiro na janela do Lá, avaliar o Lá. Se atravessou a fronteira sem evidência suficiente, sinalizar inconclusivo. Em ambos os casos, manter disponível a tentativa de Dó. Encerrar uma janela só após o prazo de confirmação medido para a rota. Não escolher o alvo que daria mais pontos.

## Operação e recuperação

- A reprodução visual consulta o transporte. Um quadro perdido não desloca o gabarito. Medir filas, descarte de blocos e tempo de análise antes de mover processamento pesado para outro contexto de execução.
- Pausa, salto, reconexão e mudança de canal invalidam a geração anterior. Preservar posição na pausa e descartar leituras antigas. Abrir o catálogo pausa a sessão. Voltar recupera o ponto sem iniciar áudio ou captura automaticamente.
- Se houver sinal inconclusivo, fila perdida ou retorno da guia confirmado, manter a exploração manual disponível e suspender a avaliação afetada. O modo livre espera o usuário. Em Evoluir, oferecer nova tentativa do trecho afetado.
- Armazenar somente o necessário no aparelho. Separar o último estudo salvo do registro técnico temporário. Informar falha de gravação e permitir limpeza. Não enviar áudio, nomes de dispositivos, material pessoal ou tablaturas ao Git. Testar migração em cópia com retorno ao formato antigo.
- Gerar a distribuição em diretório vazio, com arquivos permitidos explicitamente, revisão de origem e comparação do resultado. Manter o pacote anterior reproduzível. A branch de direção registra decisões. Experimentos e implementação permanecem isolados até revisão.

## Ordem de migração

Primeiro registrar a decisão atual e executar a futura avaliação em paralelo, sem efeito visível. Depois integrar Aprender em um exercício, sob opção reversível. Liberar Evoluir somente ao demonstrar que a troca de alvo não consome a tentativa seguinte. Por fim reutilizar a mesma sessão em desafio, tablatura e recuperação pelo catálogo. Cada etapa volta ao caminho anterior sem apagar preferências ou estudos.
