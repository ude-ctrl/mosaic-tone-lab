# Braço Livre | Integração do player de tablaturas

**EI-001 · Engenharia e Implementação → DE-01 · 23/12/2026 · v1.1**

**Diagnóstico e especificação concluídos.** O primeiro trecho está descrito do texto ao agendamento. O player integrado ainda depende de implementação e validação. Os dois HTMLs permanecem intactos.

**Parecer à Direção.** Favorável à revisão das duas correções em cópia experimental. A partida conjunta e a identificação das oitavas atenderam aos critérios da [consolidação](../DE-01/Consolidacao-V21.md). Recomendo autorizar a incorporação controlada dessas correções em uma futura candidata e manter a V20 como referência. Antes de migrar estudos, tratar também os riscos de gravação encontrados no Estúdio.

### Os dois P0 da Direção

**Partida conjunta · EI04 / SD-01.** Em toggleStudioTransport, a V20 inicia a base antes de ativar a escala. O marco a 60 ms já cabe na janela de 90 ms da base. Assim o passo zero é preenchido com a escala desligada e a condição do clique inicial falha. Em seguida startScaleLoopNow interpreta essa partida como entrada em uma base em curso e pede o próximo tempo. A [contraprova](experimento.cjs) passa um único instante explícito aos dois inicializadores quando o alvo é Tudo com vínculo. A primeira chamada do agendador da base é adiada até que a escala esteja armada. Na entrada durante execução não há esse parâmetro, preservando nextTempoBeat. Os modos isolados e os BPM independentes continuam usando os caminhos originais.

A **60, 100 e 200 BPM**, o atraso inicial caiu de 1.000, 600 e 300 ms para zero no relógio simulado. Em 12 partidas no navegador, os horários enviados a `start()` no Web Audio confirmaram esses resultados com síntese e com amostras. Em cada partida da cópia houve um único clique acentuado. A captura mede a agenda. A coincidência dos ataques audíveis ainda requer escuta e medição da saída. Na perda simulada de 375 ms de chamadas, a correção deslocou ambas as filas vinculadas pelo mesmo intervalo e transferiu os marcos de andamento e a troca de música ainda pendentes. O desvio entre pares voltou a zero, com espera global de 290, 190 e 265 ms. Isso preserva a relação entre os canais nos casos ensaiados. Não demonstra áudio contínuo sob carga.

**Oitava escrita · EI06 / TM G01.** O inspetor derivava a oitava da classe cromática ou anexava um número fixo ao nome. No piano, MIDI 59, 66, 71 e 75 ficaram escritos **Cb4 – Gb4 – Cb5 – Eb5** em Mi♭ menor, VI grau. A raiz MIDI 47 do baixo ficou **Cb3**. A cópia calcula a oitava a partir da letra natural, do acidente assinado e do MIDI. Ela altera somente os rótulos de vozes, baixo, miniatura e acessibilidade. A [verificação inversa](oitavas.cjs) reconstruiu o MIDI de cada rótulo, comparou as grafias com as vigentes na V20 e confrontou as divergências uma a uma com o inventário do TM.

| Verificação | V20 | Cópia experimental |
|---|---:|---:|
| Configurações de vozes com erro em 672 | 42 | 0 |
| Rótulos incorretos em 3.432 | 61 | 0 |
| Descrições de baixo incorretas em 336 | 12 | 0 |
| Eventos de vozes e baixo alterados na comparação | Referência | 0 |

Os totais de vozes e baixo são contagens separadas. O material complementar de SD foi usado como apoio ao mesmo achado de sincronismo. Nenhum parecer foi duplicado. Consulte [testes](EI-001_Testes.md), [resultado](resultado.json) e [eventos](EI-001_Eventos.json). As simulações de A–B avaliam o contrato. A escuta e a integração do player permanecem abertas.

## 1. O que existe hoje

| Etapa | Estúdio de Solos | Braço Livre V20 |
|---|---|---|
| Entrada | Texto em txt ou file → File.text() → start → parse. O campo recebe o arquivo antes da validação. | init liga seletores de tom, campo, escala, sistema, região, progressão, levada, mesa e transporte. requestMusicChange reúne alterações musicais. |
| Estado | parts, índice i, modo all, tamanho fs, objeto state e relógio próprios. Cada parte tem seção, nome, corpo, chave e possível referência à primeira digitação igual. | state guarda escolhas musicais, positionModel, scalePath, índices, progressão de quatro posições, BPM e mixagem. Há filas, fontes, gerações e carregamentos fora do objeto. |
| Tela | draw recompõe botões, cartões em pre, status, progresso e anotações. A seção é selecionada pelo título. | computeScaleAndPath calcula região e percurso. renderFretboard recria células e botões por corda e casa. Há matriz de passos, inspetor e progressão. |
| Reprodução | rep registra uma tentativa. Pode subir 2 BPM pelo controle de 40 a 200. tick encadeia setTimeout e produz clique. O texto segue sem eventos temporizados. | AudioContext único. scaleScheduler percorre notas e schedulerLoop percorre 64 semicolcheias em quatro compassos. Janelas de 100 e 90 ms, chamadas a cada 25 ms. applyTempo programa mudança para pulso futuro. Limites de 40 a 220 BPM. |
| Persistência | localStorage.cifra guarda somente a última entrada aceita pelo campo. estudo contém estado, repetições e anotação. A chave combina título da seção, nome da parte e tab. Não inclui a identidade da música. | conservatorio.ui-theme e conservatorio.mixer-style guardam preferências. Não foi identificada retomada completa da prática por música. |
| Dependências | HTML autônomo, armazenamento do navegador, File e Web Audio. | Tailwind via CDN e fontes Google externas. Os bancos de áudio estão incorporados. Preparação em lotes e alternativa sintetizada. |

### O que aparece após a inicialização

bindIntegratedPractice cria controles e realoca elementos existentes. bindMinimalPractice remove os três elementos learn-only e o seletor de modos, fixa o estúdio e reorganiza a lateral. Os exemplos e orientações deixam de estar disponíveis. Não os reativamos. Uma futura instrução da aula deve ter ponto de montagem próprio.

bindStudioPolish e bindTopStudio terminam a montagem. Nos ensaios com compatibilidade, **Tudo, Escala, Harmonia, tocar, parar e BPM** ficaram disponíveis. Tom, campo, família de escala automática, digitação, posição, visualização do braço, filtro do percurso, paleta e progressão também apareceram. A escala manual estava oculta no modo automático. O BPM independente e o transporte intermediário estavam ocultos. Ao expandir as opções, apareceram clique, avanço da escala e levada. Esses comandos percorrem a escala. Ainda não existem importação, avanço por nota da tab ou repetição A–B na V20.

Em 360 px o menu iniciou fechado e Escape voltou a fechá-lo. O braço tinha 785 px internos em uma área de 318 px após a troca para Sol. A tab precisa de rolagem interna e destaque visível sem deslocar a página inteira. O ensaio dispensou a CDN e as fontes remotas. O navegador antigo precisou de uma função de compatibilidade para replaceChildren. O protocolo separa as duas execuções.

### Pontos de integração e riscos

EI04 e EI06 são os dois P0 da V20 encaminhados pela DE-01. EI01 e EI02 são riscos adicionais de perda de dados no protótipo separado de importação. A prioridade proposta para eles vale antes da migração de históricos. Continuam em aberto.

| ID | Prioridade | Configuração e esperado | Observado e evidência | Ação recomendada |
|---|---|---|---|---|
| EI01 | P0 de migração | Dois estudos com seção, parte e tab iguais devem manter dados independentes. | Outro TXT com acordes diferentes herdou anotação e repetição. Ocorrências com a mesma chave também colidem. D01–D02 e navegador. | Separar música, revisão e ocorrência. Usar igualdade de digitação apenas como indicação. |
| EI02 | P0 de migração | Cota esgotada, duas abas ou dados inválidos devem preservar a versão anterior e avisar o músico. | Falha de gravação silenciosa, perda da gravação da primeira aba e substituição de JSON inválido na gravação seguinte. D04, D06, D07. | Transação por estudo com revisão esperada, cópia recuperável e aviso persistente de falha. |
| EI03 | P1 | A última escolha de arquivo deve vencer. | Leitura antiga concluída por último substituiu a nova cifra. D05. | Identificar cada solicitação e validar antes de trocar o estudo. |
| EI04 | P0 para BL-001 | Tudo em 60 BPM deve alinhar acorde, primeira nota e clique. | Na V20, a nota e o clique foram agendados 1.000 ms depois do acorde a 60 BPM. N3, N8 e S1. | Ativar grupos antes de preencher a primeira fila. Reservar o próximo pulso para entrada em sessão já iniciada. |
| EI05 | P1 | Após interrupção, os canais devem continuar no mesmo pulso. | Interrupção simulada de 375 ms separou clique e escala em até 290 ms. S2. Ao ocultar a aba, o código chama parada imediata e informa pausa. | Recuperar o transporte inteiro. Diferenciar suspensão, reinício e parada. |
| EI06 | P0 didático | Mi♭ menor, VI grau, piano. MIDI 59 deve aparecer como C♭4 e o baixo 47 como C♭3. | Cb3 e Cb2 nas primeiras vozes exibidas. M02, confirmado com TM G01. | Calcular oitava pela letra e alteração. Preservar MIDI, corrigir baixo, inspetor e rótulos acessíveis. |
| EI07 | P1 | Uma tab válida sem título deve abrir. Linhas desconhecidas devem permanecer consultáveis. | Zero partes sem título. C7M, Bm7(b5) e C° somem da apresentação. Uma linha vazia e| já cria parte sob [Solo]. I01–I10. | Detectar blocos, preservar linhas e distinguir texto reconhecido de nota executável. |
| EI08 | P1 | O modo de prática deve preservar andamento e mostrar a posição digitada. | 3NPS posição 1 filtra as quatro casas da aula. Ré dórico com Gm desliga o vínculo de BPM. M01 e M03. | Camada própria de destaque. Separar advertência harmônica de sincronismo temporal. |
| EI09 | P1 condicionado ao suporte | Inicializar os dois protótipos no motor testado. | Em Chromium 83, replaceChildren ausente interrompe as duas interfaces. N1. | Decidir navegadores-alvo. Se necessário incluir alternativa local e testar também Array.at na percussão sintetizada. |
| EI10 | P1 | Ao voltar, retomar a música, parte e andamento salvos. | Na reabertura volta a 70 BPM, mostra texto e exige abrir novamente. D03. | Persistir a posição e o andamento por estudo. Retomar pausado. |
| EI11 | P2 | Uma ação de teclado por tecla e orientação disponível quando a aula exigir. | Ambos usam setas. A V20 usa Espaço, o Estúdio R e M. O primeiro remove os painéis de orientação. N2–N4 e leitura dos handlers. | Um único responsável pelos atalhos por modo. Montar instruções da aula fora dos elementos removidos. |

## 2. Do texto ao primeiro som

1. **Receber.** Capturar o texto antes de passar pela textarea, pois CRLF vira LF no campo. Para TXT, reter também os bytes originais e a codificação quando possível. Tratar o texto como dado, exibi-lo com textContent. Preservar inclusive espaços, linhas desconhecidas e símbolos. Manter uma cópia de trabalho com mapa para linha e coluna originais.
2. **Identificar.** Reconhecer títulos e partes explicitamente. Para o primeiro ensaio aceitar como parte única um bloco sem título de seis linhas consecutivas em e B G D A E, alinhadas, com ao menos uma casa legível. Aceitar a ordem alternativa somente após identificação segura. Um grupo parcial, afinação diferente ou alinhamento irregular fica para revisão. Não descartar versos, cifras ou demais blocos.
3. **Ler.** Consumir dígitos contíguos como um token. Casa 0 é corda solta. Acima de 22, manter o texto e sinalizar fora da faixa da V20. Agrupar pelo início dos tokens na mesma coluna quando o alinhamento for inequívoco. Conferir manualmente alinhamento à direita em casas de dois dígitos. Dois instrumentos ou duas cordas em uníssono mantêm identidades distintas.
4. **Interpretar.** Uma seção contém partes, cada parte contém eventos e cada evento contém notas. Usar a corda indicada e conferir MIDI pela afinação. Nunca inferir o ritmo apenas pelos hífens. Início, duração, compasso e função sem evidência ficam null. A grade sugerida é separada, editável, marcada como aproximada e só toca como prévia explícita. Mudanças confirmadas criam outra revisão.
5. **Projetar.** No piloto, escolher C maior, tríades, CAGED A, camada escala. Cada evento fornece o mesmo identificador ao cursor, ao conjunto de células, ao acorde e ao motor de som. A célula usa o índice da corda menos um e a casa. Se um filtro a ocultar, mostrar uma marca temporária na casa original. Preservar as preferências da prática livre.
6. **Agendar.** Preparar timbres, conferir que a solicitação ainda é atual e abrir um único transporte. Converter semínimas em segundos pelo mapa de andamento. Para a demonstração, passar duração explícita ao motor. O percurso ascendente da escala não representa a sequência da aula.

| Semínima | Compasso | Harmonia | Evento e destino no braço | MIDI | Ataque a 60 BPM |
|---:|---:|---|---|---:|---:|
| 0 | 1 | C | bl-e1 · Mi4 · 2ª/5 | 64 | 0 s |
| 4 | 2 | G | bl-e2 · Si3 · 3ª/4 | 59 | 4 s |
| 8 | 3 | Am | bl-e3 · Dó4 · 3ª/5 | 60 | 8 s |
| 12 | 4 | F | bl-e4 · Lá3 · 3ª/2 | 57 | 12 s |

duracaoMusicalSeminimas controla a agenda. duracaoAudivelMedidaSegundos é um campo distinto por nota. Sem captura da saída, fica null, mesmo em notas de duração musical conhecida. O JSON traz também um TXT de mesmo título, sem ritmo, com casa 10 e dois Mi4 simultâneos candidatos, na primeira corda solta e na segunda casa 5. O exemplo distingue texto de origem, grade proposta e fatos confirmados.

## 3. Transporte único proposto

**Estado mínimo** — música e revisão, modo livre ou tab, posição fracionária em semínimas, evento atual, mapa de BPM, âncora em AudioContext.currentTime, geração, filas e intervalo de repetição. O estado de pausa conserva a fração da nota. A mesma posição determina compasso, acorde, eventos sustentados, cursor e braço.

**Relógio** — Com BPM constante, somar à âncora a diferença em semínimas multiplicada por 60/BPM. Com mudanças, somar os segmentos. Uma fila atende melodia, harmonia, baixo, bateria e clique. Proposta inicial de 120 ms de preparação, conferência a cada 25 ms e janela de 100 ms. Os temporizadores abastecem a fila. A interface consulta o relógio de áudio a cada quadro. Não acumular deslocamentos de cursor em callbacks. Substituir a dependência de scheduleStudioVisual para a tab.

| Ação | Regra de posição e som |
|---|---|
| Tocar e retomar | Validar ritmo, preparar uma geração e iniciar todos os grupos na mesma âncora. Se já pausado no contexto exclusivo, retomar sem palhetar de novo. Se reconstruído, usar deslocamento de amostra e suavizar a entrada da fração restante. |
| Pausar | Reduzir ganho, suspender o transporte e congelar a posição efetiva. Manter volta válida se não houver salto. Não registrar repetição por pausa. |
| Parar | Cancelar fontes futuras e trabalhos visuais, soltar vozes, zerar o progresso da volta em curso e retornar a A se o ciclo estiver ativo, senão ao início. Conservar voltas concluídas e histórico. |
| Clicar ou avançar | No clique, localizar o evento pelo token. Setas mudam um evento, inclusive se polifônico. Comandos próprios vão ao primeiro evento da parte anterior ou seguinte. Para compasso, ir à barra conhecida, inclusive se começar com pausa. Desabilitar sem métrica. Limitar às extremidades sem voltar por surpresa. |
| Saltar durante a volta | Invalidar a volta parcial e a fila. Em pausa, reposicionar sem tocar. Em execução, reiniciar os grupos juntos. Saltar fora do intervalo desativa o ciclo. Dentro dele, só contar nova volta após partir de A e completar B. |
| Ciclo [A,B) | Agendar A uma vez e incluir a última sustentação até B. Volta completa quando o relógio atravessa B, nunca ao enfileirar. Em modo finito seguir por B após N voltas. Em contínuo repetir até desligar. Ao desligar, terminar o trecho atual e seguir por B sem disparar A de novo. |
| Andamento | BPM efetivo = referência × percentual / 100. Fixar ou somar 2 BPM por volta válida até o teto. Mudar em fronteira futura ainda não agendada. Reconstruir o fim das notas que cruzam essa fronteira. Conservar a taxa de transposição e o MIDI. Exibir o valor efetivo, inclusive se limitado. |
| Trocar música, tom ou modo | Preparar e validar a troca antes de substituir a sessão. Ao confirmar, salvar posição, invalidar geração e cancelar sons antigos. Na prática livre manter alterações no próximo compasso. Na tab, mudança de contexto harmônico não altera as casas sem comando explícito de transposição. Restaurar o estado livre ao sair. |
| Aba oculta ou atraso grande | Congelar a sessão inteira e informar retomada. Invalidar a volta se houve lacuna de som. Retomar com nova âncora comum sem disparar em rajada as notas vencidas. |

Cada fonte precisa de geração, ID do evento, ID de nota ou índice, corda, grupo e início. Em salto, erro ou troca, incrementar geração antes de cancelar. Fontes futuras recebem ganho zero e stop. As ativas recebem rampa de 8–15 ms no corte. Retirar callbacks e caudas incompatíveis. No andamento contínuo preservar caudas permitidas em cordas distintas. Reutilizar stopSources e a lógica de limpeza de reverberação com escopo de sessão. Não confundir volume em zero com cancelamento.

## 4. Dados e recuperação

Usar uma base local versionada, preferencialmente IndexedDB. Chaves de música e ocorrência independem de nomes e conteúdo. A revisão guarda original, interpretação, afinação e grade. Um registro de sessão guarda última posição, BPM, percentual, meta, A–B e modo. O progresso por ocorrência guarda status, observações, tentativas manuais e voltas automáticas separadas. Preferências de interface continuam globais. A troca de BPM ou uma volta automática não deve duplicar rep.

Gravar documento e progresso em transação, comparando a revisão lida com a atual. Se duas abas divergirem, manter ambas as versões e oferecer escolha. Se a escrita falhar, mostrar “Alterações não salvas”, manter o rascunho, oferecer exportação e evitar troca silenciosa. Uma leitura tardia de arquivo, áudio ou rascunho só pode atualizar a geração que a solicitou.

Na migração, preservar cifra e estudo legados, copiar para área de validação e oferecer exportação. Associar automaticamente apenas o vínculo inequívoco. Deixar registros ambíguos disponíveis para revisão. Dados antigos já sobrescritos não podem ser reconstruídos com segurança. Confirmar leitura, contagem e conteúdo antes de ativar a nova base. Manter a migração idempotente e reversível.

## 5. Retorno técnico pela DE-01

**Para TM.** Adotar o gabarito BL-001 e o recorte CAGED A validados. Aplicar a regra de oitava (MIDI − letra natural − alteração assinada) / 12 − 1 sem reduzir a soma módulo 12. Rejeitar resultado não inteiro. Pedem revisão a ordem ambígua de linhas E/e, afinação alternativa, capotraste, trastes relativos, cifras como C7M e Bm7(b5), alinhamento de casas 9 e 10, enarmonia segundo o acorde e ligados que atravessam A. Distinguir corda muda x, abafamento P.M., harmônico, vibrato ~, slide / ou barra inversa, h, p, b e r. Conservar símbolo e posição. Não inventar destino de bend, duração, dedo ou grau.

**Para SD.** Na integração proposta, o motor receberá evento, instante absoluto de ataque, fim nominal e lista de vozes com MIDI, corda, casa, técnica e intensidade. Extensões podem ter duração por nota, curva ou destino, sem alterar o original. Bloco compartilha ataque. Ligadura de duração prolonga a voz. Hammer-on e pull-off pedem articulação reduzida. Slides e bends pedem curva identificada ou aproximação avisada. No retorno B→A amortecer resíduos incompatíveis. Na saída por B manter continuidade. A amostra pode terminar antes dos quatro tempos. Preservar a grade e comparar decaimento natural com guia sustentada identificada. A escuta continua pendente.

## 6. Sequência reversível

| Etapa proposta | Critério de passagem | Retorno seguro |
|---|---|---|
| 1. Referência e dados | Repetir testes musicais, resolver colisões, falhas de escrita e migração em cópia. | Manter os originais e o armazenamento legado intocados. |
| 2. Relógio e grafia | Alinhar Tudo, proteger a recuperação conjunta e validar C♭4, C♭3 e B♯3 em texto, áudio agendado e acessibilidade. | Desligar o transporte experimental. Isolar a correção de grafia. |
| 3. BL-001 fechada | Reproduzir os quatro compassos, destacar casas exatas, repetir sete voltas e seguir em F. Nenhum ataque duplicado ou vazamento de sessão. | Desligar a entrada da aula e restaurar o estado livre. |
| 4. Importação geral | Validar exemplos com e sem título, técnicas pendentes, grade editável, retomada e teclas em telas pequenas. | Manter o leitor anterior acessível em separado e a exportação dos estudos. |

O primeiro trecho só deve ser considerado integrado após os testes futuros do protocolo, incluindo captura real, teste com instrumento e preservação do estudo livre. Esta entrega encerra a especificação EI-001. Não autoriza publicação.
