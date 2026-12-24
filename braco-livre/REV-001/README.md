# PraticLab · Revisão de produto e engenharia

**REV-001 · Direção Executiva · 23/12/2026**  
**Decisão de etapa — preservar a pista, manter a versão privada e suspender a troca do motor.**

A primeira entrega de engenharia deve responder a uma pergunta do músico. **Por que o PraticLab marcou esta tentativa assim?** Hoje a tela pode mostrar uma nota que o detector ainda não confirmou. E uma nota correta pode chegar à pontuação quando o alvo já mudou. Os dois problemas exigem correções diferentes.

O fundador relatou notas inesperadas usando a MOSAIC por USB, com timbre limpo. A equipe reproduziu falhas em condições controladas. A causa específica no equipamento permanece em aberto. O site, a branch principal e os protótipos permanecem intactos.

## O que mudou com a revisão

| Evidência reproduzida | Consequência para a decisão |
| --- | --- |
| Na versão privada, um pulso de 45 ms apareceu como Lá2 no caminho do medidor e gerou zero eventos de nota. | Separar o sinal em análise da última nota avaliada. |
| Com duas fontes de 220 e 329,63 Hz, os dois detectores emitiram Lá2, cerca de 110 Hz. | Medir mistura de sinais e retorno da guia antes da pontuação. O teste não identifica a origem da mistura. |
| A candidata separou duas palhetadas simuladas com 25 ms de pausa. Também registrou três ataques em uma única nota de volume oscilante. | Preservar a melhoria como experimento. Impedir a substituição enquanto existir essa regressão. |
| Na candidata, o mesmo Lá2 acertou com alvo fixo e foi cobrado como erro no Dó3 quando a troca de índice ocorreu antes da confirmação. | Associar a tentativa ao instante do ataque e preservar o próximo alvo. |
| Em 142 de 384 posições, outra corda oferecia a mesma altura. Em 58 havia grafias diferentes para a mesma altura. | A partir do áudio, avaliar altura e oitava conforme a tarefa. Explicar a grafia e apresentar a posição como sugestão. |

Os números descrevem sinais e casos selecionados. Não estimam uma taxa de erro no uso diário. Cada caso tem uma [contraprova reproduzível](aceite.md).

## Produto que queremos demonstrar

| Pilar | Experiência mínima | Como observar o resultado |
| --- | --- | --- |
| Aprender | Na pentatônica de Lá, localizar Dó3 em duas posições. Depois identificar a terça sobre cada acorde da [BL-001](../BL-001_teste_player.json). | O aluno consegue explicar por que Dó é a terça menor de Am e a tônica de Dó maior. |
| Evoluir | Repetir as duas trocas mais difíceis, reduzir o andamento e retomar sem perder a posição. | O resultado distingue altura certa, altura diferente, ausência de ataque e sinal inconclusivo. Uma falha técnica não custa pontos. |
| Divertir-se | Resolver as mesmas relações em outra ordem, com a pista já aprovada pelo fundador. | Uma palhetada vale no máximo uma tentativa. Uma rodada com dicas fica separada do desafio de memória. |

O primeiro teste com instrumento é menor que a aula. Em modo livre, tocar uma nota, sustentá-la, repeti-la, errar de propósito e corrigir. O observador deve conseguir acompanhar cada mudança no braço, na pista e no resultado. A aula com quatro acordes entra depois dessa prova.

## Investir agora e adiar

**Manter** a identidade compartilhada, o repositório, o braço, a pista, a navegação existente e os cálculos musicais testados. A distribuição web privada pôde ser reconstruída com os mesmos oito arquivos a partir da fonte versionada. Já existe uma base para evolução incremental.

**Construir primeiro** uma sessão de treino independente da tela, com relógio comum, captura rastreável e uma única decisão por ataque. Os estudos, a tablatura e os desafios devem alimentar essa mesma sessão. O Tone Lab fornece uma referência de timbre. A seleção física permanece manual.

**Aguardar** para ampliar a biblioteca, sofisticar a animação, liberar pontuação rítmica, transcrever gravações, reconhecer acordes simultâneos ou iniciar contas, ranking remoto e cobrança. A decisão sobre um novo framework depende de um problema demonstrável de manutenção ou desempenho.

## Responsáveis e sequência

1. **EI-01 e SD-01** definem em conjunto a passagem de dados entre captura e avaliação. A primeira entrega é um registro local de uma tentativa com tempos, qualidade, destino e motivo. A implementação deve funcionar em paralelo com o sistema atual, sem tocar no placar.
2. **TM-01** valida em paralelo os alvos, grafias, oitavas e mensagens de correção da aula piloto. A resposta esperada fica fora do detector.
3. **EI-01** testa mudança de alvo, repetição, pausa, desconexão e retomada. **SD-01** testa silêncio, guia isolada e palhetadas reais. Cada frente revisa os casos da outra.
4. **Direção** confronta a evidência com o [roteiro de aceite](aceite.md) antes de propor outra prévia ao fundador. Não há autorização de publicação nesta revisão.

## Documentos da revisão

- [Arquitetura mínima, contratos e migração](arquitetura.md)
- [Ensaios, critérios de saída e reprodução](aceite.md)
- [Parecer de Engenharia](revisao-ei.md) · [Parecer de Áudio](revisao-sd.md) · [Parecer de Teoria e Aprendizagem](revisao-tm.md)
- [Investigação PL-003](../PL-003/README.md) · [Diretriz de unificação](../DE-01/Unificacao.md) · [Avaliação anterior de Áudio](https://github.com/ude-ctrl/mosaic-tone-lab/blob/dde97156e2bc27a4a7a9bb0799431d14e8312775/braco-livre/SD-002/SD-002_Parecer_DE-01.md)
