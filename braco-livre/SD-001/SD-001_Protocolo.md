# SD-001 • Protocolo de áudio e aceitação do player

**Braço Livre · DE-01 / EI / TM · SD-01 · 22/12/2026 · v1.0**

O teste central é ouvir a frase, cantar as quatro chegadas com a base e repeti-las no instrumento sem olhar a resposta. A bancada já verificou comandos e amostras. As etapas de escuta, captura e validação do player continuam abertas.

## Preparação

Conferir a versão pelo SHA-256 antes de comparar os resultados.

| Original | SHA-256 |
| --- | --- |
| Braco_Livre_V20.html | d02106e93c0f7a79f725420e5511252ecaa0fbe58b2d85f2448c6c99d0a76f33 |
| estudio-de-solos.html | ac681e5f84bcf806999e0828d2a29eac871d04267730a1c0eceb4690edebabc2 |

Para reproduzir a medição, seguir o LEIA-ME da bancada com o pacote da DE-01. Para a escuta, usar primeiro fone com fio em ambiente silencioso e depois alto-falante do celular. Começar com o volume físico baixo, ajustar para conforto e mantê-lo fixo durante a comparação. Desligar equalização externa, aprimoramentos e normalização. Registrar aparelho, navegador, taxa de amostragem, saída e versão. Testar Bluetooth como condição separada.

**Instrumentos e controles comuns.** Dó maior, tríades, 4/4, 60 BPM, semínima como pulso, afinação padrão, progressão C → G → Am → F. Amostras preparadas, dinâmica natural ligada, guitarra limpa, piano em bloco, baixo em tônica/quinta e articulação automática, kit warm_studio, sustentação geral de 2,2 s. O teste direto de nota longa solicita 4 s independentemente do controle. Master em 60% para a escuta. Os valores na tabela seguem a ordem melodia, acordes, baixo, bateria e clique.

| Condição | Volumes em % | Solo | Mudo | Sala em % |
| --- | --- | --- | --- | --- |
| A • referência | 85 / 65 / 68 / 55 / 60 | nenhum | nenhum | 6 / 8 / 0 / 2 / 0 |
| B • melodia | iguais a A | melodia | nenhum | igual a A |
| C • base sem clique | iguais a A | acordes, baixo e bateria | nenhum | igual a A |
| D • conjunto seco | iguais a A | nenhum | nenhum | zero em todos |
| E • base reduzida | 85 / 32,5 / 34 / 27,5 / 60 | nenhum | nenhum | zero em todos |
| F • teste de prioridade | iguais a A | melodia | melodia | igual a A |

Em E, usar 33 e 28 se os controles aceitarem apenas inteiros. Anotar o arredondamento. Repetir D e E com clique mudo e depois restaurar a sala de A. A reconstrução numérica usou sinais secos com os valores exatos. O teste de mesa conferiu os alvos de ganho em A, B, C e F. O modelo não inclui a transição dos controles nem o master. Escutar após a estabilização. Em F, esperar silêncio, pois os outros canais estão fora do solo.

## Frase comum

O Mi agudo é a primeira corda. Cada nota ocupa quatro tempos. O começo da música é o instante zero após a preparação.

| Compasso | Entrada a 60 BPM | Acorde | Nota | Corda / casa | MIDI |
| --- | ---: | --- | --- | --- | ---: |
| 1 | 0 s | C | Mi | 2ª / 5 | 64 |
| 2 | 4 s | G | Si | 3ª / 4 | 59 |
| 3 | 8 s | Am | Dó | 3ª / 5 | 60 |
| 4 | 12 s | F | Lá | 3ª / 2 | 57 |

## T1 • Partida vinculada e deriva

1. Na V20 parada, escolher “Tudo”, vincular a escala à base, ativar o clique, escolher uma nota por tempo e usar A. Começar pela balada. Repetir do repouso a 60, 100 e 200 BPM. A escala automática da V20 testa o transporte. A frase da tabela exige chamada direta ou o player futuro.
2. Registrar o primeiro acorde, o primeiro evento da escala e o primeiro clique. Repetir com base já tocando e depois acrescentar escala. Em partida conjunta, exigir o mesmo instante e acento no tempo 1. Ao entrar depois, usar a próxima pulsação livre e preservar a posição da banda.
3. Medir por 60 s e depois por cinco minutos. Forçar uma pausa de 200 ms na execução da interface. Exigir retomada de todos os grupos na mesma posição musical, sem disparar uma sequência de notas atrasadas.
4. Na bancada, o primeiro ataque da base ocorreu aos 60 ms. Os demais vieram 1.000, 600 e 300 ms depois, respectivamente. O ensaio de início comum produziu diferença zero nos três casos. Não foi testada a recuperação sob carga real.

**Como medir.** Para cada evento, guardar posição musical, tempo previsto, tempo enviado ao nó de áudio, início medido e instante do destaque visual. Converter segundos em milissegundos multiplicando por 1.000. Separar o erro de agenda do intervalo entre o comando e o ataque capturado. Para cada canal, calcular a mediana dos erros iniciais e subtrair essa constante antes de estimar a inclinação do erro por minuto. Registrar também o percentil 95 do erro absoluto residual. Uma entrada um tempo tarde com intervalos corretos continua sendo falha mesmo sem deriva.

Para captura, gravar os canais e a saída digital no mesmo relógio em PCM a 48 kHz. Usar a forma de onda isolada como referência para localizar cada ataque por correlação em uma janela próxima da posição prevista. Verificar manualmente picos ambíguos. Usar a posição de saída estimada pelo navegador quando disponível e filmar o cursor com áudio para medir a experiência no dispositivo. Não descontar atraso do dispositivo duas vezes.

## T2 • Duração, final e registro

Usar B, depois B sem sala. Tocar a frase com intensidade 0,82, nos dois timbres. O motor amostrado usa a referência mais próxima, limita o fim à duração disponível após a transposição menos 8 ms e reserva a cauda. A nota automática da escala, a 60 BPM e uma nota por tempo, tem duração solicitada de 0,88 s. Não usá-la como medida da semibreve.

| Nota | Referência MIDI | Fim da voz limpa / nylon em s | Ataque estimado limpa / nylon em ms |
| --- | ---: | ---: | ---: |
| Mi | 64 | 3,118 / 3,118 | 7,25 / 6,10 |
| Si | 58 | 2,942 / 2,941 | 3,98 / 3,21 |
| Dó | 61 | 3,304 / 3,303 | 8,83 / 5,08 |
| Lá | 58 | 3,303 / 3,302 | 4,46 / 3,31 |

Medir a partir do início programado de cada nota. O ataque estimado é a primeira amostra que alcança 10% do pico absoluto dos primeiros 250 ms do sinal modelado. O fim é o encerramento do envelope. Nenhum dos dois define sozinho a duração percebida. O Si deixa pelo menos 1,05 s sem voz seca antes do próximo compasso. Entre 2 e 2,5 s, o Mi inicial mediu −47,1 dBFS na limpa e −52,5 dBFS no nylon.

Tocar também 40 → 52 → 76 → 88 → 40, uma nota por segundo com duração de 0,88 s. Conferir o Mi grave no início e ao voltar. O MIDI 88 é um teste do banco, acima do braço de 22 casas em afinação padrão. Para repetir no instrumento, usar 86 como limite e registrar a variação. Procurar perda de corpo, cortes e ruído no fim. O guia sustentado deve preservar a altura e o tempo até a troca sem novo ataque. No modo natural, a grade deve continuar mostrando os quatro tempos mesmo depois do decaimento.

## T3 • Repetições, acordes e articulação

- Em B seco, repetir oito Mi 64 com intervalo de 250 ms, duração de 220 ms e intensidade 0,82. A cauda programada leva a voz até 363 ms, com sobreposição nominal de 113 ms. Conferir oito ataques distintos, sem estalo ou duplicação da palhetada. Repetir alternando as cordas 1 solta e 2 na casa 5 para avaliar a limitação do banco por altura.
- Em A com solo apenas nos acordes, tocar quatro compassos de cada levada detalhada em T4. Alternar bloco, duas mãos e batida rápida. Abertura no primeiro C em bloco de 0 ms. Na batida, 45 ms no piano e 75 ms no nylon. Verificar se o grave adicional do piano compete com o baixo quando ambos voltarem. Não há dedilhado independente entre esses três modos.
- Comparar 2,2 s com 0,8 s de sustentação e ouvir G → Am e F → C com a sala ligada e desligada. Marcar a posição de qualquer cauda estranha. Para separar um estalo da palhetada, repetir o mesmo trecho em solo e inspecionar a forma de onda na troca.

## T4 • Inteligibilidade com a banda

Executar B, C, D e E em Pop/Balada e Bossa Nova/MPB. Cruzar melodia limpa e nylon com acordes de piano e nylon. No teste numérico, a grade de acompanhamento foi gerada com a escala já marcada como ativa para incluir os 16 cliques. A melodia de referência foi alinhada por chamada direta. Essa comparação isola a mistura e não reproduz o defeito de partida de T1.

1. Ouvir duas vezes a melodia, cantar o contorno e depois ouvir só a base. Sem mostrar a tablatura, alternar D e E em ordem sorteada e repetir a comparação invertendo a ordem.
2. Pedir ao músico que indique a entrada de cada nota, cante ou toque o que ouviu e identifique a mudança de acorde. Registrar acertos em quatro chegadas e em quatro trocas por volta. Separar erros de execução de falhas de reconhecimento.
3. Se uma chegada sumir, silenciar um canal por vez, restaurando o anterior. Verificar primeiro baixo, depois bateria, acordes e clique. Comparar sala ligada e desligada sem mudar os volumes.
4. Critério proposto para o piloto — quatro chegadas e quatro trocas reconhecidas por duas voltas consecutivas, sem estalo identificável. Se as duas regulagens passarem, escolher a que preserva melhor a referência harmônica segundo o músico. Registrar o resultado por saída. Uma pessoa valida o caso observado e não representa todos os usuários.

**Medição da bancada.** Usar 20 × log10 do RMS com referência digital 1, em janelas de 250 ms por ataque e em 16 s para a frase inteira. A margem é o nível da melodia menos o da soma de acordes, baixo e bateria, excluído o clique. Para a soma completa, incluir o clique. A reconstrução usa interpolação linear e aproxima o clique por seno com variação de frequência. Não simula o abafamento antecipado do chimbal. O pico da soma seca não é uma medição de pico verdadeiro na saída.

## T5 • Falhas de amostra e controles

Em uma cópia em memória, substituir o conteúdo da entrada 43 da guitarra por uma cadeia Base64 inválida. Preparar os bancos e solicitar Mi 64. Conferir aviso, origem da voz e disponibilidade dos demais bancos. A bancada simulou a decodificação das entradas válidas e confirmou o descarte integral do banco afetado. Repetir no navegador com arquivo válido que falhe na decodificação. Limpar o cache e reabrir as fontes intactas. Confirmar recuperação. Executar F, desfazer o mudo e retirar o solo. Testar parada geral durante a carga e impedir que uma conclusão atrasada reinicie o áudio.

## T6 • Metrônomo isolado

Usar o Estúdio de Solos sem aceleração e 32 intervalos a 60, 100 e 200 BPM. Sem atraso injetado, o relógio simulado termina no instante calculado. Com 5 ms adicionais por intervalo, termina 160 ms depois. Repetir em dispositivo real com e sem interação na tela. Registrar separadamente o botão de repetição manual e a opção de subir 2 BPM. O protótipo atual não executa as notas da tablatura.

## T7 • Requisitos futuros para EI e TM

**Relógio e velocidade.** Usar um AudioContext, uma origem comum e posições em tempos. Em cada trecho, somar à origem os tempos decorridos multiplicados por 60 e divididos pelo BPM vigente. Usar o mesmo mapa para melodia, base, clique, tablatura e braço. O temporizador apenas abastece a fila. Começar com consulta a cada 25 ms e antecipação de 100 ms. Desenhar a posição a partir do relógio de saída em cada quadro. Se a interface perder um quadro, reposicionar o cursor sem disparar outra nota.

A 100 BPM de referência, 60% equivale a 60 BPM. Alterar início e duração dos eventos. Reservar a taxa de leitura das amostras para altura e articulações. Para uma gravação contínua futura, exigir processamento temporal que preserve a afinação. Se faltar ritmo no TXT, preservar o texto, oferecer grade ajustável e identificar a aproximação até confirmação.

| Operação | Comportamento proposto e prova |
| --- | --- |
| Iniciar | Preparar fontes e selecionar os grupos antes de reservar o primeiro instante. Contagem opcional deve ser explícita. Começar sem contagem no teste comum. |
| Pausar e retomar | Salvar o tempo musical e suspender juntos todos os grupos e destaques. Retomar na posição salva, sem contar volta, reiniciar o compasso ou duplicar ataque. Testar no meio do Si. Se for preciso recriar a voz, usar o deslocamento da amostra com entrada suave. |
| Saltar ou parar | Invalidar a geração antiga de eventos e visuais. Cancelar fontes futuras e automações. Atenuar vozes correntes em 8–15 ms e isolar o retorno de sala anterior. Avançar por nota, parte ou compasso conhecido e recompor acorde e cursor. O salto não conta volta. |
| Repetir | Intervalo A inclusivo e B exclusivo. Preparar a transição antes de B. Contar somente cruzamentos completos vindos de A. Ao sair, tocar B uma única vez. Testar saída solicitada durante a última volta e salto manual no meio do trecho. |
| Simultâneas e repetidas | Usar a mesma origem para vozes simultâneas, salvo batida indicada. Na mesma corda, encerrar a anterior com rampa curta. Em cordas distintas, permitir cauda se compatível com a escrita. Cortar a cauda incompatível na volta. |
| Ligadura, slide e bend | Unir notas ligadas de mesma altura sem novo ataque. Para hammer-on e pull-off, transição com ataque reduzido. Para slide, trajetória contínua até a casa final. Para bend, curva em cents com alvo e retorno definidos. Identificar as três técnicas como aproximações se faltarem amostras ou parâmetros. Confirmar articulação com TM. |

**Voltas da BL-001.** A no tempo 4 e B no 12, índices a partir de zero. Incluir apenas G e Am, oito tempos por volta. Ligar a aceleração somente depois da terceira volta e limitar o andamento a 66 BPM.

| Volta | BPM | Duração em s | Fim acumulado desde A em s |
| ---: | ---: | ---: | ---: |
| 1 | 60 | 8,000000 | 8,000000 |
| 2 | 60 | 8,000000 | 16,000000 |
| 3 | 60 | 8,000000 | 24,000000 |
| 4 | 62 | 7,741935 | 31,741935 |
| 5 | 64 | 7,500000 | 39,241935 |
| 6 | 66 | 7,272727 | 46,514663 |
| 7 | 66 | 7,272727 | 53,787390 |

Cálculo sem arredondamento intermediário conferido com o JSON da Direção. Se o primeiro C tocar uma vez antes de A, o F com Lá 57 entra em 57,787390 s desde o primeiro C, sem pré-contagem. Esperar sete Si, sete Dó, 56 cliques no trecho e nenhum Lá antes da saída. Validar que o cursor respeita a mesma corda e casa em todas as velocidades.

**Limites experimentais de aceitação.** Proponho diferença de agendamento de até 1 ms entre eventos simultâneos, deriva residual de até 2 ms por minuto em captura, erro visual absoluto no percentil 95 até 40 ms após compensação fixa e variação de afinação até 5 cents entre velocidades na porção estável da mesma nota. Testar master a 30%, 60% e 100% em captura digital, com o volume físico reduzido. Buscar picos de amostra até −3 dBFS no uso normal, verificar ausência de saturação a 100% e comparar o sinal antes e depois do compressor. São metas de engenharia propostas, ainda sem homologação.

## Registro por tentativa

| Versão e dispositivo | Teste e condição | BPM e volta | Chegadas e trocas / 4 | Erro fixo em ms e deriva em ms/min | Estalo ou cauda, posição | Decisão |
| --- | --- | --- | --- | --- | --- | --- |
| A preencher | T4, D ou E | 60 | — | — | — | Pendente |

A Direção deve receber a ficha, a captura autorizada quando houver e a versão testada. Sem escuta efetiva, manter realismo e equilíbrio em aberto.
