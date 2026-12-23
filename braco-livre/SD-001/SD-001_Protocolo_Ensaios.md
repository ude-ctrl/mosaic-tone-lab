# Braço Livre | Protocolo SD-001

**SD-01 · DE-01 · EI-01 · TM-01 · 22/12/2026**  
Este protocolo permite repetir as medições e organizar a escuta pendente. Trabalhar em cópia. A parte de tablatura descreve um teste futuro.

## 1. Escuta curta para o fundador

Use fones com fio em volume confortável, sem equalização adicional, espacialização ou ajuste automático de nível. Mantenha o mesmo volume entre as passagens. Depois repita em alto-falantes de celular. Anote modelo, saída, navegador, data e versão. Se usar Bluetooth, registre a condição separadamente.

| Ponto do MP3 | Instrumentação | Mesa | O que tentar |
|---|---|---|---|
| 0 s | Guitarra e balada | A | Cante o Mi e depois o Si sem olhar o braço. |
| 9 s | Guitarra e balada | B | Verifique se as mesmas notas são mais fáceis de seguir e se ainda dá para contar quatro tempos. |
| 18 s | Nylon e bossa | A | Observe se o Mi se perde no segundo ataque do piano. |
| 27 s | Nylon e bossa | B | Compare o mesmo trecho. O timbre e o volume do nylon foram mantidos. |

Há 250 ms antes do primeiro ataque de cada passagem. Cada trecho inclui dois compassos e um breve silêncio. A última cauda recebe um fade de 50 ms no recorte. Use os FLAC completos para julgar finais. A montagem apresenta uma simulação alinhada, seca e mono.

## 2. Frase e controles comuns

Dó maior, tríades, 4/4, afinação padrão da primeira à sexta corda em MIDI 64, 59, 55, 50, 45, 40. Semínima como unidade. Referência de 100 BPM a 60%, portanto 60 BPM. Cada nota ocupa quatro tempos. Os instantes abaixo são relativos ao primeiro ataque programado.

| Compasso | Início | Acorde | Nota | Corda e casa | MIDI | Referência amostrada |
|---|---:|---|---|---|---:|---:|
| 1 | 0 s | C | Mi | 2ª, casa 5 | 64 | 64 |
| 2 | 4 s | G | Si | 3ª, casa 4 | 59 | 58 |
| 3 | 8 s | Am | Dó | 3ª, casa 5 | 60 | 61 |
| 4 | 12 s | F | Lá | 3ª, casa 2 | 57 | 58 |

Instrumentos amostrados, volume geral 60%, piano em bloco, sustentação da base 2,2 s, baixo tônica/quinta com articulação automática, bateria Warm Studio, dinâmica natural ligada. A demonstração usa intensidade 0,82 e duração explícita de quatro segundos. A escala automática da V20 tem outra regra e a 60 BPM, subdivisão 1, usa 0,88 s. Para o ensaio de notas longas, o script usa diretamente a função de nota.

| Mesa | Melodia | Acordes | Baixo | Bateria | Clique | Ambiente |
|---|---:|---:|---:|---:|---:|---|
| A · padrao | 85 | 65 | 68 | 55 | 60 | Todos em 0 |
| I · teste | 85 | 40 | 48 | 32 | 25 | Todos em 0 |
| B · meia_base | 85 | 33 | 34 | 28 | 60 | Todos em 0 |
| R · repetir em navegador | Igual a A ou B | Igual | Igual | Igual | Igual | 6 / 8 / 0 / 2 / 0 na ordem da tabela |

Valores em porcentagem. A e B isolam o efeito da banda. I altera também o clique. A configuração R mantém o ambiente de origem. Todos os volumes de ambiente ficam fora do cálculo seco.

| Arquivos em escuta/ | Canais equivalentes em Solo | Canais em Mudo | Observação |
|---|---|---|---|
| 01 e 02 | Melodia | Nenhum | Mesa A, timbre no nome |
| 03 | Acordes | Nenhum | Mesa A, Dó em cada modo |
| 04 | Nenhum | Melodia e clique | Mesa A, banda isolada |
| 05 | Nenhum | Nenhum | A, I ou B, todos juntos |
| 06 | Nenhum | Clique | Mesa A sem metrônomo |

Nos arquivos, os canais são somados diretamente. A lógica de Solo e Mudo da V20 foi testada à parte em agenda.json, gates. Ao reproduzir na mesa, limpar todos os botões entre cenários e esperar 200 ms após alterações. Testar ainda Solo e Mudo simultâneos na melodia. Todos os canais devem ficar em silêncio até desmarcar um deles.

## 3. Ensaios reproduzíveis

### T1 · Partida e andamento estável

Com os dois grupos parados, selecionar Tudo, andamento vinculado, clique de escala ativo, Warm Studio e subdivisão 1. Repetir a 60, 100 e 200 BPM. Registrar o primeiro acorde, a primeira nota e o primeiro clique. Repetir depois entrando com escala em uma base já em curso. Nesse segundo caso, a entrada no próximo pulso é intencional.

**Executado em isolamento.** Agenda original com 37 pares por velocidade. O primeiro acorde foi marcado a 60 ms. A nota e o clique entraram um pulso depois. Após a entrada, os pares se mantiveram juntos. A contraprova de partida comum zerou o desvio inicial. **Aceite proposto** — mesmo instante para todos na partida conjunta, apenas um clique acentuado e diferença agendada de até 1 ms. Conferir a entrada durante a execução separadamente no navegador.

### T2 · Interrupção e recuperação

Usar a mesma configuração. Em uma simulação com chamadas a cada 25 ms, suprimir os ciclos de índice 48 até 62, retomando no 63. A janela de indisponibilidade vai de 1,200 até 1,575 s. Comparar todos os pares por 10 s. Em contraprova.json, gap liga a interrupção e common arma o início e a recuperação em conjunto. shift_ms registra a espera global, max_pair_ms a maior diferença entre clique e melodia por índice nas partes comuns das listas.

| BPM | Maior diferença na V20 | Diferença com recuperação conjunta | Espera adicionada no experimento |
|---:|---:|---:|---:|
| 60 | 290 ms | 0 ms | 290 ms |
| 100 | 190 ms | 0 ms | 190 ms |
| 200 | 265 ms | 0 ms | 265 ms |

**Aceite proposto** — nenhuma fila deve reiniciar sozinha. Se houver atraso inevitável, sinalizar pausa, preservar a posição e repetir a volta incompleta. A contraprova não simula esvaziamento físico das filas. Incluir testes de aba em segundo plano, rolagem e troca de dispositivo.

### T3 · Duração e ataque

Ouvir os arquivos 01 sem a banda e cantar as quatro notas. Em cada troca, marcar o instante em que deixou de ouvir a anterior. Comparar o fim percebido com o fim programado e com a posição do cursor. Repetir em síntese leve e com a futura sustentação longa. Confirmar a grafia com TM.

| Timbragem | Mi | Si | Dó | Lá |
|---|---:|---:|---:|---:|
| Guitarra, fim direto após ataque programado | 3,119 s | 2,942 s | 3,305 s | 3,304 s |
| Nylon, fim direto após ataque programado | 3,118 s | 2,943 s | 3,304 s | 3,304 s |

O fim usa o menor valor entre duração solicitada mais soltura e tempo disponível após o deslocamento e a transposição, menos 8 ms. A envoltória perde nível antes disso. O limite calculado do controle é 2,4 s com piano e 2,5 s com nylon na base nos pares avaliados. Para testar o motivo, manter o ataque no tempo certo e substituir somente o trecho sustentado por uma fonte mais longa. Sem reataque no fim do arquivo, sem alterar o MIDI ou encurtar a duração escrita.

### T4 · Repetição, registro e vozes

Arquivos 02 com 16 semicolcheias a 60 BPM, distância de 250 ms e sustentação de 220 ms. Tocar quatro vezes MIDI 64, quatro vezes 59, quatro vezes 40 e concluir com 40, 64, 40, 86. Conferir se há 16 ataques distinguíveis, especialmente os cinco Mi graves consecutivos. Examinar o salto da sexta corda solta para a primeira na casa 22. Testar o corte da mesma corda com rampa entre 8 e 15 ms e comparar com a cauda atual. Uma corda diferente pode seguir vibrando se a notação permitir.

Arquivos 03 com a tríade de Dó por 2,2 s, intensidade 0,90 e primeira voz a 80% dessa intensidade. Comparar bloco, duas mãos e batida rápida. Esperam-se 0 ms em bloco e até 15 ms entre vozes na batida. No nylon o modo duas mãos repete o bloco. Anotar estalos, duplicação de grave, sensação de arpejo involuntário e excesso de caudas. Ainda não houve escuta.

### T5 · Banda e inteligibilidade

Ouvir na ordem 01, 04, 05, 06. Repetir os pares A e B em ordem invertida sem revelar a regulagem. Usar primeiro a balada e depois a bossa. Testar I se a base ficar fraca em B. Com a mesa real, mutar separadamente bateria, baixo e piano, voltando sempre à configuração anterior. Por fim comparar R com a mesma mesa seca. Na bossa, concentrar a comparação no segundo ataque do piano, no passo 3.

| Mediana da razão melodia/banda, quatro compassos | A | I | B |
|---|---:|---:|---:|
| Guitarra, balada, primeiros 250 ms | −6,00 dB | −1,94 dB | −0,08 dB |
| Guitarra, balada, 750 a 1.000 ms | −6,33 dB | −3,23 dB | −0,32 dB |
| Nylon, bossa, primeiros 250 ms | −5,96 dB | −1,90 dB | −0,04 dB |
| Nylon, bossa, 750 a 1.000 ms | −16,36 dB | −12,10 dB | −10,46 dB |

**Decisão auditiva proposta** — pedir ao músico que reproduza ou cante as quatro chegadas, registre quantas ouviu e conte o pulso por duas voltas. Se errou, repetir com melodia isolada para separar dificuldade de execução e mascaramento. Só escolher uma mesa após comparar clareza, estabilidade do pulso, fadiga e preferência. Igualdade de RMS não prova inteligibilidade.

### T6 · Metrônomo e captura

O teste isolado de tick aplica atrasos de 0, 5 e 20 ms a cada reagendamento de 1 s durante 60 intervalos. Os atrasos finais foram 0, 300 e 1.200 ms. A simulação mede a sensibilidade da função. Obter a distribuição real em navegador.

Para a captura futura, registrar BPM, taxa, saída, tempo planejado, tempo enviado a start(), índice de amostra detectado e instante da atualização visual. Gravar o clique separado, depois a nota, depois a soma, com a mesma origem de tempo. Comparar 60 pulsos e um ensaio de cinco minutos. A diferença entre start e grade mede erro de agendamento. A diferença entre ataque capturado e grade inclui a latência da cadeia e o ataque do timbre. Reportar a mediana desse erro, o percentil 95 do desvio absoluto após retirar a mediana e a inclinação em ms/minuto. Para latência física usar retorno de áudio calibrado. Para quadro visual usar vídeo com referência comum.

**Metas iniciais de EI** — erro agendado até 1 ms, resíduo do clique no percentil 95 até 10 ms e deriva até 2 ms/min em regime estável. Para o cursor, alvo de até 33 ms após compensar a saída. Registrar separadamente a demora natural de cada timbre. São critérios propostos, sem certificação no aparelho.

### T7 · Falha, cancelamento e níveis

O teste de banco indisponível remove a guitarra da memória e marca erro. A síntese substituta disparou dois osciladores. O teste de parada imediata cancelou dois cliques futuros no tempo zero, sem fontes ativas. Ainda testar falha de uma entrada durante a carga, nova tentativa, cache limpo durante preparação e silêncio após salto. Confirmar que outro canal continua disponível e que o aviso indica qual timbre mudou.

Testar mestre em 0, 30, 60 e 100%, canais individualmente em 0 e 100%, mesa A, B, R e todos em 100%. Usar captura digital para extremos, mantendo o volume físico baixo. Verificar 0% sem sinal após a rampa, valores finitos, alertas de pico, clipping e bombeamento na volta. Como referência de trabalho, procurar pico de amostra até −3 dBFS nas condições normais e pico verdadeiro até −1 dBTP na saída, medido com sobreamostragem. O modelo seco não valida esses limites. Testar também Rock Drive com 20 vozes de piano programadas simultaneamente.

### T8 · Player de tablatura, requisito futuro

A = tempo 4 inclusivo e B = tempo 12 exclusivo. O zero da tabela é a primeira entrada em G. Para contar desde o início de C, somar 4 s nesta execução. A fórmula usada é 480/BPM segundos por volta. Calcular com precisão integral e arredondar apenas a apresentação.

| Volta | BPM | Si em G, s | Dó em Am, s | Fim, s |
|---:|---:|---:|---:|---:|
| 1 | 60 | 0,000 | 4,000 | 8,000 |
| 2 | 60 | 8,000 | 12,000 | 16,000 |
| 3 | 60 | 16,000 | 20,000 | 24,000 |
| 4 | 62 | 24,000 | 27,871 | 31,742 |
| 5 | 64 | 31,742 | 35,492 | 39,242 |
| 6 | 66 | 39,242 | 42,878 | 46,515 |
| 7 | 66 | 46,515 | 50,151 | 53,787 |

As sete durações calculadas conferem com o JSON da Direção. Testar 14 ataques da frase no ciclo completo, 56 pulsos, nenhuma entrada de F dentro do intervalo e um único Lá em F ao sair. Manter 66 BPM na saída, hipótese a confirmar pela DE-01. A entrada do compasso 4 deve ocorrer em 53,787390 s a partir de A. Não há contagem extra por pausar, saltar ou ouvir apenas parte de uma volta.

## 4. Contrato sonoro proposto para EI

- **Relógio** — Um AudioContext e uma posição em semínimas por transporte integrado. Cada evento conserva identificador, posição, duração, corda, casa, MIDI, técnica, intensidade, origem do ritmo e grupo de vozes. Sem ritmo confirmado, identificar a grade como aproximada. Converter tempos em segundos por segmentos de BPM. Mudar a velocidade altera a agenda e o fim das notas. A taxa das amostras serve à altura. Confirmar o mesmo MIDI a 60, 66 e 100 BPM.
- **Início** — Preparar os bancos, verificar se o pedido continua válido e aguardar áudio ativo. Criar uma geração única e um instante inicial comum, por exemplo 120 ms à frente. Alimentar uma fila a cada 25 ms com horizonte de 100 ms. Gerar clique, acorde e melodia do mesmo evento de tempo. O cursor e o braço leem a posição do áudio a cada quadro.
- **Pausa** — Congelar posição e contador. Se o contexto é exclusivo, reduzir o ganho suavemente e suspender o conjunto. Registrar o instante efetivo da suspensão. Na retomada, retomar o contexto sem recriar ataques já tocados. Se o contexto continuar ativo, invalidar a fila, salvar o ponto e reconstruir somente a parcela restante com entrada suave e deslocamento de amostra ajustado pela taxa.
- **Salto e troca de arquivo** — Invalidar a geração, cancelar fontes futuras e atualizações visuais, cortar vozes antigas com rampa de 8 a 15 ms e limpar a reverberação do trecho. Em pausa, mover só o cursor. Em reprodução, reiniciar todos os canais na nova posição. Descartar respostas assíncronas antigas. Parar deve restaurar a posição inicial sem reviver caudas congeladas.
- **Volta** — Agendar apenas eventos de [A,B). No fim aplicar o novo andamento à próxima volta, limitar ao teto e não reaproveitar eventos fora do trecho. Amortecer a mesma corda antes do novo ataque. Preservar caudas curtas compatíveis em cordas distintas na execução contínua. No retorno B→A cortar resíduos incompatíveis e reiniciar o fragmento. Se A cair no meio de uma nota, oferecer retomada sustentada ou reataque de estudo identificado. Ao desligar o ciclo, seguir por B uma única vez, sem limpar caudas compatíveis.
- **Articulação** — Notas simultâneas compartilham instante. Ligadura de duração mantém a mesma voz. Hammer-on e pull-off usam transição suave, com segundo ataque reduzido se necessário. Slide usa trajetória contínua de altura. Bend usa curva em semitons, incluindo retorno quando escrito. Sem intervalo ou duração definidos, sinalizar aproximação e pedir revisão. Testar notas repetidas com palhetadas distintas, ligado sobre a fronteira, slide de dois semitons e bend de um tom com retorno.
- **Falha de prazo** — Se uma fila perder o horizonte, interromper o conjunto no último ponto confirmado, cancelar os agendamentos pendentes, reconstruir a grade em um novo marco e indicar retomada. A contraprova desloca as filas em memória para quantificar a diferença. Na implementação será necessário tratar fontes já enviadas ao dispositivo.

## 5. Como repetir as medições

Extrair o pacote de ensaios e usar uma cópia do pacote original da DE-01. Na raiz de execução manter upload/Braco_Livre_V20.html, upload/estudio-de-solos.html, BL-001_teste_player.json e tests.cjs do pacote original. Colocar a pasta scripts dos ensaios nessa raiz. Usar Node.js, Python 3, NumPy, SciPy e FFmpeg com FLAC e MP3. Os resultados são gerados na pasta corrente.

```bash
node tests.cjs
python3 scripts/decodificar.py
node scripts/agenda.cjs
node scripts/contraprova.cjs
python3 scripts/medir.py
python3 scripts/comparar.py
```

decodificar.py lê os bancos em memória, decodifica cada MP3 em mono a 48 kHz e produz bancos.json e pcm.npz local. agenda.cjs injeta os metadados em uma cópia do código da V20, simula os nós e registra taxas, horários, ganhos e cortes. O ensaio de partida usa uma nota por pulso. O ensaio de mixagem usa a frase expressa pela Direção com uma nota por compasso. contraprova.cjs compara as filas isoladas e a recuperação conjunta.

medir.py interpola os arquivos à taxa planejada e aplica as rampas de ganho e amortecimento. O ataque é o primeiro valor absoluto a alcançar 10% do pico da voz isolada. O áudio direto considera o fim da envoltória. O nível é 20 log10 do RMS em relação a 1. Em mix.csv, razao_dB compara a melodia à soma de piano, baixo e bateria, excluindo clique. As colunas de canal são anteriores ao master. O pico da soma e os FLAC incluem fatores 0,72 e 0,60. Silêncio usa piso numérico de −180 dB. O render não modela filtros, panorama, ambiente, compressor ou saturação. comparar.py reúne os trechos sem normalização individual e verifica o caso comum. Pequenas diferenças de decodificação são possíveis.

## 6. Registro da escuta pendente

| Data e dispositivo | Mesa e timbre | Levadas | Acertos de 4 por volta | Pulso estável | Corte, estalo ou perda de nota e instante | Preferência e motivo |
|---|---|---|---|---|---|---|
| A preencher | A | Balada / bossa | | | | |
| A preencher | B | Balada / bossa | | | | |
| A preencher | I | Balada / bossa | | | | |
| A preencher | R | Balada / bossa | | | | |

Guardar os resultados por dispositivo e versão. A recomendação de equilíbrio depende dessa escuta e da captura do navegador.
