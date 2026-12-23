# EI-001 | Verificação dos protótipos e critérios de integração

**Braço Livre · EI-01 → DE-01 · 23/12/2026 · v1.0**

## Resultado

Foram repetidas 336 verificações de acordes e 2.412 de percursos, sem divergência nos critérios originais. A suíte EI registra **32 verificações**. São 21 observações do comportamento atual, oito verificações do contrato proposto e três de um modelo de contagem. Executamos também 36 cenários de transporte na cópia experimental e 17 carregamentos de página em navegador local, incluindo 12 partidas instrumentadas. Uma verificação que reproduz um erro confirma sua existência. Não significa que ele tenha sido corrigido.

**Situação da entrega** — diagnóstico concluído. Os testes de aceitação do produto integrado seguem pendentes. As duas cópias usadas correspondem byte a byte aos HTMLs da branch em d750c8d.

## 1. Como reproduzir

Trabalhar a partir de `braco-livre/` com Node 24. A primeira dupla de comandos usa o diagnóstico preservado. O terceiro gera a candidata em memória, verifica os hashes das fontes auditadas e compara os resultados com o registro consolidado. A suíte musical original também roda sobre uma cópia temporária da candidata. O quarto comando verifica a captura já registrada, sem abrir um navegador.

```bash
node tests.cjs
node DE-01/reproduzir-p0.cjs
node EI-001/aceite.cjs --conferir
node EI-001/conferir-navegador.cjs
```

Sem a opção `--conferir`, o aceite imprime o resultado em JSON. Para gerar somente o HTML experimental, executar `node EI-001/experimento.cjs`. O caminho impresso fica em pasta temporária. Para repetir o ensaio de navegador, executar `node EI-001/bancada.cjs` e, **na pasta temporária indicada**, iniciar `python3 -m http.server 8299 --bind 127.0.0.1`. Abrir `http://127.0.0.1:8299/verificar.html`. Essa página testa síntese e amostras incorporadas com volume reduzido. Encerrar o servidor após o ensaio. Para conferir uma nova captura, salvar o JSON exibido em arquivo separado e passar o caminho como argumento a `node EI-001/conferir-navegador.cjs`.

A política de reprodução automática do navegador pode exigir gesto. Se o transporte ficar em preparação, conferir o caso manualmente e registrar a limitação. Os valores absolutos de AudioContext.currentTime dependem de cada sessão. Comparar diferenças de horário e quantidade de cliques.

| Arquivo | O que verifica | Limite |
|---|---|---|
| tests.cjs e DE-01/reproduzir-p0.cjs | Linha de referência da Direção, mantida intacta | O diagnóstico tem sucesso se reproduzir os dois erros |
| [ei.cjs](ei.cjs) | Leitor, gravação, TXT, casos musicais, eventos e ciclo | DOM e armazenamento simulados no Node. Leitor candidato restrito aos dois exemplos simples |
| [transporte.cjs](transporte.cjs) | Transporte real da cópia com relógio e saídas simulados | Sem captura de som ou previsão de latência física |
| [oitavas.cjs](oitavas.cjs) | Inventário TM, rótulos de texto e acessibilidade, eventos antes da síntese | Não avalia conforto |
| [resultado.json](resultado.json) | Resultado consolidado de [aceite.cjs](aceite.cjs) | Separado do diagnóstico DE-01 |
| [verificar.html](verificar.html) e [navegador.json](navegador.json) | Controles, teclado, TXT, agenda, inspetor e troca de tom | Eventos automatizados e armazenamento em memória |
| [EI-001_Eventos.json](EI-001_Eventos.json) e [BL-001](../BL-001_teste_player.json) | Origem, MIDI, métrica, agrupamento, duração e repetição | Contrato proposto e exemplo da Direção |

O ambiente usou Node 24.24.0 e QtWebEngine 5.15.2, Chromium 83, em modo local sem tela. O teste de navegador remove referências de rede na cópia carregada em memória, substitui o armazenamento por objeto isolado e registra erros. O relatório salvo foi coletado pelo servidor de ensaio local. A versão entregue exibe o JSON na página sem enviar a coleta. A propriedade compat habilita uma alternativa para Element.replaceChildren quando ausente. A 1.280 px com compatibilidade, a bancada registra em `chamadas` a função, o horário pedido, o relógio de áudio e o acento do clique. Em `inicios`, registra o canal, o horário passado a `start()`, o relógio lido logo após a chamada e o tipo de fonte. Os dois horários estão em segundos. A coleta aguarda os três canais e mais 100 ms antes da pausa. Nenhuma alteração foi persistida nos HTMLs.

## 2. Navegador e inspeção

| ID | Entrada e esperado | Resultado observado | Estado |
|---|---|---|---|
| N1 | Abrir os dois HTMLs a 1.280 px sem substituir replaceChildren. Espera-se inicialização completa. | V20 para em bindMinimalPractice, linha 3248. O Estúdio para em draw, linha 109, após abrir seção válida. O motor não oferece essa API. | Falha reproduzida no motor antigo |
| N2 | Habilitar alternativa mínima, 1.280 e 360 px. Conferir topo e opções. | Sem erros capturados nos quatro carregamentos. 84 botões de notas iniciais. Tudo, Escala, Harmonia e BPM presentes. Nenhum painel learn-only. Clique, passo e levada aparecem após expansão. | Executado com adaptação |
| N3 | Na V20 adaptada a 1.280 px, Sol maior, 60 BPM, síntese, Tudo. Espaço no BPM deve ser inócuo. Espaço no corpo deve tocar. Pausar, retomar, parar e avançar. | Estados parado, parado, tocando, pausado, tocando, parado. Seta direita mostrou Sol, 6ª corda, casa 3. Clique e nota agendados 1.000 ms depois do acorde, sem acento inicial. | Controles funcionais. Falha de partida confirmada |
| N4 | Trocar Dó por Sol nos dois tamanhos. Abrir e fechar menu móvel por Escape. | Título Sol Maior (G). Em 360 px, menu fechado → aberto → fechado. Braço 318/785 px de área/conteúdo. Em 1.280 px, 950/950 px. | Executado. Aparência final pendente |
| N5 | Preencher o campo, abrir [Solo], ativar rampa, pressionar R, editar anotação e importar outro TXT por File e DataTransfer. | Uma repetição e 72 BPM. R no campo de anotação não contou. O segundo TXT herdou “ensaio A” e uma repetição. | Colisão reproduzida em ambas as larguras |
| N6 | Comparar atalhos, timers e dependências e observar a saída de aba. | A inspeção mostra setas concorrentes, dois relógios se os scripts forem justapostos e parada imediata no evento de ocultação, apesar da mensagem de pausa. | Inspeção estática. Troca real de aba pendente |
| N7 | Cópia experimental com compatibilidade a 1.280 px, repetir N3 a 60, 100 e 200 BPM. Escolher depois Mi♭ menor e ouvir o VI grau. | Mesmo instante para as três chamadas em cada partida, um clique forte e sequência de pausa e retomada preservada. Inspetor Cb4 – Gb4 – Cb5 – Eb5 e baixo Cb3 ↔ Gb3. | Contraprova de agenda e texto verificada |
| N8 | V20 e cópia, Tudo, 60, 100 e 200 BPM, síntese e amostras. Comparar as três funções e as fontes de áudio do primeiro ataque. | Em cada timbre testado, a nota e o clique atrasaram 1.000, 600 e 300 ms na V20. Na cópia o desvio foi de 0 ms nas seis partidas, com um único clique acentuado. | 12 partidas conferidas no Web Audio. Saída física pendente |

O [verificador](conferir-navegador.cjs) exige cada combinação uma vez. Em N8, compara a agenda com os horários de cada fonte capturada, com tolerância de 1 ms, e rejeita chamadas já vencidas. Com amostras, acorde e melodia usaram `AudioBufferSourceNode`. Na síntese usaram `OscillatorNode`. O clique usou oscilador em ambos os modos. O início de uma amostra pode conter silêncio. Este ensaio não mede o ataque acústico.

Para testar o próprio verificador, fizemos seis alterações independentes em cópias descartáveis do registro da candidata a 200 BPM com amostras. Ele rejeitou as seis. As alterações foram atrasar a fonte melódica em 5 ms, duplicar a fonte do clique, retirar o acento, trocar a fonte do acorde por oscilador, restaurar a oitava errada nas vozes ou restaurá-la no baixo.

A classificação “visível” no registro significa que o elemento possui caixa de layout e visibilidade CSS. Isso não prova ausência de sobreposição nem facilidade de toque. A entrada TXT acionou o manipulador real com um arquivo construído em memória. A caixa nativa de arquivos e o gesto de colar pelo sistema não foram exercitados.

## 3. Leitura e persistência

Usar o bloco sem título de EI-001_Eventos.json, música txt-02. Os detalhes exatos das variantes estão em ei.cjs. O leitor atual cria partes com texto. Ele não fornece notas executáveis.

| ID | Configuração | Observado | Esperado para integração |
|---|---|---|---|
| I01–I03 | Mesmo bloco isolado, sob [Solo] ou [Verso] | 0, 1 e 0 partes | Uma parte reconhecida em cada entrada válida. Manter o título informado |
| I04 | [Intro] e [Interlúdio] com seis linhas cada | Duas partes | Duas ocorrências e duas seções navegáveis |
| I05–I06 | [Solo] seguido só de e com barra, ou só E7 Am | Uma parte vazia e zero partes, respectivamente | Não tocar sem evento. Avisar e preservar conteúdo |
| I07–I08 | BL-001 com cabeçalho e variante com BOM e CRLF | Uma parte em cada | Mesmo conteúdo musical e origem rastreável |
| I09 | C7M Bm7(b5), C°, E7 Am e P.M. | Somente as duas últimas linhas permanecem no corpo antes da tab | Mostrar todas, identificar quais exigem revisão. Separar texto armazenado da visualização |
| I10 | Casa solta, 10h12p10, slides, bend, retorno, vibrato e x | Texto de tab preservado em uma linha | Manter tokens e coordenadas. Impedir geração de ataques ou durações não confirmados |
| I11 | Mesma tab em Parte 1 e Parte 2 | Duas chaves. A segunda referencia a primeira digitação | Conservar a indicação e progresso independente |
| D01 | Repetir [Solo] e Parte 1 com a mesma tab | Duas ocorrências com a mesma chave | Identificadores diferentes por ocorrência |
| D02 | Anotar em A, repetir, trocar por TXT B alterando cifras | Última cifra substituída. Anotação e contador de A em B | A intacta. B começa limpa, salvo vínculo expresso |
| D03 | Reabrir após 72 BPM | Texto anterior no campo, tela inicial, 70 BPM | Restaurar a sessão selecionada em pausa e seu BPM |
| D04 | Exceção de escrita simulada | Interface conta repetição, armazenamento vazio, sem aviso | Rascunho disponível, falha explícita e exportação |
| D05 | Selecionar A, depois B. Terminar a leitura de A por último | A vence a corrida | Só B pode ser confirmado |
| D06 | Abrir duas sessões antes da primeira gravação. Gravar Solo em uma e Intro em outra | Fica apenas Intro no objeto final | Transações preservam ambas. Conflito explícito se mesma ocorrência |
| D07 | Inicializar estudo com JSON inválido e registrar tentativa | A próxima gravação substitui o valor inválido | Quarentena e opção de recuperação antes da escrita |

Os casos D04–D07 usam armazenamento e tempos de leitura controlados. D01–D07 documentam riscos atuais. Não houve acesso a dados pessoais de prática nem perda de registros reais.

## 4. Música, sincronismo e contrato

| ID | Procedimento | Resultado e critério |
|---|---|---|
| M01 | Localizar as quatro posições da aula nos percursos CAGED A, 3NPS 1 e 3NPS 4 | 4, 0 e 4. Usar CAGED A no piloto. Nunca substituir a corda para caber no filtro |
| M02 e M04 | Mi♭ menor, VI grau. Comparar inspetor com reconstrução da oitava | Cb3 e Cb2 observados nas raízes. A fórmula proposta devolve C♭4 para 59, C♭3 para 47 e B♯3 para 60. A V20 ainda não foi corrigida |
| M03 | Ré dórico com Dm, Gm, Dm, Gm | Aviso de incompatibilidade e vínculo desativado. A prática livre precisa conservar a escolha do músico |
| S1 | Partida a 60, 100 e 200 BPM. Comparar primeiro acorde, clique e nota | Atraso atual de 1.000, 600 e 300 ms. Na contraprova com marco comum, 0 ms ao arredondar. Meta proposta de até 1 ms de diferença agendada |
| S2 | Suprimir 15 chamadas de 25 ms de 1,200 até 1,575 s | Separação máxima de 290, 190 e 265 ms. Ao deslocar as filas juntas, 0 ms entre pares e espera global de 290, 190 e 265 ms. Ainda há interrupção |
| E-BL-001, E-txt-02, E03 e E04 | Conferir cada origem, MIDI, corda, casa e primeiro dígito do token | Quatro eventos da aula válidos. TXT contém MIDI 65 e depois 64 e 64 em duas cordas. Início e duração continuam null. Validação do exemplo |
| L01–L03 | Filtrar [4,12), aplicar a rampa e comparar com DE-01 | 14 ataques alternando 59 e 60. Após sete voltas, F com MIDI 57. Simulação da grade |
| L04–L06 | Pausar, retomar, entregar fim duplicado, saltar, invalidar geração e recomeçar de A | Modelo conta uma volta, conserva uma após salto e passa a duas após a próxima volta inteira. Sem player real |

### Aceite independente da cópia experimental

O ensaio carrega a V20 com o hash do TM e aplica as substituições apenas em memória. Nenhum arquivo sob upload é alterado. O inventário de TM traz também propostas de enarmonia. A referência para esta correção é notas_v20, preservando a escrita que originou os 42 casos.

- **Oitavas.** Conferir 12 tônicas × 2 campos × 2 tamanhos × 7 graus. Repetir com piano em bloco e nylon em batida. A lista completa das divergências originais tem de ser idêntica a divergencias_oitava e divergencias_baixo do TM. Na candidata, exigir que todos os 3.432 rótulos reconvertam ao MIDI emitido e preservem a letra e o acidente. Conferir o texto, o atributo acessível e a miniatura. Foram corrigidos 61 rótulos em 42 de 672 configurações. Nas 336 descrições de baixo, foram corrigidas as 12 divergências. Os argumentos das chamadas de nota coincidiram nas duas versões. A rotina inclui pedal, baixo desligado, B#3 = 60, Cb4 = 59, B3, C4, B##3, Cbb4 e rejeição de Cb incompatível com 60.
- **Transporte.** Para cada BPM, 12 cenários de 10 segundos virtuais. Partida conjunta, entrada da escala em base ativa, base isolada, escala isolada, BPM independente a 80 na escala, pausa e retomada, troca de andamento, clique desativado, subdivisão dupla, metrônomo de madeira e atraso em duas ordens de chamada. Conferir agenda, acento, ausência de duplicação e preservação dos quatro caminhos de entrada e isolamento comparados diretamente com a V20. Na pausa, suspender o relógio por 20 chamadas e comparar a sequência retomada com a execução contínua. A troca de velocidade ocorre no primeiro pulso disponível.
- **Atraso.** Omitir chamadas de índice 48 a 62, com passo de 25 ms. O relógio avança de 1,200 até 1,575 s sem processamento. Verificar as duas ordens de execução. Na cópia a espera global persiste, embora os pares se mantenham alinhados. Não foram ensaiadas todas as combinações de mudanças pendentes durante a falha.

| BPM | Partida original, acorde / escala / clique em ms | Cópia em ms | Entrada posterior da escala em ms | Novo BPM ensaiado | Espera após interrupção |
|---:|---|---|---:|---:|---:|
| 60 | 60 / 1.060 / 1.060 | 60 / 60 / 60 | 1.060 | 100 | 290 ms |
| 100 | 60 / 660 / 660 | 60 / 60 / 60 | 660 | 80 | 190 ms |
| 200 | 60 / 360 / 360 | 60 / 60 / 60 | 360 | 100 | 265 ms |

### Grade de referência para o futuro player

Tempo em segundos desde a primeira entrada de G. A origem da música fica quatro segundos antes nesta configuração. O segundo ataque é sempre Dó4 sobre Am. O teto é de 66 BPM. Somar as durações com precisão integral.

| Volta | BPM | Entrada em G | Entrada em Am | Limite B |
|---:|---:|---:|---:|---:|
| 1 | 60 | 0,000 | 4,000 | 8,000 |
| 2 | 60 | 8,000 | 12,000 | 16,000 |
| 3 | 60 | 16,000 | 20,000 | 24,000 |
| 4 | 62 | 24,000 | 27,871 | 31,742 |
| 5 | 64 | 31,742 | 35,492 | 39,242 |
| 6 | 66 | 39,242 | 42,878 | 46,515 |
| 7 | 66 | 46,515 | 50,151 | 53,787 |

## 5. Aceitação após implementação

Os cenários abaixo ainda precisam de **aceite no produto integrado**. As contraprovas anteriores cobrem parte dos comportamentos em isolamento. Executar no navegador de destino, incluindo uma tela pequena real. Guardar versão, dispositivo, taxa de áudio, BPM, instante esperado, instante agendado, ataque capturado, quadro visual e resultado por caso.

| ID | Estímulo | Critério de aceite |
|---|---|---|
| F01 | Importar os exemplos, reconhecer 10 e 0, trocar alinhamento de 9/10 e incluir casa 23, x, técnica ambígua e afinação distinta | Preservar texto, linhas, ocorrências e dois uníssonos. Pedir revisão onde necessário. Nenhuma casa inventada |
| F02 | Editar, cancelar e confirmar grade estimada. Tentar avançar por compasso sem métrica | Estado aproximado visível. Cancelar preserva null. Confirmar cria revisão. Sem compasso conhecido, controle desabilitado |
| F03 | Repetir D01–D03 com títulos iguais e anotações diferentes. Fechar e reabrir na segunda parte | Nenhuma mistura. Restaurar posição, notas, BPM, status, ciclo e contadores por ocorrência |
| F04 | Repetir D04, D06 e D07. Interromper gravação e migração, restaurar cópia e migrar duas vezes | Sem perda silenciosa nem duplicação. Estados ambíguos preservados. Aviso e exportação disponíveis |
| F05 | Trocar arquivo durante leitura e preparação de timbre. Falhar leitura de B ou cancelar seleção | Geração antiga não altera interface nem toca. Falha preserva a última sessão válida e anotações pendentes |
| F06 | Tocar Tudo, só escala, só harmonia, tab com base e tab isolada. Inserir grupo com sessão já tocando | Partida conjunta alinhada, opção isolada sem vazamento, inclusão no próximo pulso sem duplicação de clique |
| F07 | Pausar no meio de Si e a 10 ms de B. Retomar, parar em pausa e tocar novamente | Sem ataque extra, nota congelada ou contagem indevida. Parada limpa fontes, cursor e eventos futuros |
| F08 | Clicar em nota de acorde e navegar evento, parte e compasso existente. Saltar para dentro e fora de A–B enquanto toca | Usar a célula original. Cancelar fila anterior. Volta parcial não conta. Fora de A–B sai do ciclo |
| F09 | Três voltas fixas, depois quatro aceleradas. Repetir em modo contínuo, desativando antes de B | Conferir a tabela, 56 pulsos no trecho, sete voltas completas, nenhuma nota de F no ciclo e um único Lá ao sair. Manter 66 BPM na saída é proposta |
| F10 | Mudar velocidade durante nota longa e perto do limite da fila. Testar 60%, 66% e 100% | Aplicar na fronteira combinada, conservar MIDI e duração escrita. Sem palhetada extra. Indicar decaimento ou guia sustentada |
| F11 | Repetir S2, alternar aba, perder contexto de áudio e retomar | Recuperação conjunta sem disparos acumulados. Sinalizar lacuna. Volta interrompida não entra no histórico |
| F12 | Trocar tom e shape durante a prática livre, escolher escala incompatível, entrar na aula e voltar | Preservar preferências livres, BPM e avisos. Troca de acorde e braço no compasso correto. Não transpor a tab implicitamente |
| F13 | R, M, setas, Espaço, Tab e Escape no corpo, campos, controles, menu e texto editável. Repetir em 320, 360 e 390 px | Uma ação por tecla, sem atalho durante edição ou repetição involuntária. Foco e nota ativa alcançáveis. Rolagem contida |
| F14 | Gravar cinco minutos com clique, braço e cursor. Testar som direto e guia sustentada | Metas para ensaio com SD de até 1 ms agendado, resíduo do clique P95 até 10 ms após remover atraso fixo, deriva até 2 ms/min e diferença visual até 33 ms após compensação. Registrar ataque do timbre à parte |
| F15 | Verificar C♭ e B♯ em painel, baixo e nomes acessíveis. Repetir a suíte musical e tocar Mi na segunda corda | Cada grafia reconstrói o MIDI. Manter 336 formações e 2.412 percursos válidos. Exibir 2ª/5 mesmo havendo 1ª/0 |

**Encerramento.** Recomenda-se revisão das duas correções pela Direção antes de incorporá-las. Os riscos de gravação do Estúdio continuam abertos. A bancada demonstra o diagnóstico. A homologação do player, a escuta e a publicação continuam fora desta rodada.
