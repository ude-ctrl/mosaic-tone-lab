# EI-01 · Engenharia e Implementação

**Mosaic Tone Lab · Braço Livre · DE-01 · 22/12/2026 · v1.0**

> Assuma o papel de **EI-01** no Braço Livre. Execute a primeira missão descrita nesta janela para mapear a integração do player de tablaturas e preparar testes reproduzíveis. Entregue os resultados à Direção Executiva em português do Brasil. Comece pelas evidências disponíveis e identifique o que ainda depende de teste.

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

## EI-001 · Arquitetura, testes e integração da tablatura

Você responde pela engenharia do produto. TM define as expectativas musicais e SD avalia a sonoridade. Sua primeira pergunta é como fazer uma única posição musical controlar som, tablatura, braço e base, sem prejudicar o estudo livre.

### Roteiro de engenharia

1. **Reconstrua o funcionamento atual.** Mapeie entrada, estado, renderização, reprodução e persistência em ambos os HTMLs. Localize duplicações, dependências externas e riscos de regressão. Verifique quais controles realmente aparecem após a inicialização. A função bindMinimalPractice remove os elementos de orientação. Avalie o efeito sem reativá-los nesta etapa.
2. **Teste a importação.** Use texto colado, TXT, seção com título, bloco isolado sem título, cifras misturadas e partes repetidas. Hoje uma tablatura sem título gera zero partes. Proponha reconhecer um bloco válido como parte única. Teste casas de dois dígitos, cordas soltas, simultaneidade e caracteres de técnica. Preserve o texto original e indique símbolos que exigem revisão.
3. **Especifique os dados.** Separe música, seção, parte, evento e nota. Um evento pode conter várias notas. Identifique origem no texto, corda, casa, início, duração, técnica, afinação e fonte do ritmo. Preserve a corda indicada mesmo quando outra produz a mesma altura. Uma grade sugerida deve ser editável e identificada como aproximada até confirmação.
4. **Defina o controle do player.** Especifique tocar, pausar, retomar, parar, clicar na tablatura, avançar e voltar por evento, parte e compasso conhecido. Planeje repetição finita ou contínua, contagem de voltas completas, velocidade fixa e aceleração com teto. Documente pausas, saltos durante uma volta, saída de A–B, troca de arquivo e limpeza de notas agendadas. Use o relógio de áudio como referência para a interface. Combine as fronteiras de tempo com SD.
5. **Preserve a experiência atual.** Planeje como manter posições, progressos, anotações e BPM por música sem misturar estudos de títulos iguais. Inclua regressões para prática livre, troca de tom, reprodução conjunta, teclado e telas pequenas. Separe verificação em navegador, testes isolados e inspeção estática.

**Onde olhar** — No Estúdio, parse, draw, rep, tick e persist. Na V20, bindIntegratedPractice, bindMinimalPractice, renderFretboard, scaleScheduler, schedulerLoop, applyTempo, scheduleStudioVisual, toggleStudioTransport e stopStudioPlayback.

### O que entregar

- **EI-001_Integracao.md** com mapa dos dois protótipos, componentes reaproveitáveis, riscos, sequência de implementação reversível e critérios para integrar o primeiro trecho.
- **EI-001_Eventos.json** com exemplo de eventos temporizados e um bloco importado sem duração conhecida. Explique unidades, índices e campos ausentes.
- **EI-001_Testes.md** com entradas, resultados atuais, resultados esperados e estado de execução. Anexe testes reproduzíveis quando criados. Não declare funcionalidade futura como aprovada.
- **Para TM**, liste ambiguidades de interpretação que alteram notas ou grafias. **Para SD**, entregue o formato de eventos e as transições que afetam ataque, sustentação e corte.

Conclua quando o primeiro trecho puder ser especificado do texto ao áudio e cada risco de perda de dados ou dessincronização tiver um teste. Registre o que só poderá ser confirmado após a implementação.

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
