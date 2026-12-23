# Braço Livre · Parecer musical TM-001

**Para o fundador e DE-01** · Mosaic Tone Lab · TM-01 · 22/12/2026 · v1.0  
**Diagnóstico concluído nos cinco eixos.** A V20 e o Estúdio de Solos foram preservados. A publicação continua fora do escopo.

**Decisão recomendada.** Manter a formação de acordes e o cálculo das casas. Corrigir primeiro a oitava de Dó♭ no inspetor. Antes do piloto, separar os dedos de um acorde dos dedos de uma sequência e padronizar os nomes. A BL-001 já tem resposta musical validada. Para o piloto em Dó, abrir **CAGED · forma A · camada escala**. Essa posição contém todas as chegadas pedidas.

O arquivo `TM-001_Casos.json` reúne 28 casos, incluindo controles e requisitos futuros. Os 13 achados atuais se distribuem em 1 P0, 9 P1 e 3 P2. Cada caso inclui configuração, observado, esperado, fundamento, evidência, recomendação e pendência.

## 1. Onde o aluno pode aprender algo incorreto

### P0 · G01 · O inspetor informa outra oitava

**Reprodução.** Escolher Mi♭ menor natural, tríades, piano em bloco e baixo fundamental/quinta. Em “Campo harmônico”, acionar “Ouvir” no ♭VI, C♭. Em “Opções da base”, conferir as vozes do inspetor. Repetir com violão de nylon. Abaixo estão os textos gerados pelas funções e os números enviados ao gerador de notas.

| Parte | MIDI de referência | V20 | Correto |
|---|---|---|---|
| Piano | 59 66 71 75 | Cb3 Gb4 Cb4 Eb5 | **Cb4** Gb4 **Cb5** Eb5 |
| Violão | 47 54 59 63 66 71 | Cb2 Gb3 Cb3 Eb4 Gb4 Cb4 | **Cb3** Gb3 **Cb4** Eb4 Gb4 **Cb5** |
| Baixo, fundamental e quinta | 47 54 | Cb2 ↔ Gb3 | **Cb3** ↔ Gb3 |

O Dó central é C4, MIDI 60. Abaixá-lo um semitom produz C♭4, MIDI 59, enarmônico de B3. O inspetor anexa a oitava de B ao nome C♭. Um aluno que toque C♭3 seguirá o rótulo uma oitava abaixo. Classifico como P0 porque a identificação da altura faz parte do objetivo central. [1]

**Extensão.** Em 336 formações × 2 escolhas de instrumento e ataque, 42 configurações apresentaram 61 rótulos de voz incorretos. São 21 formações distintas em Ré♭, Mi♭ e Lá♭ menores. No baixo, 12 das 336 descrições de fundamental/quinta divergem. Não somar essas contagens. O problema é de escrita. Os eventos de acorde conservaram as classes esperadas.

**Correção para EI.** Em `updateChordInspector`, usar a letra natural e o acidente com sinal. Calcular `oitava = (MIDI − valorNatural − alteração) / 12 − 1`, com C D E F G A B valendo 0 2 4 5 7 9 11. Não reduzir a soma módulo 12. Resultado fracionário sinaliza grafia incompatível. Aplicar também ao baixo e aos nomes acessíveis. Aceitar somente se cada rótulo reconstruir o MIDI original. Incluir testes inversos de B♯3 = 60 e C♭4 = 59. Preservar o áudio.

### P1 · Casos para correção

| ID | Configuração e observado | Resposta esperada e teste de correção |
|---|---|---|
| E01 | C maior, CAGED C, “Forma do acorde”, “Dedo”. Para as casas x32010, a V20 indica x11010, com seta na 3ª corda solta. | Para sustentar o acorde, uma opção é x32010 também nos dedos. O indicador não pode ocupar três casas simultaneamente na postura usual. Separar dedos de acorde e percurso. Ocultar a sugestão simultânea até validá-la. |
| G02 | Segunda tônica, maior. O seletor apresenta as duas grafias. O título combina “Dó# Maior (Db)” com Db, Ebm, Fm, Gb, Ab, Bbm e C°. | Usar “Ré♭ maior (Db)” no título e uma única grafia ativa no seletor, na fórmula, no braço e nos acordes. Reservar Dó♯ para uma explicação de equivalência. Repetir no menor. |
| H01 | Em Dó maior, Em e Am recebem “Tônica (Rel)”. O mesmo ocorre nas tétrades. | Mostrar “III menor · mediante” e “VI menor · submediante”. Vincular a relativa menor apenas a Lá menor. Transpor para Sol e verificar Bm e Em. |
| S01 | Ré dórico manual, Dm Gm Dm Gm. O aviso cita Bb, desativa “Mesmo BPM da base” e para o percurso ativo. Ao trocar para quatro Dm o controle volta a ficar disponível, desmarcado. | Associar Bb a Gm nos compassos 2 e 4 e explicar o B natural. Manter a escolha de BPM e o andamento da prática livre. Testar a troca durante reprodução real. |
| S02 | Fá♯ mixolídio sobre F# C# D#m B. O aviso identifica “F”. | Mostrar “Compasso 2 · C# contém E# (terça). A escala tem E natural”. Obter a grafia no acorde. Verificar que D#m fica fora do aviso. |
| S03 | Desligar “Automática”. Escala de Dó menor natural sobre C maior repetido. Não há alerta. | Mostrar E na tríade e Eb na escala. Explicar o contraste e deixar o músico escolher. Repetir com os modos invertidos. |
| E02 | Dó menor harmônica, CAGED A, escala. Na 5ª corda, casas 2 3 5 6, dedos 1 2 4 4. Não há seta de 5 para 6. | Sinalizar a troca de posição ou oferecer outra digitação testada. Conferir a volta. O dedo repetido pode ser intencional. |
| T01 | No Estúdio, inserir [Solo], a linha “C7M Bm7(b5)” e a tab do JSON. A linha desaparece do corpo de estudo. “E7 Am” permanece em teste equivalente. | Preservar linhas desconhecidas, reconhecer cifras da própria V20 e manter o original. Testar também °. A omissão na parte estudável não comprova perda do original salvo. |
| T02 | A mesma tab sem [Solo] gera zero partes. Com o título, uma. | Criar “Parte 1” para bloco reconhecível sem título. Até a integração, inserir [Solo] acima das seis cordas. |

### P2 · Convenções e apresentação

- **G03.** A V20 gera Db Eb Fb Gb Ab Bbb Cb em Ré♭ menor natural. A grafia é válida. Para iniciantes, proponho C# D# E F# G# A B. Em Lá♭ menor, proponho Sol♯ menor natural. Conservar a opção explícita do músico. Se a aula usar Sol♯ menor harmônica, a sensível é F##. Explicar o acidente duplo ou adotar Lá♭ menor harmônica para toda a aula.
- **E03.** Mi maior, CAGED E aberto. O recorte começa E2 F#2 A2. G#2 fica na 6ª corda, casa 4, fora da janela. Foram medidos 29 saltos de grau na camada escala e 8 saltos de nota da tríade na camada arpejo. São transições, não contagens de exercícios. Identificar o recorte regional. Quando a tarefa exigir graus consecutivos, usar 3NPS ou ampliar o recorte.
- **E04.** Em CAGED C, “Escala e acorde sobreposto”, a sincronização marca oito posições para C na região, inclusive o Mi grave solto. A forma x32010 usa cinco cordas. Ao escolher G, os anéis seguem G B D. Distinguir no texto forma fixa, notas do acorde ativo e graus do tom. A camada “Arpejo da tríade” restringe C7M a C E G. Para incluir B, usar a opção de arpejo 7M com a camada escala.

## 2. Respostas musicais para Engenharia

### Grafia e formação por terças · G02–G04 e H01–H03

No temperamento igual de 12 divisões, Dó♯ e Ré♭ na mesma oitava soam na mesma casa. O contexto define a escrita. Em Ré♭ maior, a terça é Fá. Em Dó♯ maior seria Mi♯. Trocar só o título desfaz essa relação. Em Fá♯ maior, **F# G# A# B C# D# E#** está correto, inclusive E#° e E#m7(b5). O grau 7 e o intervalo 7M descrevem a mesma posição aqui. O grau ♭7 indica a sétima menor. [1–3]

| Classe | Maior proposto | Menor natural proposto |
|---|---|---|
| 0 | C D E F G A B | C D Eb F G Ab Bb |
| 1 | Db Eb F Gb Ab Bb C | C# D# E F# G# A B |
| 2 | D E F# G A B C# | D E F G A Bb C |
| 3 | Eb F G Ab Bb C D | Eb F Gb Ab Bb Cb Db |
| 4 | E F# G# A B C# D# | E F# G A B C D |
| 5 | F G A Bb C D E | F G Ab Bb C Db Eb |
| 6 | F# G# A# B C# D# E# | F# G# A B C# D E |
| 7 | G A B C D E F# | G A Bb C D Eb F |
| 8 | Ab Bb C Db Eb F G | G# A# B C# D# E F# |
| 9 | A B C# D E F# G# | A B C D E F G |
| 10 | Bb C D Eb F G A | Bb C Db Eb F Gb Ab |
| 11 | B C# D# E F# G# A# | B C# D E F# G A |

Cada coluna começa na tônica. O JSON fornece as grafias vigentes e propostas, 336 cifras com suas notas e classes, além das 120 combinações de tônica e coleção. Uma aula com centro definido deve propagá-lo a todos os painéis. Uma mudança de escala isolada não deve renomear apenas parte da tela.

| Campo | Tríades | Tétrades |
|---|---|---|
| Maior em C | C Dm Em F G Am B° | C7M Dm7 Em7 F7M G7 Am7 Bm7(b5) |
| Menor natural em A | Am B° C Dm Em F G | Am7 Bm7(b5) C7M Dm7 Em7 F7M G7 |

**H02.** Partindo de cada grau, alternar uma nota incluída e uma pulada, retornando ao início da escala. As duas tabelas mostram as mesmas classes com centros diferentes. A V20 acertou os empilhamentos e sufixos nas 336 formações.

**H01 · Como explicar Em e Am.** Dó maior e Lá menor compartilham a armadura. Em compartilha Mi e Sol com C. Am compartilha Dó e Mi. Ambos podem prolongar a região de tônica, conforme o estilo e a progressão. Em C–Am–Dm–G7–C, Am pode prolongar a abertura. Em G7–Am, com Dó já estabelecido, pode haver resolução deceptiva. Evitar atribuir função ouvida a um cartão isolado. Em Lá menor, C é tônica da relativa maior. “Subtônica” nomeia o grau Sol. [2, 4]

**H03 · Quinto menor.** Em = E G B e Em7 = E G B D pertencem a Lá menor natural. O rótulo “Quinto menor” é adequado. E7 = E G# B D traz a sensível G# que pode subir para A. O intervalo G#–D pode resolver em A–C. Preservar as duas sonoridades e explicitar a alteração. [3, 5]

### Escalas e acompanhamento · S01–S08

Desativar “Automática” para acessar a lista detalhada. Se uma troca de sistema converter a escala, informar qual foi escolhida e como retornar. “Braço completo” é um modo de visualização na interface integrada.

| Coleção | CAGED | 3 notas por corda | 5 desenhos | Diagonal |
|---|---|---|---|---|
| Maior, menor natural, dórico, mixolídio e menor harmônica | Sim | Sim | — | — |
| Pentatônicas maior e menor | Sim | — | Sim | Sim |
| Blues, arpejo 7M e arpejo m7 | Sim | — | — | — |

**S04 e S06 · Ré dórico.** D E F G A B C comporta Dm e G. O B é a sexta maior de Ré e a terça de G. O campo menor oferece Dm e Gm, com Bb. O maior oferece D e G, com F# em D. O par Dm–G não cabe num único campo de Ré da V20. Quatro Dm foram aceitos. Sol mixolídio sobre G–C também passou.

**S05 · Lá menor harmônica.** A B C D E F G# comporta E7–Am. No campo menor surgem Em–Am ou Em7–Am7, com G natural. No maior, E7–A7M introduz C#, chamado Db pelo alerta. O tamanho é global. Seleção de campo e qualidade por compasso é requisito futuro. Não mascarar as diferenças trocando o tom da aula.

**Critérios para avisos · S01, S02, S03 e S07**

1. Comparar cada acorde com a coleção por classe de altura. Guardar compasso, cifra, nome da nota naquele acorde e função local. Um erro de cálculo ocorre se as notas contradizem a fórmula declarada ou a casa produz outro MIDI.
2. Em coleções de sete notas, explicar notas externas à coleção. Uma nota da melodia ausente do acorde pode ser uma tensão deliberada, como Ré sobre C, ou passagem conforme duração e resolução. A escolha do músico permanece livre. [6]
3. Em pentatônicas, blues e arpejos, sinalizar cobertura parcial somente quando útil. Em C D E G A sobre G, falta B. Para improvisar, isso é aceitável. Para acertar a terça de G na BL-001, oferecer B ou trocar a escala. No blues de Lá, Eb é o ♭5 previsto na fórmula. [7]
4. Reservar a correção obrigatória à resposta de uma tarefa específica. Separar o aviso musical do controle de relógio. Em 2.880 combinações de presets, as três coleções verificadas pelo alerta geraram 864 avisos. Em 288 deles pelo menos uma grafia divergiu do acorde. Outros 288 cruzamentos entre maior e menor natural, em sentidos opostos, passaram sem aviso. Esses números dependem dos seis presets e não estimam o uso real.

## 3. Execução no instrumento · E01–E07

As casas abaixo seguem da 6ª para a 1ª corda. Zero indica corda solta e x, corda abafada. Os percursos passaram pelos testes de altura e ordem. O conforto permanece em aberto.

| Sistema | Evidência e controle | O que tocar para validar |
|---|---|---|
| CAGED | 1.800 percursos. Nas 600 formas de acorde, 590 usam somente o dedo 1 nas notas presas de duas ou mais casas distintas. A contagem inclui formas repetidas entre escalas. | C aberto x32010 e F# na forma G, 14 13 11 11 11 14. Sustentar todas as notas. Conferir pestana, alcance e ruído. Se necessário, oferecer forma reduzida preservando a terça. |
| E05 · 3NPS | 420 percursos com 18 notas. Em C, posição 1, 6ª corda em 8 10 12. Na passagem da 3ª para a 2ª, casa 12 para 10, G4 → A4. | Comparar 1–2–4 e 1–3–4 na 6ª. Em Lá menor harmônica, verificar a extensão 6 9 10 na 2ª corda. Não impor uma única solução. |
| E06 · Pentatônicas | 120 percursos de 12 notas. Desenho 1 de Am e C maior compartilha 5–8 / 5–7 / 5–7 / 5–7 / 5–8 / 5–8. A primeira nota A é tônica em Am e grau 6 em C. | Tocar os cinco desenhos. Terminar primeiro em Lá e depois em Dó. Conferir troca de tônica sem mudança de casas. |
| E07 · Diagonais | 72 percursos. Rotas 1, 2 e 3 começam na tônica. As contagens são 3/2/3/2/3/2, 3/2/3/2/3 desde a 5ª e 2/3/2/3/2/3. | Em Am, rota 1, tocar 5 8 10 na 6ª, depois 7 10 na 5ª. Conferir mudança de posição, retorno e chegada em 12 15 na 1ª. |

Todos os 2.412 percursos contêm a tônica. Em 513 das 600 configurações de escala CAGED, a primeira nota é outro grau. Destacar a tônica e evitar tratá-la como início obrigatório. Em 30 configurações da camada escala CAGED há repetição de dedo em casas diferentes da mesma corda sem seta. É um sinal para revisão, não uma prova de desconforto. Para validar fisicamente, começar a 60 BPM, tocar ida e volta em guitarra e violão e anotar notas abafadas, interrupções, extensões e alternativas. Nenhuma posição foi aprovada ergonomicamente nesta rodada.

## 4. BL-001 e Estúdio de Solos · T01–T06

### T03 · Gabarito para EI e SD

Afinação padrão, 1ª a 6ª em MIDI 64 59 55 50 45 40. Alturas reais, Lá4 de referência a 440 Hz. Cada casa acrescenta um semitom. A aula começa a 60 BPM. No ensaio do player, 60% de 100 BPM dá o mesmo andamento.

| Compasso | Acorde | Corda / casa | Altura | MIDI | Hz | Grau em Dó | Papel local |
|---|---|---|---|---:|---:|---:|---|
| 1 | C | 2ª / 5 | Mi4 | 64 | 329,63 | 3 | terça maior |
| 2 | G | 3ª / 4 | Si3 | 59 | 246,94 | 7 | terça maior |
| 3 | Am | 3ª / 5 | Dó4 | 60 | 261,63 | 1 | terça menor |
| 4 | F | 3ª / 2 | Lá3 | 57 | 220,00 | 6 | terça maior |

**T04 · Configuração verificada.** Em C maior, “Só notas do percurso” com CAGED A na camada escala ou 3NPS posição 4 inclui as quatro casas. A posição 1 de 3NPS exclui as quatro com o filtro. Preservar a 2ª corda na casa 5 mesmo havendo Mi4 na 1ª solta. O percurso ascendente da escala não reproduz a frase da aula. Na transferência para G–D–Em–C, esperar B–F#–G–E, com os mesmos graus e qualidades de terça.

**T05 · Ensaio futuro.** Em 4/4, uma nota por compasso, um ataque no primeiro tempo e duração de quatro semínimas. Repetir [4,12) em tempos a partir de zero, incluindo os compassos 2 e 3. A cada volta, Si3 e Dó4 têm ataques separados. O compasso 4 fica fora do ciclo.

| Voltas | BPM | Segundos por volta | Fim acumulado desde A |
|---|---:|---:|---:|
| 1 a 3 | 60 | 8,000000 | 24,000000 |
| 4 | 62 | 7,741935 | 31,741935 |
| 5 | 64 | 7,500000 | 39,241935 |
| 6 | 66 | 7,272727 | 46,514663 |
| 7 | 66 | 7,272727 | 53,787390 |

Somar 480/BPM sem arredondar os intermediários. Para o ensaio, desarmar o ciclo para sair na fronteira final da 7ª volta. Após 14 ataques dentro de A–B, emitir Lá3 uma vez, sem outro Si3. Contando desde o início do compasso 1, a entrada ocorre em 57,787390 s. Sem repetição nem aceleração, os ataques iniciais seriam em 0, 4, 8 e 12 s. Os valores são referências calculadas. A função manual `rep()` ficou em 60 nos três primeiros registros e passou a 62, 64, 66 e 68. O teto de 66 e a execução automática ainda são requisitos futuros.

**Escuta para SD.** Comparar Mi4 preso e solto, Si3 → Dó4 no mesmo timbre e G → G# na comparação Em/E7. No acorde C♭, conferir os registros de G01 e o baixo MIDI 47. No piano em bloco, os ataques têm o mesmo instante programado. No nylon com batida curta e duração de 1 s, os eventos capturados ficaram a 15 ms entre cordas. Conferir ataque, cauda, ausência de nota duplicada na volta, manutenção das alturas ao acelerar e relação entre cursor, base e som. A captura foi anterior à síntese.

### Como interpretar tablatura incompleta

| Entrada | O que preservar e como reproduzir |
|---|---|
| Texto sem ritmo | Com afinação, ordem das cordas e capotraste conhecidos, determinar posições e alturas de partida. Ler 10 como uma casa. Manter a ordem e as ambiguidades. Espaços não definem duração ou BPM. Oferecer grade editável marcada “ritmo aproximado”. Sem tom ou acorde confirmado, deixar grau ou função em aberto. |
| Notas alinhadas | Tratar alinhamento inequívoco como grupo simultâneo. Por exemplo, 2ª/5 e 3ª/5 dão E4 e C4. Não inferir rasgueado. Se a coluna de dois dígitos deixar dúvida, solicitar revisão. |
| Ligadura | Duração entre notas iguais prolonga sem novo ataque. Na 2ª, 5h7 e 7p5 indicam Mi4–Fá♯4 e o inverso, com articulação da mão esquerda. Não inventar uma segunda palhetada. Uma curva sem legenda fica pendente. |
| Bend | 5b7 na 2ª, na convenção de casa-alvo, mantém a casa 5 e eleva 64 até 66. Em 5b, a extensão é desconhecida. Não supor tom inteiro, instante de chegada ou retorno. |
| Slide | 5/7 na 2ª indica 64 → 66 na mesma corda. Produzir transição contínua quando ambos os extremos forem conhecidos. Sem destino ou indicação de novo ataque, deixar esses dados pendentes. |

Para comparar articulações, SD deve contrastar duas notas palhetadas, hammer-on, pull-off, slide e bend com as mesmas alturas de referência quando possível. Em EI, guardar texto, posição, altura-alvo, ataque, tempo e confiança em campos separados. Avançar por evento ou parte. Oferecer salto por compasso somente quando a grade estiver definida. Na pausa ou busca, não contar a volta incompleta.

## 5. Cobertura, reprodução e limites

- **Pacote da Direção.** As duas páginas e a diretriz executiva coincidiram byte a byte com as cópias avulsas. Os identificadores SHA-256 das entradas de teste estão no JSON. Na raiz extraída, executar `node tests.cjs`. Resultado repetido em Node 24.24.0, com zero erros de classes e zero falhas nos critérios originais de percurso.
- **Verificação adicional.** Em cópia temporária, executar o script musical até antes da inicialização, como em `tests.cjs`. Simular os elementos de interface e capturar os argumentos de `playInstrumentNote`. Para cada campo, alternar tríades e tétrades, percorrer `getHarmonicDegreesList()`, chamar `updateChordInspector` e `playFullBlockChord` em piano/bloco e nylon/batida. Comparar os eventos com a grafia, inclusive oitava. No baixo, a referência vem da fórmula do sequenciador.
- **Braço.** Comparação independente de 708 entradas de grau, intervalo e nome em 120 coleções e de 8.142 marcadores gerados em braço completo, casas 0–22, CAGED C, camada escala. Nenhuma divergência sob a grafia da tônica adotada pela V20. O seletor e o título foram cruzados com os dois campos. A correção G02 continua necessária.
- **Percursos e avisos.** Conferidos MIDI, tônicas, dedos, transições e distribuição por corda. Para os avisos, cruzar 12 tônicas × 10 coleções × 2 campos × 2 tamanhos × 6 presets com “Automática” desligada. Os casos personalizados estão no JSON. No Estúdio, executar `parse()` com `tab_teste`, acrescentando títulos e linhas conforme T01 e T02. A repetição manual foi ensaiada com controles simulados.
- **Limites.** A prévia local não abriu no navegador. Os resultados descrevem saídas geradas, sem validação visual final, reprodução audível, medição de latência ou teste em instrumento. Os arquivos de origem ficaram intactos. Não houve integração, publicação nem envio ao repositório.

## Referências para interpretação

1. [Open Music Theory · Pitches and octave designations](https://openmusictheory.github.io/pitches.html) — equivalência enarmônica e oitavas.
2. [Robert Hutchinson · Minor Key Signatures](https://musictheory.pugetsound.edu/mt21c/MinorKeySignatures.html) — relações entre tonalidades.
3. [Robert Hutchinson · Minor Scales](https://musictheory.pugetsound.edu/mt21c/MinorScales.html) — alterações das escalas menores.
4. [Robert Hutchinson · Harmonic Function in Classical Music](https://musictheory.pugetsound.edu/mt21c/HarmonicFunctionInClassicalMusic.html) — leitura funcional de iii e vi no contexto tonal.
5. [Robert Hutchinson · Diatonic Chords in Minor](https://musictheory.pugetsound.edu/mt21c/DiatonicChordsInMinor.html) — subtônica, sensível e acordes do menor.
6. [Berklee · Chord-Tone vs. Chord-Scale Soloing](https://www.berklee.edu/news/chord-tone-vs-chord-scale-soloing) — distinção entre notas-alvo e material de escala.
7. [Berklee PULSE · A Minor Blues Scale](https://pulse.berklee.edu/scales/a-minor-blues-scale.html) — quinta diminuta na escala blues.

## Retorno à Direção

As quatro terças da BL-001 estão corretas e cabem na forma A. A próxima decisão é aprovar a correção prioritária de oitavas, a política de grafia e a separação entre dedos de acorde e percurso. Recomendo que a DE encaminhe os casos à Engenharia e os testes de escuta ao SD. A validação em tela e com instrumento deve preceder a aprovação da experiência de prática.
