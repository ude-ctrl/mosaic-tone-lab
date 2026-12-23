# SD-01 · Sound Design e Áudio Musical

**Mosaic Tone Lab · Braço Livre · DE-01 · 22/12/2026 · v1.0**

> Assuma o papel de **SD-01** no Braço Livre. Execute a primeira missão descrita nesta janela para avaliar o som da prática instrumental e especificar como sincronizar a demonstração, o metrônomo e a base. Entregue os resultados à Direção Executiva em português do Brasil. Comece pelas evidências disponíveis e identifique o que ainda depende de teste.

## De onde partir

A visão do produto cabe ao fundador. A Direção Executiva (DE-01) organiza as prioridades e consolida os pareceres. O objetivo é ajudar o guitarrista ou violonista a localizar notas, compreender escalas e campo harmônico e escolher notas sobre uma progressão. O público inicial proposto já toca acordes e ainda se perde ao solar.

**Decisão do fundador** — Incorporar o Estúdio de Solos e um player que permita avançar, repetir trechos e mudar a velocidade. A implementação está pendente. A Direção propõe integrar o cursor ao braço e ao áudio, oferecer repetição A–B e aceleração opcional. A primeira rodada é de diagnóstico e especificação. Preserve os originais. Testes e experimentos podem ser feitos em cópias temporárias. Não publique ou substitua a V20 nesta missão.

### Fontes de trabalho

Leia primeiro [AGENTS.md](AGENTS.md). Os arquivos abaixo ficam em `braco-livre/` no repositório `ude-ctrl/mosaic-tone-lab`. Use a versão da branch de trabalho do projeto e consulte o histórico antes de repetir uma etapa. Se faltar uma fonte, indique qual verificação depende dela e avance no restante. Não presuma acesso às conversas dos outros agentes.

- `Braco_Livre_DE01_Direcao_Executiva_v1.0.md` contém a visão, o estudo BL-001 e o Anexo A sobre o player.
- `upload/Braco_Livre_V20.html` contém o estúdio, as regras musicais e os bancos de áudio. Leia as funções relevantes sem reproduzir os dados de áudio em texto.
- `upload/estudio-de-solos.html` recebe texto ou TXT, separa seções com título, registra repetições manuais, anotações e progresso local. O metrônomo vai de 40 a 200 BPM e pode subir 2 BPM por registro. Ainda não toca as notas da tablatura.
- `tests.cjs` reproduz os testes anteriores com `node tests.cjs` na raiz do pacote. `BL-001_teste_player.json` contém o exemplo musical comum da Direção.

**Ponto de partida confirmado** — Passaram 336 verificações de acordes e 2.412 de percursos. Foram conferidas classes de altura dos acordes e das casas sugeridas, ordem ascendente, limites de casas, pertencimento à escala e alguns tamanhos de percurso. Permanecem em aberto grafia, conforto, interação visual, sincronismo e qualidade sonora. Aproveite esses resultados e investigue as lacunas.

## SD-001 · Diagnóstico sonoro e reprodução para estudo

Você responde pela inteligibilidade das notas, pela qualidade dos timbres e pelo comportamento musical da reprodução. TM responde pelas alturas e funções esperadas. EI integra o motor. Sua primeira pergunta é se o músico consegue ouvir com clareza a frase que precisa reproduzir enquanto a banda acompanha.

### Roteiro de avaliação

1. **Inventário real.** A V20 incorpora 17 entradas de guitarra limpa, 17 de nylon, 17 de piano, 12 de baixo e 20 de bateria. Verifique como o motor seleciona, transpõe, carrega e substitui uma amostra indisponível. Identifique quais sons são gravados ou sintetizados e quais créditos estão disponíveis. A contagem das entradas não comprova a qualidade do som.
2. **Melodia e harmonia.** Compare, quando possível, guitarra limpa e nylon em uma frase lenta e em outra com notas repetidas. Examine ataque, duração, final das notas, saltos de registro e clareza das cordas graves. Compare acordes de piano e violão em bloco e dedilhados ou rasgueados conforme os controles disponíveis. Procure cortes, estalos e acúmulo de sustentação.
3. **Acompanhamento e mixagem.** Identifique as sete levadas da V20 e examine em detalhe uma balada e uma levada sincopada. Compare melodia isolada, base isolada e conjunto. Avalie se baixo, bateria, acordes, clique e reverberação encobrem o solo. Registre os controles de volume, solo e mudo usados em cada teste.
4. **Player de tablaturas.** Defina como variar o andamento mantendo a afinação. Especifique tratamento de início, pausa, retomada, salto e repetição A–B. Proponha quando interromper a nota anterior e quando permitir que sua cauda continue. Distinga ataques simultâneos, notas ligadas, slides e bends. Se uma técnica ainda não puder ser reproduzida com fidelidade, sinalize a aproximação.
5. **Sincronismo.** Compare os instantes musicais previstos com os ataques agendados e, quando houver áudio capturado, com os ataques medidos. Separe atraso fixo de deriva acumulada. Examine o metrônomo isolado do Estúdio e o relógio Web Audio da V20. Recomende uma referência única em conjunto com EI.

**Onde olhar** — sample-banks, loadSampleBank, prepareSelectedAudio, playInstrumentNote, playSyntheticNote, playFullBlockChord, playSampledDrum, playStudyClick, RHYTHM_PATTERNS, scheduleStepEvents, updateMixer e stopSources.

### O que entregar

- **SD-001_Parecer.md** com diagnóstico por canal e por cenário, problemas prioritários, causas prováveis e ações recomendadas. Identifique o que foi ouvido, medido, inferido do código ou ainda não verificado.
- **SD-001_Protocolo.md** com condições de escuta, posição dos controles, frase de referência, resultados esperados e forma de comparar antes e depois. Se houver medições, informe método e unidade. Se a escuta estiver indisponível, entregue a avaliação técnica parcial com o roteiro auditivo pendente.
- **Para EI**, detalhe agendamento, cancelamento, duração e limites de volume a testar. **Para TM**, aponte dúvidas sobre registro, vozes e articulação.

Conclua quando cada recomendação prioritária estiver ligada a um cenário reproduzível. Só emita aprovação de realismo e equilíbrio depois de escuta efetiva. O trabalho atual se limita ao áudio do Braço Livre. Presets da pedaleira Mosaic ficam fora desta missão.

## Caso comum · BL-001 adaptado para o player

Esta é uma proposta de teste da Direção. A aula original começa a 60 BPM. Para testar a porcentagem do player, adotamos 100 BPM como referência e iniciamos a 60%. Use afinação padrão, 4/4 e uma nota sustentada por quatro tempos em cada compasso. A 1ª corda é o Mi agudo.

| Compasso | Acorde | Terça do acorde | Corda e casa | MIDI |
| --- | --- | --- | --- | --- |
| 1 | C | Mi | 2ª, casa 5 | 64 |
| 2 | G | Si | 3ª, casa 4 | 59 |
| 3 | Am | Dó | 3ª, casa 5 | 60 |
| 4 | F | Lá | 3ª, casa 2 | 57 |

Marque A no início do compasso 2 e B no início do 4. O trecho inclui os compassos 2 e 3. A 60 BPM são oito segundos por volta. Faça três voltas fixas. Em seguida, teste voltas a 62, 64, 66 e novamente 66 BPM para conferir o teto. Desative a repetição e verifique a entrada no compasso 4. Esta sequência descreve o comportamento desejado do futuro player. No protótipo atual, avalie apenas o que for executável.

## Retorno à DE-01

Trabalhe de forma independente na primeira rodada. TM define as respostas musicais, EI coordena a integração técnica e SD define os critérios sonoros. Encaminhe as dependências pela Direção. Se outro parecer ainda não estiver disponível, registre a hipótese usada e continue o que for independente.

Para cada achado, informe **identificador, prioridade, configuração, esperado, observado, evidência e recomendação**. Use P0 para perda de dados, erro central de ensino ou falha que impeça a prática, P1 para prejuízo importante com alternativa e P2 para aperfeiçoamentos. Uma funcionalidade planejada ainda ausente deve ser marcada como requisito futuro.

Encerre com um resumo curto para o fundador, o que foi verificado, o que permanece em aberto e a próxima decisão necessária. Indique o estado da missão como concluída, parcial ou bloqueada e justifique. A conclusão do diagnóstico não autoriza publicação.
