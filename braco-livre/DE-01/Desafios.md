# Desafios com guitarra · Acerte a terça

**DE-01 · 23/12/2026 · Proposta para teste**

O fundador apoiou o uso da guitarra real para aprender, treinar e jogar. As regras abaixo são uma primeira proposta. O teste manual pode ser feito hoje. A [captura de áudio](Pratica-com-guitarra.md) e a pontuação automática ainda dependem de desenvolvimento e validação.

## Como jogar agora

Use a progressão C → G → Am → F em Dó maior, um compasso de quatro tempos por acorde, a 60 BPM. Deixe tocar somente a base. A meta é tocar a terça de cada acorde no primeiro tempo. Conte quatro tempos antes de começar. Uma volta dura 16 segundos.

| Acorde | Tríade em ordem de terças | Alvo da BL-001 | Posição sugerida |
| --- | --- | --- | --- |
| C | Dó, Mi, Sol | Mi4 | 2ª corda, casa 5 |
| G | Sol, Si, Ré | Si3 | 3ª corda, casa 4 |
| Am | Lá, Dó, Mi | Dó4 | 3ª corda, casa 5 |
| F | Fá, Lá, Dó | Lá3 | 3ª corda, casa 2 |

1. **Aprender** — Consulte a tabela. Monte cada tríade, diga a nota do meio em voz alta e toque-a sem pressa. Comece a segunda fase quando localizar as quatro.
2. **Treinar** — Toque com a base olhando a tabela. A cada troca, marque um acerto de nota e, separadamente, se chegou no primeiro tempo. Se acertou a nota tarde, mantenha o acerto de nota. Conclua a fase quando acertar as quatro notas no tempo em uma volta.
3. **Jogar de memória** — Cubra a tabela. Mude a ordem para Am → F → C → G. Veja apenas as cifras. Vença com duas voltas consecutivas de quatro chegadas certas no tempo. Confira o gabarito após a tentativa.

**Gabarito da fase final** — Dó, Lá, Mi, Si. Se a troca de F para C falhar, repita apenas esses dois acordes a 50 BPM, tocando Lá e Mi. Volte à sequência a 60 BPM depois de acertar duas vezes. A falha reinicia apenas a sequência de vitórias da fase atual.

**Desempate musical** — Transponha o desafio para G → D → Em → C. As respostas são Si, Fá♯, Sol e Mi. O objetivo é reencontrar a terça quando o tom muda.

## Critérios para o futuro avaliador

- Usar os eventos da [BL-001](../EI-001/EI-001_Eventos.json) como referência. No desafio de harmonia, aceitar a terça em outras oitavas. Na reprodução literal de uma tablatura, respeitar a oitava indicada. Não inferir a corda pelo áudio isolado.
- Associar cada ataque a uma única troca. Uma nota sustentada não soma novos acertos. Exibir nota e ritmo separadamente. Explicar o erro pelo acorde atual.
- Calibrar a latência antes de avaliar o tempo. Com detecção inconclusiva, manter a sequência e oferecer nova tentativa do trecho. Validar com guitarra e com a base isolada antes de definir tolerâncias.
- Registrar como recorde o maior andamento em que o músico concluiu a fase de memória. O músico escolhe se quer aumentar a velocidade.
