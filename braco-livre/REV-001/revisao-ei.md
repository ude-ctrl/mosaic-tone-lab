# EI-01 · Revisão de arquitetura do PraticLab

23/12/2026 · Parecer à Direção · Sem alteração de código ou publicação

**Recomendação.** Manter a pista e o site privado. A prioridade é garantir que cada tentativa possa ser rastreada da palhetada até a decisão mostrada ao músico. O risco está na mistura de captura, relógio, pontuação e tela. Uma aplicação web modular, executada localmente no navegador, atende à etapa atual.

## Evidência e riscos

Examinei a distribuição PL-002 (revisão do site `76cf5c3`, fonte `9f891d0`), a experiência PL-003 (`09757cb`), o contrato EI-001 e a proposta de unificação. Os caminhos de código abaixo são relativos à pasta do PraticLab de cada revisão.

| Prioridade | Observação | Consequência |
| --- | --- | --- |
| P0 | Em PL-002, `devices.js` entrega estimativas de cada quadro a `meter`. Tanto `meter` quanto `praticlab.js → judge` escrevem em `actual`. | A leitura provisória pode apagar o resultado da tentativa. PL-003 separa os dois caminhos de áudio. |
| P0 | Em PL-003, `capture.js` transmite o instante final do bloco. Em `devices.js → accept`, chega à sessão apenas `result.event.midi`. Em ambas as versões, `start` atualiza o índice num temporizador de interface e `input` consome a primeira resposta em Evoluir. | Uma leitura correta pode ser avaliada contra a nota seguinte. |
| P0 para validação | Em PL-003, a análise ainda ocorre na linha principal. `capture.port.onmessage` pula chamadas de análise quando o atraso alcança 140 ms. O transporte usa `judge(null)` se falta resposta. | Uma interrupção técnica pode virar erro atribuído ao músico. Medir descartes e suspender a avaliação do intervalo afetado. |
| P1 | `route` chama `setup` ao retornar do catálogo, zerando posição e contagem. `save` silencia falhas de gravação. | O percurso de retomada previsto em DE-01 não está assegurado. |

**Contraprova de fronteira.** Reexecutei `PL-003/cadeia.cjs` com sucesso. Em uma variação somente em memória, usei a mesma bancada a 48 kHz, fechei o painel e injetei 200 ms de silêncio. Em Evoluir, com execução ativa, injetei 30 ms de Lá2 no alvo Lá2. Ainda havia zero tentativas. Mudei manualmente o índice para Dó3, liberei a tentativa seguinte e mantive o Lá2 por 120 ms. Resultado observado no segundo alvo — Lá2 reconhecido, uma tentativa, zero acertos e `run.hit=true`. O teste isola a troca de índice. Não mede latência física nem estabelece a causa das notas aleatórias relatadas.

Para reproduzir com Node.js 24, execute `node contraprova-ei.cjs /caminho/para/braco-livre` a partir desta pasta, apontando para PL-003 em `09757cb`. O controle sem troca registra um acerto. O teste caracteriza a falha conhecida. O aceite futuro deve exigir que o ataque anterior preserve a tentativa seguinte.

## Arquitetura mínima proposta

1. **Domínio musical.** Preservar `Lab.exercise`, `Tabs.parse` e o contrato [EI-001](../EI-001/EI-001_Eventos.json). Cada alvo recebe identidade de estudo, revisão, passagem e passo. Ritmo desconhecido continua explícito. A posição sugerida permanece separada da altura observada.
2. **Captura e análise.** Adaptadores distintos para áudio, MIDI e toque. Cada evento informa versão, sessão, origem, identificador do ataque, instante estimado do ataque, instante de confirmação, altura e qualidade quando disponível. Converter tempos para a mesma referência do áudio. Indicar incerteza e lacunas. O detector trabalha sem conhecer a resposta esperada.
3. **Transporte e avaliação.** O transporte abre janelas identificadas. Uma função independente da tela associa o ataque à janela, deduplica e devolve decisão e motivo. Aguardar confirmações por prazo limitado e medido. Evidência ambígua gera tentativa inconclusiva, sem penalidade. Eventos de sessões canceladas são inválidos.
4. **Interface e persistência.** Pista, braço e placar recebem a mesma decisão. Manter leitura instantânea no diagnóstico. Guardar sessão pausada com versão de esquema. Avisar falhas de gravação. Instrumentação local opcional, sem áudio bruto ou identificadores de dispositivo.

## Migração e reversão

- **Primeiro**, fixar as duas revisões e automatizar a contraprova, os casos de silêncio, retorno da guia, repetição, mudança de canal e reconexão. Rodar a nova avaliação em paralelo, sem interferir no placar.
- **Depois**, migrar Aprender e então Evoluir. Testar sob carga, mudanças de BPM, pausa, repetição e troca de trecho. Exigir zero tentativas duplicadas, zero eventos antigos consumidos e zero penalidades por falha técnica na série controlada. Confirmar em hardware conforme PL-003.
- **Para cada candidata**, gerar a distribuição em pasta vazia, registrar revisão da fonte, versão dos contratos, resultados e artefato implantável. Preservar a distribuição anterior para reversão sem apagar estudos. Adiar serviços remotos, contas, migração de framework e pontuação rítmica até haver necessidade demonstrada.
