# Braço Livre — Direção Executiva 01

**Mosaic Tone Lab · 22 de dezembro de 2026 · Documento de trabalho v1.0**

**Fundador e responsável pela visão do produto** — ude-ctrl  
**Direção Executiva** — ChatGPT, por designação do fundador  
**Referência** — Braco_Livre_V20.html, preservado sem alterações  
**Situação** — Protótipo funcional em análise. A aula e as prioridades abaixo são propostas da Direção.

**Decisão importante do fundador · 22/12/2026** — Incorporar o Estúdio de Solos ao Braço Livre e desenvolver um player de tablaturas com avanço, repetição de trechos e velocidade ajustável. O [Anexo A](#anexo-a) registra o pedido, o protótipo de referência e os critérios propostos para o primeiro teste. A decisão integra o escopo do produto. A implementação está pendente.

## 1. O que queremos que o músico consiga fazer

Ao ouvir uma progressão, reconhecer o tom, encontrar no braço as notas que formam cada acorde e usá-las para criar uma frase. O primeiro teste de aprendizagem será repetir a ideia em outro tom, com menos ajuda visual.

A hipótese de público inicial é o guitarrista ou violonista que já toca alguns acordes e ainda se perde ao tentar solar sobre uma base. Vamos testar essa hipótese com uma aula curta.

A Direção organiza as prioridades, revisa a coerência musical, define critérios de qualidade e acompanha os testes de cada versão. O fundador decide a visão do produto, as mudanças de escopo e a publicação. As propostas ficam separadas das decisões já aprovadas.

## 2. Parecer sobre a V20

O recurso mais valioso é ver as notas de um acorde no mesmo braço em que o aluno está praticando a escala. Assim, podemos mostrar como uma nota ganha outra função quando a base muda. Em Dó maior, por exemplo, Mi é a terça de C, a quinta de Am e a sétima maior de F7M.

| Evidência na V20 | Consequência para o projeto |
| --- | --- |
| Há 12 tônicas, campos maior e menor natural, tríades, tétrades e seis progressões predefinidas de quatro compassos. | O primeiro módulo já pode usar progressões e transposição do próprio estúdio. |
| Há dez opções no conjunto de escalas, modos e arpejos. A digitação selecionada limita quais ficam disponíveis. | Mostrar ao aluno o motivo da limitação e indicar como acessar o conteúdo desejado. |
| Há CAGED, três notas por corda, cinco desenhos pentatônicos e trajetos diagonais, além de acompanhamento e controle de andamento. | Cada exercício deve abrir com o braço e a base já configurados, preservando a exploração livre. |
| A rotina bindMinimalPractice remove os painéis de aprendizagem e os exemplos de Dó maior e Lá menor ao iniciar. Parte do material original é apenas uma estrutura vazia. | Criar uma orientação curta e específica para cada estudo. Só reexibir os painéis deixaria lacunas. |
| A gravação local encontrada preserva tema e estilo da mesa de som. | Guardar também exercício, tom, posição, andamento e última tentativa para permitir retomada. |
| Na segunda opção do seletor de tom, o título do campo combina “Dó# Maior (Db)” com acordes escritos em Ré bemol. | Padronizar o nome em português e a cifra em toda a atividade. Ao usar Db, escrever Ré♭ maior e explicar a equivalência com Dó♯ à parte. |
| O código oferece Dórico, Mixolídio e Menor Harmônica, mas calcula os acordes em dois campos, maior e menor natural. Há um aviso de incompatibilidade para essas três escalas. | Distinguir claramente a escala de estudo do campo usado na base. Ao emitir um aviso, apontar o acorde e a nota envolvidos. |

### Verificações feitas

Executei em JavaScript as funções musicais extraídas da V20, sem alterar o arquivo original.

- **336 formações verificadas** — 12 tônicas × 2 campos × 7 graus × 2 tamanhos. Comparei as notas calculadas com a sobreposição de terças na escala e com as notas das casas sugeridas para guitarra em afinação padrão. Nenhuma divergência de classes de altura.
- **2.412 configurações verificadas** — 420 de três notas por corda, 1.800 de CAGED, 120 de desenhos pentatônicos e 72 diagonais. Cada percurso gerou notas da escala, em ordem estritamente ascendente, entre a corda solta e a casa 22. Também conferi 18 notas em três notas por corda e 12 nos desenhos pentatônicos. Nenhuma falha nesses critérios.

Essas verificações não medem conforto dos dedos, clareza dos nomes, sincronismo real ou qualidade do som. A prévia local não abriu no navegador durante a análise. Faltam a avaliação visual, a escuta e o teste com instrumento em mãos.

## 3. Como organizar o banco de estudos

Proponho duas entradas para o mesmo estúdio. **Prática livre** mantém os controles atuais. **Estudo guiado** carrega uma atividade com instrução breve, uma demonstração, uma tentativa e uma forma de conferir a resposta.

Cada estudo terá um identificador, nível, pré-requisito, objetivo observável, configuração musical, tarefa, resposta comentada, erro comum, variação e critério de conclusão. O banco deve guardar as relações entre os graus e pedir ao motor musical que calcule as notas para o tom escolhido. Assim, corrigir uma atividade também corrige suas transposições.

| Ordem proposta | Pergunta do aluno | Evidência de aprendizagem |
| --- | --- | --- |
| 1. Notas e intervalos | Onde encontro a mesma nota em outra corda? | Localizar duas ocorrências e identificar a distância até a terça. |
| 2. Escala maior | Como descubro as notas do tom? | Montar a escala e reconhecer seus graus em outra posição. |
| 3. Campo maior | Por que aparece um acorde menor em um tom maior? | Montar C, Dm e Em com as notas de Dó maior e comparar as terças. |
| 4. Aplicação | Como acompanho as trocas sem correr a escala inteira? | Atingir uma nota escolhida a cada troca de acorde. |
| 5. Menor natural e pentatônicas | O que muda ao trocar o centro tonal? | Comparar Dó maior e Lá menor, identificar as tônicas e criar finais diferentes. |
| 6. Expansão | Como uma sétima ou outra escala muda o som? | Ouvir a diferença, localizar a nota alterada e aplicá-la em uma base compatível. |

## 4. Aula piloto BL-001 — Uma nota por acorde

**Objetivo** — Encontrar a terça de cada acorde e tocar uma frase curta que acompanhe as quatro trocas.  
**Pré-requisito** — Saber localizar as três cordas agudas e contar as casas.  
**Configuração proposta** — Dó maior, tríades, C → G → Am → F, um compasso de quatro tempos por acorde, 60 BPM e afinação padrão. Duração estimada de dez minutos.

1. **Ouça por um minuto.** Deixe a base tocar sozinha. Conte de um a quatro e diga o nome do acorde no primeiro tempo.
2. **Descubra por dois minutos.** Use as notas Dó, Ré, Mi, Fá, Sol, Lá e Si. Parta de Dó e alterne uma nota tocada e uma pulada até formar Dó, Mi e Sol. A nota do meio nessa ordem é a terça. Repita a partir de Sol, Lá e Fá, voltando a Dó depois de Si.
3. **Toque por três minutos.** No primeiro tempo de cada compasso, toque a terça e deixe soar. Use o quadro para conferir.
4. **Crie por dois minutos.** Mantenha a terça no primeiro tempo. Nos demais, escolha outra nota da escala ou deixe silêncio. Escute como a chegada ao próximo acorde muda a frase.
5. **Confira por dois minutos.** Cubra a resposta e repita duas voltas. Depois tente a mesma tarefa em Sol maior.

| Acorde | Notas em ordem de terças | Nota de chegada | Uma posição possível |
| --- | --- | --- | --- |
| C | Dó · Mi · Sol | Mi | 2ª corda, casa 5 |
| G | Sol · Si · Ré | Si | 3ª corda, casa 4 |
| Am | Lá · Dó · Mi | Dó | 3ª corda, casa 5 |
| F | Fá · Lá · Dó | Lá | 3ª corda, casa 2 |

**Erro comum** — Tocar Mi nos quatro compassos porque Mi é o terceiro grau de Dó maior. A terça do acorde é contada a partir da fundamental de cada acorde. Em G, conte Sol, Lá, Si. A resposta é Si.

**Transferência para Sol maior** — G → D → Em → C. As terças são Si → Fá♯ → Sol → Mi. Se o aluno escolher Fá natural no acorde de D, mostrar Ré, Fá♯ e Lá e deixar que ele compare os dois sons.

**Conclusão proposta** — Tocar as quatro chegadas em duas voltas seguidas sem consultar o quadro e identificar as quatro terças em Sol maior. Registrar separadamente as respostas dadas na tela e a execução que o aluno declara ter conseguido no instrumento. O aplicativo ainda não verifica o áudio tocado pelo aluno.

## 5. Ordem de desenvolvimento recomendada

| Prioridade | Entrega | Como conferir |
| --- | --- | --- |
| 1 | Uniformizar os nomes das notas e preservar os testes musicais. | Conferir tom, braço, escala e acordes nas 12 tônicas. Repetir os testes de notas e percursos. |
| 2 | Integrar BL-001 ao estúdio e manter o acesso à prática livre. | Abrir o estudo sem configurar a mesa de som, tocar a base, responder, receber explicação e tentar outro tom. |
| 3 | Permitir retomada e revisão. | Fechar, reabrir e recuperar o estudo, a configuração e o ponto de dificuldade. |
| 4 | Validar a experiência antes de ampliar o catálogo. | Observar uma pessoa estudando com a guitarra ou o violão. Registrar onde ela para, se entende a tarefa e se consegue repeti-la em outro tom. Verificar também celular e computador. |

**Primeira decisão recomendada** — Usar a aula piloto para avaliar se o Braço Livre ajuda o músico a escolher notas com intenção. O resultado dessa experiência orientará quais conteúdos produzir em seguida.

<a id="anexo-a"></a>

## Anexo A — Estúdio de Solos e player de tablaturas

**Registro DE-01 · 22/12/2026 · Prioridade alta no planejamento da prática instrumental**  
**Referência anexada** — [estudio-de-solos.html](upload/estudio-de-solos.html), arquivo original enviado pelo fundador e preservado para consulta.

### O que o músico deve conseguir fazer

Abrir uma tablatura, ouvir a frase, avançar até a passagem difícil, repetir apenas essa passagem mais devagar e depois seguir com o solo. O músico deve poder acompanhar a execução na tablatura e localizar as notas no braço da guitarra.

### O que já existe no protótipo

O Estúdio permite colar uma cifra ou abrir um arquivo TXT. Reconhece seções identificadas como introdução, interlúdio ou solo, separa partes numeradas e sinaliza digitações idênticas dentro de uma seção. Oferece navegação entre partes, anotações, progresso local e os estados Nova, Treinando e Dominada.

O áudio atual é o clique do metrônomo, ajustável de 40 a 200 BPM. O músico registra cada repetição manualmente e pode subir 2 BPM a cada registro. A reprodução das notas e a repetição automática ainda precisam ser desenvolvidas.

### Proposta da Direção para o primeiro player

| Controle | Comportamento esperado |
| --- | --- |
| Tocar, pausar e continuar | Ouvir as notas e acompanhar a posição atual por um cursor. Retomar do ponto de pausa. |
| Avançar e voltar | Navegar por nota ou parte e clicar diretamente no ponto desejado. Avançar por compasso quando houver marcação rítmica. |
| Repetir A–B | Marcar o início e o fim de uma passagem. Repetir continuamente ou por uma quantidade escolhida de voltas. Contar somente voltas completas. |
| Velocidade | Ajustar o andamento sem alterar a altura das notas. Exibir o BPM atual e a porcentagem do andamento de referência. |
| Aceleração opcional | Reaproveitar o incremento de 2 BPM por volta e permitir escolher uma meta. Manter a velocidade fixa quando o músico preferir. |
| Braço e harmonia | Destacar a corda e a casa indicadas na tablatura, respeitando a digitação original. Mostrar o grau da nota e sua relação com o acorde quando houver contexto harmônico. |

### Cuidado com o ritmo da tablatura

Uma tablatura em texto pode indicar onde tocar sem indicar quanto dura cada nota. Preservar o original e oferecer uma grade de tempo ajustável quando faltar essa informação. Identificar a execução como aproximada até que o músico confirme o ritmo. Se o texto vier sem títulos, permitir estudá-lo como uma parte única. No teste do leitor atual, uma tablatura isolada sem título gerou zero partes.

### Primeiro teste de aceitação proposto

Usar uma frase de quatro compassos com ritmo conhecido a 100 BPM. Selecionar os compassos 2 e 3, ouvir a 60% e completar três voltas a 60 BPM. Ativar a aceleração para tocar a 62, 64 e 66 BPM, mantendo a meta de 66. Conferir se o cursor e o braço acompanham o áudio, se a volta inclui a última nota sem duplicar a primeira e se, ao desligar a repetição, o músico consegue seguir para o compasso 4.

**Encaminhamento** — Registrar o player no planejamento da prática livre. A primeira integração deve compartilhar o relógio de áudio do Braço Livre com o metrônomo, o cursor e a base. A aula BL-001 pode servir como primeiro exercício com tablatura sincronizada.
