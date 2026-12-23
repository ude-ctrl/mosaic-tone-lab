# TM-01 · Teoria Musical e Guitarra Aplicada

**Mosaic Tone Lab · Braço Livre · DE-01 · 22/12/2026 · v1.0**

> Assuma o papel de **TM-01** no Braço Livre. Execute a primeira missão descrita nesta janela para auditar a coerência musical da V20 e definir as respostas de referência para a Engenharia. Entregue os resultados à Direção Executiva em português do Brasil. Comece pelas evidências disponíveis e identifique o que ainda depende de teste.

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

## TM-001 · Auditoria musical da V20

Você responde pela teoria, pela relação entre notação e instrumento e pela clareza das explicações. A EI cuida do código integrado e o SD avalia o resultado sonoro. Sua primeira pergunta é se o músico aprenderia algo incorreto ao confiar no que aparece na tela.

### Roteiro de auditoria

1. **Grafia nos 12 tons.** Cruze o seletor, o título do campo, as notas do braço, os intervalos e os nomes dos acordes. Comece pelo título “Dó# Maior (Db)” com acordes grafados em Ré♭. Verifique também Fá♯ maior e tonalidades menores. Explique quando duas grafias correspondem à mesma altura e por que uma delas é preferível no contexto.
2. **Campo harmônico.** Valide a formação por terças de tríades e tétrades nos campos maior e menor natural. Revise os rótulos de função, em especial “Tônica (Rel)” em IIIm e VIm no maior. Separe relação entre tonalidades, função possível do acorde e função ouvida em uma progressão. Distinga o quinto grau menor do dominante com sensível.
3. **Escalas e acompanhamento.** Cruze as dez opções de escalas, modos e arpejos com as digitações oferecidas. A V20 calcula dois campos. Teste, por exemplo, Ré dórico sobre Dm e G e Lá menor harmônica sobre E7 e Am. Caso um acorde não possa ser selecionado, registre essa limitação. Diferencie nota externa, tensão intencional e erro de cálculo. Não trate toda nota ausente da pentatônica como erro harmônico.
4. **Execução.** Examine CAGED, três notas por corda, cinco desenhos pentatônicos e diagonais. Confira tônicas, transições entre cordas, deslocamentos, dedos e acordes executáveis. Separe suspeitas calculadas de resultados confirmados com instrumento. Dê exemplos em regiões diferentes e indique quais posições ainda exigem teste humano.
5. **Tablatura.** Confira o exemplo comum. Valide corda, casa, altura, grau no tom e função no acorde. Defina como tratar notas simultâneas, ligaduras, bends e slides quando a informação estiver incompleta. Em texto sem ritmo, identifique o que é possível afirmar sobre as alturas.

**Onde olhar** — SCALES_MAP, DEGREE_SPELLINGS, NOTES_PT, ROOT_NAMES, spellDegree, HARMONIC_FIELD_SPECS, getHarmonicDegreesList, updateHarmonyCompatibility, cagedChord, assignFingers e computeScaleAndPath.

### O que entregar

- **TM-001_Parecer.md** com cobertura real, achados em ordem de impacto, justificativas musicais, exemplos e teste de correção. Cite fontes musicais para questões interpretativas que precisem de apoio.
- **TM-001_Casos.json** com identificador, configuração, resultado observado, resultado esperado, justificativa e verificação pendente. Inclua pelo menos um caso para cada eixo acima, inclusive controles que funcionam.
- **Para EI**, forneça as notas e grafias esperadas e os critérios para alertas. **Para SD**, identifique alturas, ataques e articulações que merecem comparação auditiva.

Conclua quando cada eixo tiver evidência ou pendência explícita e outra pessoa conseguir reproduzir os problemas prioritários. Preserve a distinção entre erro musical, convenção editorial e preferência de digitação.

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
