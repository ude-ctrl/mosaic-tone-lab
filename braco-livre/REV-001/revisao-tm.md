# TM-01 · O que o guitarrista deve conseguir aprender

Revisão de 23/12/2026 · PL-002 · Código distribuído na revisão 76cf5c3. Examinei os arquivos e executei as funções musicais em Node.js. Não houve sessão com alunos nem validação física da MOSAIC.

**Recomendação à Direção.** Preservar a pista, o braço e os três modos. Fazer uma aula completa em que o aluno consegue explicar por que uma nota funciona, encontrá-la em outra posição e recuperar-se de um erro. A pontuação deve esperar a validação desse percurso.

## O que o produto ensina hoje

- **Aprender.** O alvo dourado e o avanço por acerto ajudam a localizar uma casa. Falta ensinar a relação entre escala e acorde. Em `engine.js`, `exercise` calcula as quatro terças corretamente nos 12 tons. Em Dó maior, o braço em graus mostra 3, 7, 1 e 6. São graus da tonalidade. Todos são terças de seus respectivos acordes. Em Am, explicar “Dó é o primeiro grau de Dó maior e a terça menor de Lá menor”. Exibir a tríade Lá–Dó–Mi.
- **Evoluir.** Em `praticlab.js`, `start` suprime o acompanhamento das terças com a entrada de áudio ativa. A primeira resposta ocupa o intervalo inteiro em `input`. Sem evento aceito, `judge(null)` registra uma tentativa perdida. Assim, uma leitura inconclusiva pode penalizar o aluno. Exibir separadamente nota confirmada, sinal incerto e ausência de ataque. Oferecer repetição sem penalidade técnica. Avaliar pulso apenas após calibrar a rota.
- **Divertir-se.** Manter os oito alvos e o recorde local. Em `refresh`, o desafio de terças pergunta pelo acorde, mas permite ouvir a resposta. Oferecer uma partida com dicas e outra de memória, com resultados separados. Após um erro, permitir repetir a troca difícil antes de nova rodada.

## Contraprovas musicais

Percorri `Lab.exercise(raiz, tipo).shape` para raízes de 0 a 11 e tipos `major`, `minor`, `penta` e `third`. Cada posição conta uma vez por exercício.

| Evidência | Consequência para o projeto |
| --- | --- |
| Em 142 das 384 posições, `all` contém a mesma altura MIDI em outra corda. | Dó3 pode vir da 6ª corda, casa 8, ou da 5ª, casa 3. O áudio aceita a altura. Somente uma escolha explícita permite avaliar a posição. Evitar marcar a primeira coincidência do braço como casa tocada. |
| Em 58 das 384, `note + octave` difere de `Lab.name(midi)`. | Dó♭4 e Si3 representam MIDI 59. É uma diferença de grafia. Usar o nome contextual no alvo, na confirmação e no rótulo acessível. A equivalência pode aparecer na ajuda. |
| `Tabs.parse` preservou as alturas da BL-001. Ao trocar `5---` por `5b7-`, devolveu casas 5 e 7 como eventos separados. | Um bend pode indicar altura de destino sem segunda palhetada. Preservar o símbolo e pedir revisão antes de pontuar. Manter o texto, os trechos e o controle de velocidade. Identificar o ritmo sugerido. |

## Aula piloto e aceite

1. **Localizar.** Começar no braço virtual com Lá, Dó e Ré da pentatônica menor de Lá. Encontrar Dó3 em duas posições. Explicar a diferença entre altura e lugar.
2. **Ouvir e entender.** Na [BL-001](../BL-001_teste_player.json), montar C, G, Am e F. Destacar Mi4, Si3, Dó4 e Lá3. Demonstrar as tríades completas e depois retirar a terça para o aluno completá-la, somente com entrada isolada.
3. **Praticar.** A 60 BPM em 4/4, conferir quatro compassos em 16 segundos após a contagem. Repetir G e Am em oito segundos. Uma sustentação vale uma resposta. Um erro intencional recebe explicação e nova tentativa. A guia isolada deve render zero acertos.
4. **Transferir.** Trocar a ordem para Am, F, C e G. Sem dica, esperar Dó, Lá, Mi e Si. Aceitar outras oitavas no desafio harmônico. Exigir a oitava indicada na reprodução literal.

Reaproveitar o cálculo de acordes e os mapas CAGED da V20 após as [correções musicais](../TM-001/TM-001_Parecer.md). Estender o [contrato de eventos](../EI-001/EI-001_Eventos.json) com grau tonal, função no acorde, regra de oitava e motivo da avaliação. Só ampliar o currículo quando o piloto demonstrar compreensão e recuperação em uso real.

A [contraprova musical](contraprova-tm.cjs) registra as contagens e a interpretação do bend na revisão avaliada.
