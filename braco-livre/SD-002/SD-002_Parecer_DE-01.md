# SD-002 · Parecer à Direção Executiva sobre o PraticLab 0.1

**De** — SD-01 · Chefia de Sound Design e Áudio  
**Para** — DE-01 · Direção Executiva  
**Data** — 23 de dezembro de 2026  
**Referência** — PL-001, revisão [7e6afd7](https://github.com/ude-ctrl/mosaic-tone-lab/commit/7e6afd71db80f6e35296f4723062d723df9509b1) e cópia portátil correspondente  
**Decisão recomendada** — Manter a 0.1 como bancada experimental. Suspender o aceite de áudio para lançamento até a correção da resposta ao instrumento e a validação com músico.

## À Direção

Diretoria, o principal erro foi avaliar a prontidão pelos componentes que funcionaram isoladamente. O músico avalia uma sequência simples. Ele ouve a referência, toca a nota e espera que o estúdio responda. Na versão entregue, consegui fazer o detector reconhecer uma nota correta e o exercício ignorá-la até o fim da tentativa. Esse é o primeiro problema que a próxima versão precisa resolver.

A Direção acertou ao separar um experimento de captura, preservar a V20 e declarar pendente o teste físico. O problema foi apresentar esse recorte como principal experiência de prática antes de demonstrar uma aula completa com guitarra. Minha recomendação é manter a nova entrada de áudio e MIDI, recuperar os recursos musicais úteis da V20 e validar uma única aula do começo ao fim antes de ampliar o catálogo.

### Uma correção ao meu parecer anterior

Ao avaliar a cópia portátil, dei a entender que o projeto havia perdido o trabalho da V20. A verificação do repositório corrige essa impressão. A V20 permanece preservada. Existe uma página do PraticLab ligada ao catálogo na branch de desenvolvimento, com arquivos separados. O HTML entregue reúne os mesmos dois scripts do estúdio para teste local. A decisão que questiono é manter um motor simplificado na experiência principal sem demonstrar como o acompanhamento, o timbre e a captura voltarão a funcionar juntos.

## 1. Onde a condução precisa mudar

| Decisão observada | Consequência para quem toca | Encaminhamento solicitado |
| --- | --- | --- |
| Considerar o primeiro reconhecimento de uma nota isolada como principal evidência de resposta | O medidor pode indicar a nota certa e a sequência continuar parada. | Acompanhar cada ataque desde a entrada até a decisão do exercício e o retorno na tela. |
| Suprimir o acompanhamento das terças sempre que a fonte é áudio | O guitarrista perde a referência harmônica justamente no exercício que ensina a ouvi-la. | Separar entrada e saída. Oferecer teste de vazamento com fones e um modo explícito de prática sem base. |
| Usar a mesma regra de rejeição de som de referência para qualquer entrada de áudio | Uma resposta rápida por interface direta pode ser descartada mesmo com sinal isolado. | Calibrar por rota. Se uma fase exigir espera, indicar claramente quando tocar e preparar a captura para a próxima resposta. |
| Usar a primeira resposta do intervalo como medida de evolução | Um acerto perto do fim do compasso recebe o mesmo crédito de altura que um ataque perto do início. Uma leitura errada pode consumir a tentativa. | Mostrar altura e ritmo separadamente. Adiar nota rítmica até calibrar a latência. Diferenciar sinal inconclusivo, silêncio e erro musical. |
| Oferecer demonstração por osciladores e exibir nomes de timbres do catálogo no mesmo fluxo | O músico pode esperar que o som de referência reproduza o timbre selecionado. | Identificar o som de demonstração e o preset sugerido separadamente. Priorizar uma guia limpa amostrada e uma base regulável. |

A [documentação do PL-001](../PL-001/README.md) já reconhece várias dessas limitações. A falha de gestão seria tratá-las como detalhes para depois do lançamento. Duas atingem diretamente a promessa de estudar com a guitarra conectada.

## 2. O que reproduzi

**P0** indica bloqueio do fluxo pedagógico indicado. **P1** indica prejuízo relevante com alternativa. São prioridades propostas por SD-01. A avaliação usa a versão identificada acima.

### SD-02.1 · P0 · A nota aparece no detector e desaparece antes do exercício

No modo de estudo, ouvir a nota de referência aciona um bloqueio de 850 ms. O rastreador registra a altura como emitida antes de o aplicativo conferir esse bloqueio. Se o aluno sustentar a mesma nota, o exercício pode continuar sem recebê-la quando a janela termina.

| Ensaio com Lá2 de 110 Hz | Evento estável | Eventos entregues ao exercício |
| --- | ---: | ---: |
| Sem guia, sinal a partir de 300 ms | 420 ms | 1 |
| Com guia em 0 ms, mesmo sinal a partir de 300 ms | 420 ms | 0 até 1.500 ms |
| Com guia em 0 ms, sinal a partir de 900 ms | 1.020 ms | 1 |

Os tempos são da simulação. A guia foi acionada logicamente, sem vazar áudio para o detector. A diferença de 120 ms entre o início sintético e a emissão neste cenário não mede a latência física da MOSAIC. A falha ficou reproduzida no código. A causa exata da experiência relatada pelo fundador ainda depende de observação no equipamento.

**Solicitação à EI-01** — Separar emissão do detector e confirmação de recebimento pelo exercício. Na interface isolada, testar o reconhecimento durante a referência. Em microfone com vazamento, abrir uma fase de resposta visível com o detector corretamente rearmado. Evitar simplesmente liberar todos os sons, pois a guia poderia pontuar sozinha. Aplicar o mesmo cuidado depois de avançar, voltar e selecionar um passo.

**Aceite** — A guia sozinha não pontua. Uma resposta válida com entrada isolada chega exatamente uma vez. Nenhum ataque válido é descartado silenciosamente dentro da fase anunciada como ativa.

### SD-02.2 · P0 para a aula de terças · A harmonia desaparece com a guitarra conectada

Na primeira troca do modo Evoluir, a simulação com MIDI agendou Dó3, Sol3 e Dó4 como base. Com a fonte de áudio, foram zero vozes de acompanhamento. A condição afeta especificamente o exercício de terças. O metrônomo pode continuar. As três vozes formam uma fundamental, uma quinta e uma oitava, sem a terça que o aluno deve completar.

**Solicitação à Direção e TM-01** — Definir a intenção de cada fase. Ao aprender, ouvir o acorde completo e a terça destacada. Ao praticar, permitir omitir a terça para o aluno completar a harmonia. Explicar a diferença na tela. Oferecer a mesma escolha ao usuário de interface e ao de MIDI quando houver isolamento.

**Aceite** — Com fones, entrada limpa e Loopback desligado, o aluno ouve C → G → Am → F e a base sozinha não gera acertos. Se houver vazamento, explicar a limitação e oferecer ajuste ou prática sem base.

### SD-02.3 · P1 · A mesma nota pode exigir uma pausa artificial

No ensaio com Lá contínuo, o nível caiu de 0,18 para 0,03 e voltou a 0,18. O detector emitiu uma vez. Com silêncio de 300 ms entre os dois trechos, emitiu duas vezes. O código exige mais de 65 ms abaixo do limiar para rearmar a mesma altura quando nenhuma outra é emitida. Uma mudança de intensidade não prova uma nova palhetada.

**Solicitação à EI-01** — Testar um detector de ataque em paralelo à estabilidade da altura. Usar gravações controladas de uma nota sustentada, duas palhetadas sem silêncio completo, vibrato e ruído de corda. Preservar a primeira palhetada e impedir duplicação do sustain.

**Aceite** — Na série de referência, uma nota sustentada gera um evento e duas palhetadas intencionais geram dois. Registrar omissões e duplicações por corda e andamento.

### SD-02.4 · P1 · A pontuação ainda não mede o pulso

Com a primeira terça de C a 60 BPM, injetei Mi4 na entrada da pontuação em duas execuções. A tentativa aos 100 ms e a tentativa aos 3.500 ms depois do começo do compasso receberam um acerto cada. Isso corresponde à regra atual e é insuficiente para afirmar que o aluno acertou o primeiro tempo.

**Solicitação à EI-01** — Registrar separadamente o instante estimado do ataque, a confirmação da altura e o evento da base. A análise atual consulta o sinal pelo ciclo de desenho da tela e pede três leituras estáveis. Avaliar processamento em AudioWorklet e reservar a atualização visual para a interface. Calibrar cada rota antes de pontuar o ritmo.

**Aceite** — Preservar o acerto de altura nos dois exemplos. Depois da calibração, distinguir a chegada próxima do tempo 1 da chegada no fim do compasso. Até lá, identificar a métrica como acerto de nota.

## 3. O que o músico precisa ver e ouvir

A Direção precisa avaliar o site pelo que o músico consegue fazer sem tirar as mãos da guitarra. Minha proposta para a próxima demonstração é uma tela de ensaio com quatro informações permanentes.

| Informação | Exemplo durante a troca de C para G |
| --- | --- |
| Harmonia e pulso | G, tempo 1 de 4, próximo acorde Am |
| Alvo | Si3, 3ª corda, casa 4 como posição sugerida |
| Entrada real | Nota ouvida, intensidade do sinal e estado da captura |
| Resultado anterior | Mi4 correto, ou indicação clara de sinal insuficiente e opção de repetir |

O braço deve destacar o alvo, manter o resultado anterior legível e diferenciar por texto e forma os estados de escuta, acerto e erro. A frequência sozinha não comprova a corda usada. O sistema deve evitar marcar como observada uma casa que apenas sugeriu.

A solicitação de um site mais visual também exige uma demonstração navegável em ambiente de teste. O arquivo portátil é útil à bancada. A revisão do fundador deve ocorrer no fluxo completo do site, incluindo a navegação de volta ao catálogo. A aparência final não foi avaliada visualmente neste parecer.

Para o **Tirador de Solo**, começar pela entrada solicitada pelo fundador, colando tablatura ou cifra com tablatura. Preservar o texto e identificar o ritmo como aproximado enquanto não for confirmado. Só depois ativar a avaliação rítmica e a repetição A–B sincronizada. Usar o mesmo relógio da base, do clique e do braço.

## 4. Plano de recuperação solicitado à DE-01

1. **EI-01 e SD-01** — Resolver a perda de eventos e a repetição de notas. Manter o teste da versão original e criar testes de aceite separados para a candidata. Exibir a leitura de entrada e o motivo de cada descarte em modo de diagnóstico.
2. **EI-01 e TM-01** — Integrar a guia e uma levada da V20 ao novo fluxo, começando pela balada. Reaproveitar as correções experimentais de partida e oitava de [EI-001](../EI-001/EI-001_Testes.md). Restaurar a V20 integralmente também restauraria problemas conhecidos. Manter uma fonte de tempo para todos os canais.
3. **SD-01 e músico** — Ensaiar a BL-001 com fones, MOSAIC via USB, canal conferido, timbre limpo e Loopback desligado. Comparar a base original com uma regulagem reduzida. Exigir que seja possível cantar a terça e reconhecer a troca de acorde. Repetir com drive como teste de limite. Separar os resultados de áudio dos de MIDI.
4. **DE-01** — Apresentar um percurso completo de Aprender, Evoluir e Desafio no site de teste. Exigir demonstração de erro e recuperação, além da execução perfeita. Decidir sobre lançamento com as evidências abaixo.

### Prova mínima para a próxima revisão

| Ensaio físico proposto | Evidência a entregar |
| --- | --- |
| Base sozinha, guitarra abafada, três voltas de quatro compassos a 60 BPM | Zero acertos falsos. Informar canal, aparelho e condições. |
| Seis cordas soltas e pentatônica menor de Lá, três voltas a 60 e 90 BPM | Contagem de notas previstas, reconhecidas, omitidas, duplicadas e trocadas de oitava. Separar a leitura da decisão de pontuação. |
| Guia seguida por resposta rápida e resposta tardia, dez vezes cada | Registro dos eventos e da indicação visual. Nenhuma perda atribuível ao bloqueio na janela ativa. |
| Terças Mi4, Si3, Dó4 e Lá3 sobre C, G, Am e F | Quatro chegadas identificáveis com a banda. Conferir partida conjunta, pausa e retomada. |
| Controlador MIDI físico e interface de áudio | Duas fichas independentes, incluindo permissão, desconexão e reconexão. Não pressupor que a pedaleira envie notas MIDI. |

## 5. Evidência e limites

Reexecutei a suíte da Direção. Passaram 144 percursos, 135 casos de sinais sintéticos e 80 mensagens MIDI simuladas. A primeira detecção estável foi correta em 15 de 15 amostras de guitarra e 15 de 15 de nylon. Esses resultados justificam preservar o trabalho do detector. Eles não cobrem o percurso completo até a pontuação.

O novo [ensaio de resposta](resposta.cjs) executa as funções originais de referência, captura, transporte e pontuação em cenários separados. Usa áudio sintético a 48 kHz, janelas de 2.048 amostras, consultas de 30 em 30 ms e sensibilidade normal de 0,005. O relógio, os dispositivos, a tela e a emissão sonora são simulados. Os dois scripts da branch estão presentes na cópia portátil examinada. Não houve teste físico, escuta humana, medição de latência do aparelho ou inspeção visual do site nesta rodada.

Para reproduzir a partir de `braco-livre/`, usar Node.js 24 e FFmpeg.

```sh
node PL-001/testes.cjs --v20
node SD-002/resposta.cjs
```

O segundo comando confirma o comportamento da versão original. Quando as correções entrarem, preservar a referência e inverter as expectativas em uma suíte específica da candidata. Consultar [captura e bloqueio](../praticlab/praticlab.js#L297-L323), [guia](../praticlab/praticlab.js#L56-L59), [rastreador](../praticlab/engine.js#L92-L104), [pontuação e acompanhamento](../praticlab/praticlab.js#L169-L247) e [protocolo de áudio](../SD-001/SD-001_Protocolo.md).

**Parecer final da Chefia de Sound Design e Áudio** — Recomendo à Direção autorizar uma etapa de correção e integração. O próximo marco deve ser uma pessoa conectando a guitarra, ouvindo a banda e recebendo uma resposta confiável às quatro notas da aula. A aprovação de áudio para lançamento permanece pendente.

**SD-01 · Sound Design e Áudio · PraticLab**
