# Braço Livre | Parecer de áudio SD-001

**Mosaic Tone Lab · SD-01 → DE-01 · 22/12/2026 · Ensaios de sincronismo e mixagem**

**Estado parcial.** A parte técnica foi executada em cópias. Falta avaliar a saída real do navegador com um músico. A decisão recomendada é priorizar um início comum para banda, clique e melodia antes de testar a aula BL-001 com o aluno.

O primeiro tempo é a resposta do exercício. Na partida conjunta simulada da V20 a 60 BPM, o acorde de Dó começou em 0,060 s. A escala e o clique entraram em 1,060 s. O músico que imitar essa entrada terá perdido a troca de acorde. A contraprova em memória eliminou a diferença de agendamento. Nenhuma alteração foi publicada ou aplicada à V20.

## O que o fundador pode comparar agora

O arquivo de 36 segundos compara duas regulagens sem mudar o volume da melodia. Em **0 e 9 s**, ouça a guitarra com a balada. Em **18 e 27 s**, ouça o nylon com a bossa. Em cada par, a segunda versão reduz aproximadamente à metade os controles de acordes, baixo e bateria. Tente cantar o Mi inicial e o Si seguinte sem olhar a tela. O primeiro ponto crítico da bossa fica 0,75 s após o ataque do Mi, quando a base volta a tocar.

São simulações em mono com entradas alinhadas para isolar a questão da mixagem. O áudio não demonstra o erro de partida. O pacote inclui os quatro compassos completos, sons isolados e controles para repetir a comparação.

## Evidência e alcance

- **Medido no sinal** — 83 arquivos decodificados por FFmpeg. Duração, envoltória, transposição, ataque por limiar e nível RMS das reconstruções secas a 48 kHz.
- **Executado em isolamento** — Funções JavaScript originais com relógio virtual, interface simulada e registro de comandos dos nós de áudio. A frase temporizada foi injetada nas funções de nota. O player de tablatura continua pendente. Os testes originais também passaram em 336 formações e 2.412 percursos.
- **Lido no código** — Filtros, panorama, ambiente, dinâmica de saída e transições de transporte. Esses efeitos não foram reproduzidos na comparação seca.
- **Escuta pendente** — Sem avaliação auditiva humana ou captura do dispositivo. O ambiente local não completou a execução em navegador. Nenhum timbre, equilíbrio, estalo ou sincronismo físico recebeu aprovação.

## Achados e decisões

As referências T1 a T8 remetem ao protocolo. P0 impede o uso didático indicado, P1 traz prejuízo importante com alternativa e P2 indica melhoria. Os critérios propostos para o player são requisitos futuros.

| ID e prioridade | Configuração e esperado | Observado e evidência | Recomendação |
|---|---|---|---|
| SD01 · P0 para a aula | T1, Tudo, início parado, BPM vinculados. Acorde, clique e escala entram no tempo 1. | Atrasos de 1.000, 600 e 300 ms a 60, 100 e 200 BPM. O primeiro clique acentuado fica ausente no início. Em 37 pares posteriores por andamento, o desvio relativo ficou abaixo de 0,001 ms. agenda.json, start | EI deve armar os dois grupos antes de preencher as filas. Reservar a entrada no próximo tempo para quem se junta à reprodução em curso. |
| SD02 · P1 | T2, intervalo sem chamadas de 375 ms. Os canais devem voltar no mesmo ponto. | Clique e melodia se separaram em até 290, 190 e 265 ms. A contraprova alinhou os pares com uma espera comum. contraprova.json | Tratar a interrupção no transporte inteiro. Se houver pausa perceptível, indicar retomada e invalidar a volta. A espera não recupera o tempo perdido. |
| SD03 · P1 | T3, uma nota por quatro tempos a 60 BPM. A duração escrita é de 4 s. | As oito notas testadas nos dois timbres terminam entre 2,942 e 3,305 s. Faltam 0,695 a 1,058 s de fonte direta. notas.csv | Manter a duração na linha do tempo. Testar amostras longas ou sustentação sintetizada identificada. Aumentar o controle de sustentação sozinho é insuficiente. |
| SD04 · P1, risco | T5, balada e bossa com piano. O músico deve identificar as quatro chegadas. | Na mesa inicial a melodia está cerca de 6 dB abaixo da banda no ataque. No primeiro Mi do nylon com bossa, a diferença chega a −27,97 dB na janela de 750 a 1.000 ms. mix.csv | Comparar a mesa inicial, uma intermediária e a base reduzida. Se o Mi continuar difícil de seguir, testar menos vozes e menor duração do piano antes de elevar o master. |
| SD05 · P1 para integração | T6, clique independente a 60 BPM. Manter 60 intervalos em 60 s. | Com atrasos artificiais constantes de 5 ou 20 ms por chamada, tick acumulou 300 ou 1.200 ms em 60 intervalos. Sem atraso, 0 ms. agenda.json, timer | O clique do Estúdio deve consumir a mesma grade da V20. Não deixar os dois metrônomos ativos juntos. |
| SD06 · P2 | T4, repetição a cada 250 ms. Distinguir ataques nos graves e nos saltos. | Fontes de 363 ms se sobrepõem por 113 ms. No Mi grave da guitarra o limiar surge em 26,38 ms, contra 5,23 ms no nylon. notas.csv | Testar amortecimento por corda. Verificar o começo da amostra 40 antes de compensar. A duração compartilhada inclui uma cauda em queda. |
| SD07 · P2 | T4, Dó em bloco, duas mãos e batida rápida. O controle deve produzir diferença quando disponível. | Duas mãos adiciona MIDI 36 ao piano. No nylon, bloco e duas mãos geram as mesmas seis vozes. acordes.csv | Exibir duas mãos para piano ou explicar a equivalência no nylon. Não apresentar a batida rápida como dedilhado independente. |
| SD08 · P2 | T7, banco indisponível. Preservar o estudo e informar o timbre efetivo. | Com erro de banco simulado, o Mi acionou dois osciladores. Uma rejeição na carga de uma entrada pode descartar o banco inteiro. agenda.json, fallback e loadSampleBank | Identificar o canal em síntese e oferecer nova tentativa. Fixar o timbre durante a volta para evitar troca no meio da frase. |

## Causa da diferença de tempo

Na V20, toggleStudioTransport inicia a base antes da escala. startJamLooperNow já processa o primeiro passo, pois a partida em 60 ms cabe na janela de 90 ms. A condição do clique depende de a escala estar ativa com a base ou do kit de metrônomo. Com Warm Studio, ela ainda é falsa. Ao entrar, startScaleLoopNow encontra a base tocando e usa nextTempoBeat. O primeiro tempo já passou pela fila. Isso explica a diferença de um pulso, proporcional ao BPM.

Os agendadores da escala e da banda usam o mesmo AudioContext, com chamadas a cada 25 ms e janelas de 100 e 90 ms. Cada um redefine o próprio instante quando se atrasa mais de 150 ms. No ensaio T2 a 60 BPM, o segundo ataque da melodia continuou em 2,060 s e o clique passou a 2,350 s. É uma mudança de fase após a interrupção. Já o clique do Estúdio usa setTimeout relativo e pode acumular atrasos a cada chamada.

A contraprova preparou as duas filas em 0,060 s e, após perda de prazo, deslocou ambas pelo mesmo valor. Em seis cenários, o início e os pares coincidiram ao milissegundo. Ainda houve pausas globais de 290, 190 e 265 ms sob carga simulada. É preciso testar cancelamento de fontes futuras, caudas, cursor e contagem de voltas em dispositivo.

## Inventário e caminho do som

| Banco | Entradas | Uso e limites |
|---|---:|---|
| Guitarra limpa | 17 | MIDI 40 a 88, espaçamento de 3 semitons |
| Violão de nylon | 17 | MIDI 40 a 88, mesma distribuição |
| Piano de cauda | 17 | MIDI 36 a 84, espaçamento de 3 |
| Baixo elétrico | 12 | MIDI 28 a 58 de 3 em 3, mais 60 |
| Salamander | 20 | 4 bumbos, 6 caixas, 4 chimbais fechados, 4 abertos e 2 aros |

O HTML incorpora os MP3. prepareSelectedAudio solicita melodia, acorde, baixo e, para Warm Studio, bateria. loadSampleBank decodifica até quatro entradas por lote por banco e guarda resultados e erros. Os bancos tonais usam uma camada por referência. prepareBuffer procura o primeiro nível absoluto de 0,001 em até 150 ms, recua 24 amostras e estima ganho pelos primeiros 250 ms. A bateria conserva o início e o ganho de origem. Com dinâmica natural, o kit alterna duas tomadas por camada. O chimbal fechado amortece o aberto em 25 ms.

O motor seleciona a referência MIDI mais próxima. A taxa é 2 elevada a (MIDI desejado − referência)/12. A transposição usual dentro da faixa é de até um semitom. A taxa altera também o tempo disponível. As 63 amostras tonais duraram 3,129 s na decodificação. A bateria variou de 0,452 a 2 s. Cordas diferentes com o mesmo MIDI compartilham a mesma gravação. O timbre não comprova a digitação.

A síntese leve usa osciladores harmônicos para melodia, acordes e baixo. Guitarra e nylon compartilham a combinação básica sintetizada e têm tempos de soltura distintos. As opções eletrônicas e de percussão usam tons e ruído filtrado. O clique da V20 é sintetizado, com acento e duração de 27 ms. O Estúdio usa 1.000 Hz e para o oscilador após 60 ms.

**Créditos declarados na V20.** FluidR3 GM de Frank Wen, distribuído por Benjamin Gleitzman em [MIDI.js Soundfonts](https://gleitz.github.io/midi-js-soundfonts/), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Salamander Drumkit](https://github.com/studiorack/salamander-drumkit) de Alexander Holm, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). A edição da V20 selecionou, ajustou e converteu as amostras. As referências SD-001 acrescentam transposição, envelopes, mixagem mono e cortes. As adaptações da bateria mantêm a mesma licença. A atribuição reproduz os créditos fornecidos. Não foi feita auditoria externa de licenças.

## Diagnóstico por canal

**Melodia.** Em Mi, Si, Dó e Lá, os ataques medidos no sinal reconstruído surgiram em 7,65 / 4,40 / 9,44 / 4,92 ms na guitarra e 6,25 / 4,15 / 5,10 / 4,65 ms no nylon. A queda do Mi entre a primeira e a última janela de 250 ms do primeiro segundo foi de 13,52 dB e 23,43 dB, respectivamente. Isso favorece testar primeiro a guitarra na frase lenta. A preferência auditiva segue aberta.

**Acordes.** Na tríade de Dó, o piano usa 48, 60, 64 e 67. O nylon usa 48, 55, 60, 64, 67 e 72. Ambos duplicam o Mi 64 da melodia. A batida abre em 45 ou 75 ms. A V20 não oferece um sequenciador de dedilhado nota a nota. A soltura nominal de 480 ms do piano e 380 ms do nylon pode atravessar a troca de acorde, mesmo com o fim da sustentação antecipado em 12 ms.

**Baixo, bateria e clique.** O baixo ocupa o centro, encurta a nota conforme a levada e amortece a anterior em 18 ms se necessário. Em tônica/quinta o código 8 também produz a quinta. A oitava aparece em groove_walk. No primeiro ataque da balada com guitarra, os níveis secos por canal foram −25,0 dBFS na melodia, −27,8 nos acordes, −24,6 no baixo, −21,7 na bateria e −44,4 no clique. A bateria merece a primeira comparação em mudo. O clique curto exige escuta mesmo com RMS baixo.

**Mesa e ambiente.** Mudo prevalece sobre Solo. Um Solo silenciado pode calar a mesa inteira. Os canais recebem filtros, panorama e ambiente por convolução de 480 ms. A soma passa por ganho 0,72, compressor, master e curva suave de proteção. O medidor usa picos de amostras. O ensaio seco deixa em aberto o mascaramento pelo ambiente, o efeito do compressor e os picos entre amostras.

## As sete levadas em quatro compassos

| Levada | Ataques de acorde | Baixo | Peças de bateria acionadas | Máximo de vozes de piano simultâneas, com caudas |
|---|---:|---:|---:|---:|
| Pop / Balada | 16 | 20 | 56 | 12 |
| Pop / Rock Drive | 32 | 32 | 56 | 20 |
| Bossa Nova / MPB | 20 | 16 | 100 | 16 |
| Soul / R&B | 16 | 20 | 60 | 12 |
| Reggae / Skank | 16 | 24 | 48 | 4 |
| Baião / Xote | 24 | 24 | 96 | 16 |
| Balada lenta 4/4, identificador slow_68 | 8 | 20 | 64 | 8 |

Cada ataque de piano em bloco gera quatro fontes. Os testes de levada injetaram o estado conjunto antes do primeiro passo, com 16 cliques por sequência. Em semicolcheias de 0 a 15, a balada ataca nos passos 0, 6, 8 e 12, com caixa em 4 e 12. A bossa ataca em 0, 3, 6, 10 e 13, com aro em 2, 5, 8, 11 e 14 e chimbal em todos os passos. No passo 3 da bossa coincidem acorde, bumbo e chimbal. É o ponto em que o Mi do nylon já perdeu boa parte do nível inicial.

## Encaminhamento pela Direção

**Para EI** — Usar T1 e T2 como testes de regressão. Aplicar o contrato de transporte e os limites de ensaio do protocolo. Preservar a partida independente da prática livre.

**Para TM** — Confirmar se a aula aceita decaimento natural antes do fim do compasso ou exige demonstração audível por quatro tempos. Avaliar se devemos omitir o Mi 64 do piano em C durante a demonstração e preservar a terça em outra oitava. Confirmar quais notas em cordas diferentes podem continuar soando e quando um ligado cruza o início do trecho.

**Próxima decisão do fundador e DE-01** — Priorizar a partida comum e a recuperação conjunta no ensaio de engenharia. Manter as regulagens como opções de teste até que um músico identifique as quatro notas com a banda. A V20, os presets Mosaic e a publicação permanecem fora das alterações.
