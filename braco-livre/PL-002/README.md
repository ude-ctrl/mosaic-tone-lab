# PL-002 · PraticLab 0.2

23/12/2026 · Revisão da experiência de treino a partir do retorno do fundador.

## Decisão e escopo

O fundador identificou resposta ruim tanto na guitarra pela interface quanto nos cliques. Pediu um site com retorno visual imediato, acerto iluminado e erro escuro. Para o Tirador de Solo, priorizou colar tablatura ou cifra com tablatura.

O [estúdio](../praticlab/index.html) tem arquivos separados para interface, teoria e detecção, captura e leitura de tablatura. A área de treino abre diretamente na pista de seis cordas. O catálogo ganhou uma tela com busca. As referências não mudam o som do equipamento. O site independente de avaliação usa o mesmo código e o tema do catálogo. O registro na branch não altera a produção pública.

- **Aprender** espera a nota. O mouse dispara ao pressionar uma casa. O teclado e a tela sensível ao toque também acionam o braço. O verde confirma o acerto e o fundo escuro com borda coral marca a tentativa errada. A mensagem identifica a nota ouvida. O erro não avança a pista neste modo.
- **Evoluir** usa quatro pulsos de entrada. A pista se move com o andamento. Uma tentativa por nota, sem nota de precisão rítmica. Uma terça por compasso no exercício harmônico.
- **Desafio** sorteia alvos sem mostrar a posição e guarda o recorde local.
- **Tirador de Solo** aceita texto em afinação padrão, seis linhas na ordem e B G D A E, casas de 0 a 24. Identifica seções, separa blocos, permite divisão em 4 a 64 notas, repetição de um intervalo de passos e avanço para a próxima parte. A velocidade de 25% a 150% multiplica o andamento base. O último texto organizado fica no armazenamento do navegador até usar Limpar ou substituir. A demonstração é original.
- **Limites**. Cada número é uma posição. As técnicas escritas na tab não são interpretadas musicalmente. Não há extração de áudio, inferência do ritmo original, transcrição de cifras sem tab ou reconhecimento de acordes. Alinhamentos simultâneos são recusados com indicação de linha. O áudio identifica alturas e oitavas, sem identificar a corda de origem. A síntese de referência é independente do timbre escolhido.

## Reprodução e testes

Na raiz do Git, com Node.js 18 ou posterior e FFmpeg disponível, execute

```sh
node braco-livre/PL-001/testes.cjs --v20
node braco-livre/PL-002/testes.cjs --v20
node braco-livre/PL-002/preparar.cjs dist
```

O último comando prepara uma distribuição estática separada, incluindo só nome, função e amp das referências. Servir por HTTPS ou localhost. Para reproduzir a versão portátil histórica de PL-001 e a bancada de interface antiga, use uma cópia do commit 7e6afd71db80f6e35296f4723062d723df9509b1. O gerador antigo depende dos controles daquela revisão.

| Ensaio | Resultado |
| --- | --- |
| Regressão PL-001 | 144 percursos, 135 tons sintéticos e 80 mensagens MIDI passaram |
| PL-002 | Exemplo de 17 notas em 2 seções, recorte, casas com dois dígitos, corda solta e quatro rejeições esperadas passaram |
| Ataques sintéticos | Três taxas de amostragem, silêncio, nota sustentada, rearticulação e transições aprovadas |
| Amostras [V20 e créditos](../README.md#áudio-da-v20) | Nas 30 comuns aos testes anteriores, primeira leitura correta em 30/30. Mediana de 133 ms para 83 ms. Sem disparos extras no intervalo de 600 ms |
| Navegador | No Chrome, a casa 5 da 6ª corda confirmou Lá2 e avançou. Si2 falhou no alvo Dó3. A tab de exemplo gerou 8 e 9 passos. Seleção dos passos 2 a 4 da parte 2 a 50%, início e avanço da reprodução com repetição habilitada verificados |

O ensaio compara janelas móveis com leitura a 60 quadros por segundo simulados. A cadência anterior usava uma leitura a cada dois quadros e três confirmações. A atual usa uma janela de 40 ms e duas leituras estáveis, sem o bloqueio fixo de 850 ms ao ouvir a referência. O comparativo também foi conferido com o motor anterior do commit de PL-001. A mediana usa o início de cada arquivo como origem e inclui o silêncio inicial. O conjunto serviu ao ajuste. Não constitui avaliação independente nem medida de latência física. Uma janela de 36 ms disparou uma oitava acima no ataque de nylon MIDI 46 e foi descartada.

## Próximo ensaio físico

Na MOSAIC, desligar Loopback, ligar saída limpa, usar fones e conferir o canal no medidor. Comparar as seis cordas soltas, duas palhetadas na mesma nota e pentatônica de Lá a 60 e 90 BPM. Registrar omissões, oitavas e ataques extras. Repetir com saturação, outro dispositivo e um controlador MIDI físico. Validar ainda tempos antecipados e atrasados e o uso em celulares reais. A liberação pública permanece pendente.
