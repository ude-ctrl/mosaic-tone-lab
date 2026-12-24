# SD-01 · Contraprova do reconhecimento de guitarra

23/12/2026 · Parecer para a Direção · Aceite de áudio pendente

**Recomendação.** Conservar a pista e manter a PL-003 em bancada. A experiência com a MOSAIC por USB e timbre limpo ainda precisa de uma captura controlada. O relato de notas inesperadas admite três falhas distintas. O medidor pode oscilar, o detector pode emitir um evento indevido e a pista pode contabilizar uma tentativa indevida. Só um registro que acompanhe as três etapas permite localizar a falha.

## Evidência independente

Comparei o motor da [PL-002](https://github.com/ude-ctrl/mosaic-tone-lab/tree/9f891d0aef954623dc8c6ea288fa30bf1978b36c/braco-livre/praticlab) ao da [PL-003](https://github.com/ude-ctrl/mosaic-tone-lab/tree/09757cba7eee36aec91a69fb8e45885b501fa2d5/braco-livre/praticlab). Usei sinais numéricos determinísticos de 800 ms, limiar 0,005 e taxas de 44,1 e 48 kHz. Simulei a leitura anterior a 60 Hz, a candidata em blocos de 10 ms e sua alternativa a 60 e 30 Hz. Os resultados abaixo se repetiram nos dois formatos de amostragem e nas três cadências da candidata. São eventos do detector, sem executar a pontuação.

| Estímulo | PL-002 | PL-003 |
| --- | --- | --- |
| 110 Hz sustentado | Um Lá2 | Um Lá2 |
| Pulso de 110 Hz por 45 ms | Leitura provisória de Lá2, zero eventos | Sem leitura estável ou evento |
| Duas fontes simultâneas, 220 e 329,63 Hz | Um Lá2 | Um Lá2 |
| Uma nota com oscilação contínua de volume a 8 Hz | Um evento | Três eventos |
| Dois ataques de 110 Hz separados por 25 ms de silêncio | Um evento | Dois eventos |
| 110 Hz por 250 ms, depois ruído por 550 ms | Leitura final vazia | Lá2 permaneceu estável até o último quadro, sem novo evento |

Na PL-002, `devices.js` envia a estimativa de cada quadro a `meter`, mas só entrega o evento confirmado a `input`. A contraprova de 45 ms reproduz a divergência. A PL-003 melhora a repetição curta, mas em `guitar.js` o aumento de nível pode rearmar o ataque sem outra palhetada. A invalidação de `candidate` também pode preservar `stable` enquanto houver ruído acima do limiar. Em `diagnostics.js`, o painel pode então classificar como atual uma altura antiga.

As duas fontes sugerem ao detector uma periodicidade próxima de 110 Hz. Essa mistura pode representar cordas simultâneas ou harmônicos de uma única corda. O sinal sozinho não identifica a origem. O mesmo limite vale para uma guia que retorna pelo canal de entrada. Não há evidência de que o Loopback estivesse ativo no equipamento do fundador.

## Engenharia mínima

1. **P0 · Rota.** Confirmar dispositivo e canal efetivos. Medir repouso, guitarra abafada, guia e clique separadamente. Se houver retorno musical sem execução, interromper a avaliação e oferecer prática sem guia.
2. **P0 · Evento.** Separar hipótese, altura válida, último evento e decisão. Expirar a leitura ao perder estabilidade. Conferir ataque com mudança espectral e envelope antes de rearmar a mesma altura. Registrar localmente o horário da captura, confirmação, nível, motivo de descarte e decisão. Tratar incerteza como inconclusiva.
3. **P1 · Relógio.** A PL-003 ainda analisa blocos na thread da interface e descarta os atrasados a partir de 140 ms. Contabilizar lacunas e reiniciar a estabilidade após descontinuidades. Testar carga da pista e reconexão.

## Prova para a decisão

Exigir zero tentativas indevidas em 30 segundos de repouso e em três voltas de guia isolada. Testar cinco ataques por corda solta, sustentação, repetição e trocas a 60 e 90 BPM. Comparar a mesma entrada nas duas versões. Separar omissões, duplicações, oitavas, classificações erradas e casos inconclusivos. Informar mediana e percentil 95 do atraso. Reservar tomadas inéditas para validação. Se uma emissão extra ou uma omissão se compensarem na contagem, comparar os eventos individualmente por tempo e altura.

O ensaio `PL-003/precisao.cjs` só exige aprovação automática de três famílias. A saída bem-sucedida do processo pode coexistir com falha de vazamento. A [contraprova](contraprova-sd.cjs) também é diagnóstica. Seu controle de 110 Hz verifica o funcionamento básico. As demais linhas expõem problemas, sem autorizar publicação.

Com duas cópias nas revisões indicadas, executar a partir da pasta REV-001, passando os diretórios da aplicação.

```sh
node contraprova-sd.cjs /copia-002/braco-livre/praticlab /copia-003/braco-livre/praticlab
```

Na tabela, 45 significa Lá2 e ∅ significa ausência. Após a barra, a linha de pulso mostra as leituras vistas e a de ruído mostra a leitura final. Nenhuma interface física, gravação ou saída sonora foi utilizada.
