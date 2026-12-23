# SD-001 • Parecer de áudio do Braço Livre

**Para DE-01 e o fundador**  
Mosaic Tone Lab · SD-01 · 22/12/2026 · v1.0 · **Missão parcial**

**Recomendo corrigir a partida de “Tudo” antes do primeiro teste da aula com músico.** No ensaio a 60 BPM, a banda começou no tempo 1. A primeira nota da escala e o primeiro clique só entraram no tempo 2. Para quem aprende a acertar a terça na troca do acorde, essa diferença muda o exercício. Usar um início comum corrigiu o agendamento nas três velocidades ensaiadas.

A escuta da frase com a banda continua em aberto. A medição indica risco de encobrimento. Para a primeira comparação auditiva, mantenha a melodia e reduza à metade os volumes lineares dos três canais da base. Preserve a configuração original como referência.

## O que sustenta este parecer

- **Medido** — Decodificação local das 83 entradas com FFmpeg, conferência das durações e análise da forma de onda. Os dois HTML avulsos coincidiram byte a byte com as cópias do pacote da Direção. Os testes originais passaram novamente em 336 formações e 2.412 percursos.
- **Simulado** — Executei o JavaScript da V20 com relógio, interface e nós de áudio simulados. Registrei os comandos de início, ganho e fim. Para a frase da aula, chamei diretamente o motor de notas da V20. O player de tablatura ainda é um requisito futuro.
- **Estimado** — Reconstrução mono dos sinais secos a 48 kHz com as amostras, as transposições, os envelopes e os volumes de canal. Sem filtros, panorama, reverberação, compressor, ganho geral ou saturação de saída. Os níveis servem para comparar condições.
- **Pendente** — Não houve escuta humana nem captura da saída Web Audio. O navegador local não tinha executável disponível para esse teste. Realismo, estalos, clareza perceptiva, latência física e alinhamento visual não receberam aprovação.

## Achados por prioridade

Cada código T remete à configuração e ao procedimento no protocolo. P0 indica impedimento da prática ou erro central de ensino. P1 indica impacto importante com alternativa. P2 indica aperfeiçoamento.

| ID e prioridade | Configuração e esperado | Observado e evidência | Ação recomendada |
| --- | --- | --- | --- |
| SD-01 · P0 | T1, “Tudo” vinculado, clique ativo. A escala deve atacar junto com o primeiro acorde e o clique forte. | O primeiro passo da base é agendado antes de ativar a escala. A escala procura a próxima pulsação e a condição do clique perde o passo zero. Diferença de um tempo em três BPM. V20, linhas 1886–1899, 2248, 2313–2332, 2845–2852 e 3057. | EI deve reservar um instante comum e ativar os grupos antes do passo zero. Manter a entrada na próxima pulsação só para quem entra com a base já tocando. |
| SD-02 · P1 | T2, quatro tempos por nota a 60 BPM. O aluno deve saber até quando sustentar. | Mesmo solicitando 4 s ao motor, as vozes amostradas terminam em 2,941–3,304 s. A transposição e o tamanho do áudio limitam a duração. A rotina de escala usa ainda outro limite. Linhas 1411–1432, 1877–1880 e 2418–2438. | Manter os quatro tempos na grade. Testar uma opção de guia sustentado por síntese, identificada na tela, e comparar com o decaimento natural. Evitar repetir a palhetada para preencher a nota. |
| SD-03 · P1, risco | T4, melodia sobre piano ou nylon, balada e bossa. As quatro chegadas devem ser identificáveis. | Nos primeiros 250 ms das chegadas, a base tem de 4,02 a 5,73 dB a mais de nível RMS que a melodia no modelo seco. Baixo e bateria concentram boa parte da energia. A diferença de nível, sozinha, não prova mascaramento. | Comparar a regulagem atual com a base reduzida. Escolher por identificação das quatro notas, incluindo o teste em celular. |
| SD-04 · P1 | T5, uma entrada inválida no banco limpo. Preservar as demais notas utilizáveis. | Corrompi apenas a entrada 43 em memória. A carga do banco inteiro falhou. Até o Mi 64 usou dois osciladores. O erro fica registrado até a limpeza. Linhas 1368–1394, 1430–1443 e 3062–3065. | Isolar erros por entrada, informar timbre e notas afetados, admitir vizinha a até um semitom e usar síntese identificada fora desse limite. Permitir nova tentativa. |
| SD-05 · P1, integração | T6, metrônomo isolado. O atraso de um disparo deve ser recuperável. | O Estúdio chama o clique em audio.currentTime e espera novo intervalo a partir do disparo efetivo. Com 5 ms extras impostos por intervalo, acumulou 160 ms em 32 intervalos. É estímulo controlado, sem medição de atraso real do aparelho. Linhas 121–126 do Estúdio. | Ao integrar, retirar o segundo relógio. Agendar cada pulso na linha de tempo do transporte compartilhado. |
| SD-06 · P2 | T3, ataques sucessivos, bossa e sustentação de 2,2 s. Distinguir os ataques sem prolongar a harmonia anterior. | Até 24 vozes de nylon simultaneamente agendadas em bloco na bossa. O limite até a barra desconta 12 ms, mas a cauda pode cruzá-la. Oito Mi repetidos usam a mesma tomada. Linhas 1398–1429, 1447–1459 e 2237–2245. | Comparar liberação curta por corda, encurtar acordes antes da próxima batida e conservar caudas compatíveis. Escutar a passagem G → Am antes de alterar o padrão. |
| SD-07 · P2 | T2, saltos de registro. Verificar o tempo de resposta da sexta corda. | No Mi 40, cruzamento do limiar a 26,21 ms na limpa e 2,44 ms no nylon. O formato do ataque pode explicar parte da diferença. | Conferir a forma de onda e a escuta antes de antecipar qualquer nota. Uma compensação global deslocaria também as cordas agudas. |

## Partida e estabilidade do pulso

Instantes em milissegundos desde o acionamento simulado, com bancos prontos. O ensaio alterou somente uma cópia do código em memória.

| BPM | Base original | Escala original | Primeiro clique original | Três canais no ensaio |
| --- | ---: | ---: | ---: | ---: |
| 60 | 60 | 1.060 | 1.060 | 60 |
| 100 | 60 | 660 | 660 | 60 |
| 200 | 60 | 360 | 360 | 60 |

A defasagem é fixa dentro de cada andamento. Descontada a fase inicial, o erro máximo dos horários da escala ficou abaixo de 0,001 ms em 60 s de relógio ideal. Não se pode extrapolar esse resultado para um aparelho sob carga. A V20 consulta a base a cada 25 ms com 90 ms de antecipação e a escala com 100 ms. Se o atraso excede 150 ms, cada rotina pode redefinir o próprio próximo evento. Testar recuperação conjunta sob carga.

## Inventário e comportamento por canal

| Canal | Fonte e tratamento | Consequência para o estudo |
| --- | --- | --- |
| Melodia | Limpa e nylon, 17 referências cada, MIDI 40–88 de três em três. Síntese alternativa com triângulo e seno. | A seleção usa MIDI. A mesma altura em outra corda recebe a mesma amostra. Na síntese, as duas guitarras compartilham os harmônicos e diferem na cauda. |
| Acordes | Piano, 17 referências MIDI 36–84, ou o próprio nylon. Bloco, piano com grave adicional e batida escalonada. | C em bloco de piano usa 48, 60, 64, 67. Duas mãos acrescenta 36, também tocado pelo baixo. No nylon, a forma usa 48, 55, 60, 64, 67, 72. O modo duas mãos mantém essa forma. |
| Baixo | 12 referências MIDI 28, 31, 34, 37, 40, 43, 46, 49, 52, 55, 58, 60. Alternativa sintetizada. | O ataque novo encerra o anterior em até 18 ms. A articulação automática usa 78% do espaço na balada e 72% na bossa, com reserva para a cauda. |
| Bateria | 20 gravações no kit acústico. Bumbo 4, caixa 6, chimbal fechado 4, aberto 4 e aro 2. Outros sons usam oscilador ou ruído, conforme o kit. | Duas tomadas por camada com alternância na dinâmica natural. Fechar o chimbal abafa o aberto em 25 ms. O kit de metrônomo substitui a bateria pelo clique. |
| Clique e sala | Clique senoidal de 27 ms na V20, com acento. Estúdio isolado usa 1 kHz por até 60 ms. A V20 gera uma resposta de sala estéreo de 480 ms. | Isolar o clique do kit. Avaliar a sala separadamente. O controle de mudo prevalece sobre solo e a saída usa compressor e saturação suave. |

O banco melódico com referências a cada três semitons usa a amostra mais próxima. O fator é 2 elevado à diferença em semitons dividida por 12. A V20 retira silêncio inicial e ajusta ganho pelo primeiro canal. Carrega até quatro entradas de cada banco por lote, compartilha as promessas e mantém os resultados em memória. Para a bateria, usa os recortes incorporados. A falha de um banco não impede os outros de carregar.

**Créditos declarados na V20, linha 684.** As 63 amostras de altura definida vêm do FluidR3 GM, de Frank Wen, distribuído por Benjamin Gleitzman via MIDI.js Soundfonts, com indicação CC BY 3.0. As 20 gravações de bateria vêm do Salamander Drumkit, de Alexander Holm, com indicação CC BY-SA 3.0 e adaptações descritas no próprio arquivo. Não houve auditoria independente de licença ou procedência das gravações originais.

## Levadas e comparação da banda

As sete opções são Pop/Balada Piano e Banda, Pop/Rock Drive, Bossa Nova/MPB, Soul/R&B e Neo-Soul, Reggae/Skank, Baião/Xote e Balada Soul/Slow Blues. Todas percorrem 16 passos. A chave interna slow_68, por si só, não estabelece um compasso 6/8.

| Quatro compassos da BL-001 | Pop/Balada | Bossa Nova/MPB |
| --- | --- | --- |
| Passos de acorde em cada compasso, de 0 a 15 | 0, 6, 8, 12 | 0, 3, 6, 10, 13 |
| Eventos de baixo e bateria | 20 e 56 | 16 e 100 |
| Acordes de piano em bloco, vozes totais e máximo simultâneo | 64 e 12 | 80 e 16 |
| Acordes de nylon em bloco, vozes totais e máximo simultâneo | 96 e 18 | 120 e 24 |
| RMS estimado da base com piano, sem clique | −24,42 dBFS | −24,81 dBFS |
| RMS estimado do conjunto com guitarra limpa, piano e clique | −23,93 dBFS | −24,27 dBFS |

A melodia isolada mediu −33,74 dBFS na guitarra e −34,39 dBFS no nylon em 16 s. Na balada com piano, acordes, baixo, bateria e clique isolados mediram respectivamente −32,34, −27,27, −30,08 e −52,39 dBFS. O clique é breve e seu nível médio pode ocultar um ataque perceptível. Com a base pela metade, a margem de ataque da melodia ficou entre +0,29 e +2,00 dB nas combinações ensaiadas. A prova auditiva deve decidir se a redução ajuda sem apagar o pulso e a harmonia.

## Encaminhamentos pela Direção

**EI** — Priorizar SD-01, preservar a entrada sobre base em andamento e testar relógio compartilhado, cancelamento, acessibilidade dos avisos e níveis conforme o protocolo. Nenhuma alteração foi integrada.

**TM** — Confirmar se os quatro tempos significam deixar a corda decair ou manter uma guia audível até a troca. Validar se o grave extra de piano deve dobrar o baixo e se a região de nylon deve seguir a digitação exibida mesmo quando coincide com a melodia. As 336 comparações adicionais de vozes MIDI do nylon contra as casas indicadas deram zero divergências. Confirmar também quais ligados devem suprimir o novo ataque.

**Proposta ao fundador** — Recomendo usar a articulação natural como padrão e oferecer a guia sustentada como opção identificada. A primeira decisão técnica é priorizar o início conjunto. A aprovação sonora depende do teste com músico. Originais preservados, sem publicação ou substituição da V20.
