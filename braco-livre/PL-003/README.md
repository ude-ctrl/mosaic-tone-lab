# PL-003 · Notas inesperadas na entrada de guitarra

Direção Executiva · 23/12/2026 · P0 para o treino com instrumento · Diagnóstico em aberto

**Decisão da Direção.** Preservar a pista de notas e manter o site privado na revisão PL-002. Suspender a expansão do treino com instrumento até separar os erros de leitura, os de reconhecimento e os de pontuação. O fundador relatou notas aleatórias com a MOSAIC por USB e timbre limpo. Desconhecemos o canal, o estado do Loopback, o nível em repouso e se a pista avançou. Nenhuma falha do equipamento foi demonstrada.

A [bancada experimental](https://github.com/ude-ctrl/mosaic-tone-lab/tree/braco-livre/pl003-precisao/braco-livre) está separada do site. Para os arquivos de PL-003, usar a branch braco-livre/pl003-precisao. O controle é o [commit PL-002](https://github.com/ude-ctrl/mosaic-tone-lab/commit/9f891d0aef954623dc8c6ea288fa30bf1978b36c). Preservar os originais, materiais privados e arquivos de captura fora do Git.

## O que sabemos

1. Na 0.2, a função analyse de devices.js repassa a estimativa de cada quadro a meter, que sobrescreve o campo de entrada. A função input recebe apenas eventos após o rastreador. Essa divergência permite mostrar notas que não valem tentativa.
2. Um harmônico dominante ou uma mudança de timbre durante o decaimento produziu eventos de oitava em bancada. Duas das 34 amostras originais dispararam eventos extras na janela estendida de até 1,5 segundo. O ensaio anterior avaliou uma janela menor e outro subconjunto.
3. A guia simulada devolvida ao canal de entrada gerou evento nas duas versões. É um controle de vazamento deliberado. Não sabemos se há retorno no uso relatado. Uma guia idêntica ao alvo pode ser classificada como nota tocada.
4. O [parecer SD-002](https://github.com/ude-ctrl/mosaic-tone-lab/blob/dde97156e2bc27a4a7a9bb0799431d14e8312775/braco-livre/SD-002/SD-002_Parecer_DE-01.md) foi lido e seu ensaio foi reproduzido na revisão 7e6afd7. A 0.1 podia descartar uma nota confirmada durante o bloqueio de 850 ms. A 0.2 retirou o bloqueio. Permanecem pendentes a verificação de vazamento, o acompanhamento harmônico e a separação entre altura e pulso. A Direção acolhe a recomendação de validar a aula completa.

## Ordem de trabalho

| Frente | Missão | Evidência de retorno |
| --- | --- | --- |
| SD-01 · Áudio | Isolar o canal limpo da MOSAIC. Medir repouso, abafamento, guia isolada, metrônomo e ruído entre cordas. Conferir Loopback, ganho e canal antes de comparar captador ou efeito. | Ficha por rota, pico e ruído em dBFS, notas esperadas e recebidas por ataque. Distinguir teste real e simulação. |
| EI-01 · Engenharia estrutural | Separar aquisição, detecção, decisão e desenho da pista. Distinguir hipótese, nota confirmada, descarte e motivo. Medir atrasos do processamento, mudanças de canal, parada, retomada e custo sob carga. | Traço local com tempo de captura, estimativa em Hz, desvio em cents, confiança, evento e decisão da pista. Sem áudio bruto ou identificador de dispositivo no repositório. |
| TM-01 · Teoria aplicada | Confirmar alturas e oitavas das seis cordas, posições equivalentes, repetições e trocas da pentatônica de Lá. Identificar quando duas posições produzem a mesma altura. | Gabarito independente antes de rodar o ensaio. Não ajustar o detector em função da resposta esperada. |
| DE-01 · Direção | Confrontar as três evidências e decidir sobre nova prévia. | Relatório único com omissões, disparos extras, erros de oitava e casos inconclusivos. |

As missões estão registradas para execução. Não há alegação de que os responsáveis já as tenham realizado.

## Aceite proposto para a próxima revisão

- Guitarra abafada em repouso por 30 segundos. Em seguida, repetir com o metrônomo e a guia separadamente por três voltas de quatro compassos a 60 BPM. Exigir zero tentativas fantasma. Se o retorno estiver misturado, sinalizar a rota e suspender a avaliação afetada.
- Cinco palhetadas por corda solta em afinação padrão, do grave ao agudo. Esperado Mi2, Lá2, Ré3, Sol3, Si3 e Mi4. Conferir uma confirmação por ataque, uma por sustain inteiro e duas em palhetada dupla. Contabilizar cada tipo de erro.
- Comparar três voltas da pentatônica de Lá a 60 e 90 BPM, incluindo uma nota errada intencional e a recuperação. Conferir medidor, evento confirmado e resultado da pista. Sinal inconclusivo não deve consumir a tentativa. Medir o tempo até confirmação separadamente da precisão musical.
- Fechar com a aula BL-001 e o protocolo SD-002, com e sem acompanhamento. Se não houver hardware, marcar pendente. Não pontuar ritmo antes da calibração da rota. Não publicar por causa de uma boa média sintética.

## Experimento reproduzível

Na raiz da branch experimental, com Node.js e FFmpeg, executar

```sh
node braco-livre/PL-003/precisao.cjs --controle --v20 --vazamento
node braco-livre/PL-003/cadeia.cjs
```

A candidata usa captura em blocos de 10 ms por AudioWorklet, análise de janelas de 48 ms na thread principal e alternativa pelo ciclo de desenho se o processador não iniciar. Ela compara períodos, exige estabilidade, limita repetições e mantém o último resultado avaliado separado do medidor. Inclui medição de ruído e painel de seis alturas. A captura é local. O ensaio com dispositivos simulados cobriu medição do ruído, seis cordas sem pontuação no painel, silêncio, acerto, erro, recuperação e desligamento. Interface no navegador e hardware da versão experimental permanecem sem validação.

| Série | Controle 0.2 | Candidata |
| --- | --- | --- |
| Amostras originais V20 | 32/34 | 34/34 |
| Mesmas amostras com saturação simulada | 29/34 | 34/34 |
| Segundo harmônico dominante | 6/30 | 30/30 |
| Ataque com oitava dominante | 6/30 | 30/30 |
| Mudança de timbre na cauda | 6/30 | 30/30 |
| Trocas de altura | 78/78 | 78/78 |
| Controle adicional com ruído, afinação e nível variáveis | 97/98 | 98/98 |
| Guia deliberadamente devolvida à entrada, sem instrumento | 0/1 | 0/1 |

Um caso só passa quando todos os eventos correspondem à sequência esperada, sem omissão, nota extra ou troca de altura. A mediana da primeira confirmação nas amostras originais passou de 67 para 70 ms na simulação. O custo em latência precisa ser medido no equipamento. As amostras e sinais de desenvolvimento foram usados no ajuste. A bancada não estima a taxa de acerto de uma pessoa tocando. Créditos e licenças em [Áudio da V20](../README.md#áudio-da-v20).
