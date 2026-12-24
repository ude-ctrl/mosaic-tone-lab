# Plano de verificação e decisão de versão

## Referências fixas

- **PL-002** · [9f891d0](https://github.com/ude-ctrl/mosaic-tone-lab/commit/9f891d0aef954623dc8c6ea288fa30bf1978b36c). A distribuição foi reconstruída com o preparador dessa versão e comparada com a cópia local do site privado na revisão 76cf5c3. Os oito arquivos coincidiram byte a byte. Não houve publicação.
- **PL-003** · [09757cb](https://github.com/ude-ctrl/mosaic-tone-lab/commit/09757cba7eee36aec91a69fb8e45885b501fa2d5). Candidata experimental, sem aceite de áudio. As evidências de bancada não medem a MOSAIC do fundador.
- **REV-001** · Pareceres e contraprovas. A revisão consultou os estudos anteriores, inspecionou o código e repetiu ensaios locais. Não houve sessão com músico, teste em telefone físico ou medição de latência de ponta a ponta.

## Reproduzir as contraprovas

Usar Node.js 24, Git e uma cópia do repositório com as revisões de referência disponíveis. Na raiz da branch que contém esta revisão, escolher dois caminhos novos para as cópias de teste. Os comandos não mudam a branch atual.

```sh
git worktree add --detach ../praticlab-controle 9f891d0aef954623dc8c6ea288fa30bf1978b36c
git worktree add --detach ../praticlab-experimento 09757cba7eee36aec91a69fb8e45885b501fa2d5
node braco-livre/REV-001/contraprova-tm.cjs ../praticlab-controle/braco-livre
node braco-livre/REV-001/contraprova-sd.cjs ../praticlab-controle/braco-livre/praticlab ../praticlab-experimento/braco-livre/praticlab
node braco-livre/REV-001/contraprova-ei.cjs ../praticlab-experimento/braco-livre
```

| Ensaio | O que prova | Interpretação da execução |
| --- | --- | --- |
| [TM](contraprova-tm.cjs) | Grafia, posições equivalentes, 48 terças e leitura de bend na fonte de referência | Reproduz os totais e a limitação do leitor. Uma futura correção de técnica deve ter teste de aceite próprio. |
| [SD](contraprova-sd.cjs) | Compara o detector em dois formatos de amostragem, com cadências distintas e sinais determinísticos. | Conferir a tabela de [Áudio](revisao-sd.md). Só o controle básico tem asserção. Detectar um período numa mistura não prova a presença de uma guitarra tocando a nota inferida. |
| [EI](contraprova-ei.cjs) | Compara o mesmo Lá2 com e sem mudança manual do índice durante a confirmação | A execução passa ao reproduzir o defeito na candidata. A nova avaliação precisa manter livre o segundo alvo. |

A suíte antiga pode continuar verde enquanto a experiência falha. Na revisão, o teste de cadeia da candidata passou, assim como as verificações anteriores de 144 percursos, 135 sinais, 80 mensagens MIDI, 336 formações e 2.412 configurações da V20. São verificações de partes do produto. Antes de aceitar uma correção, conservar a reprodução do defeito como histórico e exigir em separado que a candidata cumpra o comportamento desejado.

## Critérios propostos por etapa

| Ordem e equipe | Prova | Condição de avanço |
| --- | --- | --- |
| 1 · EI e SD | Executar os mesmos sinais sem desenhar a pista e com a pista sob carga. Incluir pulso curto, trêmolo, duas palhetadas, cauda, sinal misto, silêncio e ruído depois da nota. | Uma decisão por ataque válido. Zero duplicação no trêmolo. O diagnóstico expira leituras antigas. Sinal ambíguo ou captura interrompida não consome tentativa. |
| 2 · EI | Injetar o mesmo evento antes, durante e depois da troca. Repetir ao pausar, saltar, trocar BPM, desconectar, retomar e cruzar o limite da repetição. | Nenhum ataque é transferido por atraso de confirmação. Nenhum evento da geração anterior pontua. Pista e placar concordam. Cada descarte tem motivo. |
| 3 · SD e EI | MOSAIC por USB, timbre limpo, fones, dispositivo e canal conferidos. Registrar a situação do Loopback. Medir 30 s em repouso e com cordas abafadas. Testar clique e guia isolados por três voltas de quatro compassos a 60 BPM cada. | Zero tentativas sem execução. Se a referência voltar pela entrada, impedir pontuação nessa rota e repetir com isolamento. |
| 4 · SD e TM | Cinco ataques por corda solta e três voltas da pentatônica de Lá a 60 e a 90 BPM. Comparar protocolos com e sem guia. Incluir acerto, erro proposital e correção. | Conferir as 30 palhetadas isoladas uma a uma. Uma confirmação correta por ataque, sem duplicações ou trocas de oitava. Falhas e casos inconclusivos ficam no denominador. Repetir com tomadas inéditas. |
| 5 · TM e Direção | BL-001 em Dó, com quatro compassos de 4/4 a 60 BPM efetivos. Verificar a volta de 16 s e a repetição central de 8 s. Em seguida alterar a ordem dos acordes e retirar dicas. | O aluno identifica as terças, explica uma delas, recupera uma troca e retoma o trecho após visitar o catálogo. O acompanhamento não pode pontuar sozinho. |
| 6 · Direção | Revisar testes, privacidade, acesso por teclado, pistas visuais além da cor, tela pequena, permissão recusada e recuperação de sessão. | Aprovação explícita da próxima prévia. Publicação pública permanece uma decisão separada do fundador. |

**Ficha do ensaio físico.** Registrar revisão, navegador, taxa de amostragem, tipo de entrada, canal lógico, estado da guia e condições de ruído. Por tentativa, registrar alvo, ataque esperado, horário estimado, confirmação, altura, estado do sinal, janela escolhida, resultado e reação visual. Comparar eventos individualmente. Se houve uma omissão e uma duplicação, ambas entram no relatório.

**Medidas.** Contar tentativas indevidas por minuto sem execução, acertos por ataque esperado, omissões, duplicações, notas trocadas, oitavas erradas e inconclusivos. Separar áudio, MIDI e toque. Medir mediana e percentil 95 do período entre o ataque estimado e a confirmação, depois da confirmação à tela. Identificar como estimativa qualquer tempo sem referência física independente. Não atribuir nota de ritmo até calibrar a rota. A aprovação exige revisão dos casos individuais, inclusive quando a média melhora.
