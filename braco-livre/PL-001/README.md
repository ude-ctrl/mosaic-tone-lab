# PL-001 · PraticLab 0.1

23/12/2026 · Direção Executiva · Desenvolvimento em `braco-livre/de01`. Teste de bancada concluído. Validação com instrumentos e publicação pendentes.

## Direção do produto

O fundador definiu três motivos para abrir o PraticLab. O mesmo exercício deve servir aos três.

| Objetivo | O que o músico faz | Como conferir |
| --- | --- | --- |
| Aprender a tocar | Ouve a frase, identifica a tônica e toca cada nota com uma posição sugerida. | O alvo espera até receber a nota na oitava correta. |
| Evoluir musicalmente | Escolhe 40 a 180 BPM, ouve quatro pulsos e toca com metrônomo e repetição. | Cada pulso recebe uma tentativa, ou um compasso por terça. Ausências contam como erros. |
| Se divertir com a guitarra | Resolve oito alvos sorteados, sem cronômetro. | A primeira resposta vale um ponto. O melhor resultado fica neste navegador por tom e exercício. |

Para o primeiro teste, toque Lá na sexta corda, casa 5. Passe para Dó na casa 8. Em seguida tente a pentatônica menor de Lá inteira e volte ao mesmo exercício em Evoluir a 60 BPM. Aumente 5 BPM após duas voltas confortáveis. Para terminar, tente encontrar oito notas em Desafio.

## Decisões desta versão experimental

- Manter o [catálogo](../../index.html) como entrada principal. O [estúdio](../praticlab/index.html) herda o CSS do Tone Lab e adapta o layout ao braço. As 40 fichas passam o identificador e o nome do timbre. O retorno aponta à ficha original. A referência ao timbre não altera o equipamento ou a síntese de demonstração.
- Manter os protótipos em upload intactos. O estúdio tem motor próprio. Cobre pentatônica menor, escala maior, menor natural e terças de I–V–vi–IV, em 12 tons. No exemplo de Dó, C → G → Am → F pede Mi4 → Si3 → Dó4 → Lá3. No desafio de terças vale qualquer oitava.
- Oferecer braço virtual sem permissões. Em áudio, o navegador pede acesso à entrada escolhida e analisa localmente uma nota de cada vez. O medidor mostra nível, nota e desvio. A entrada não é gravada, enviada ou roteada para saída. Em MIDI, ouvir apenas Note On com velocidade positiva. Sem SysEx ou controle de presets. Ao ocultar a página, desligar a entrada.
- Os controles permitem ouvir, avançar, voltar, variar o andamento e repetir o percurso. O player de tablatura com seleção A–B, a importação de arquivos e o estudo completo do campo harmônico permanecem no escopo futuro.
- A captura estima altura. Não identifica corda, casa, digitação ou acordes simultâneos. O modo Evoluir verifica o alvo vigente sem medir precisão rítmica em milissegundos. O detector exige três leituras estáveis e uma pausa para repetir a mesma nota. A reprodução usa síntese simples. As amostras da V20 servem apenas aos testes.

## Como reproduzir

Na raiz do projeto, execute os comandos abaixo. O servidor local expõe apenas a cópia local na própria máquina. Abra http://127.0.0.1:3000/ e escolha PraticLab no menu ou na ficha de um timbre.

```sh
python3 tools/validate_site_catalog.py
node braco-livre/PL-001/testes.cjs --v20
node braco-livre/PL-001/gerar.cjs > PraticLab_v0.1.html
node braco-livre/PL-001/gerar.cjs --teste > bancada.html
python3 -m http.server 3000 --bind 127.0.0.1
```

A opção `--v20` requer FFmpeg. Use Node.js 18 ou superior. O HTML portátil inclui as referências de nome, função e amplificador do catálogo público em um seletor local. O arquivo bancada.html usa entradas simuladas e mostra PASSOU no título e no console ao terminar. Deixe a aba ativa. Não versionar as cópias geradas.

## Resultados da bancada

| Verificação | Resultado |
| --- | --- |
| Percursos de tom, exercício e direção | 144/144 com notas e posições esperadas |
| Ondas sintéticas com segundo harmônico | 135/135 de MIDI 40 a 84, em 44,1, 48 e 96 kHz |
| Mensagens MIDI simuladas | 80/80 nos 16 canais, incluindo Note Off, velocidade zero, CC e troca de programa |
| [Amostras da V20](../README.md#áudio-da-v20) entre MIDI 40 e 84 | Primeira detecção estável correta em 15/15 de guitarra limpa e 15/15 de nylon. Janelas de 2048 amostras a cada 30 ms até 600 ms. |
| Catálogo | Validador de dados aprovado. As 40 fichas geraram URLs com nome, identificador e retorno corretos em ensaio local com os JSONs do projeto. |
| Interface | Inspeção em larguras de 1300 e 390 px no Qt WebEngine. Três modos, entrada simulada, permissão recusada, desligamento e contagem aprovados. |

## Antes da publicação

1. **SD-01** deve testar a MOSAIC por USB de dados com fones, Loopback desligado e som limpo. Selecionar Áudio, dispositivo e canal com sinal. Tocar as seis cordas soltas e o percurso de Lá. Registrar erros de oitava, omissões e notas extras em três voltas a 60 e 90 BPM. Comparar com drive e outra interface disponível.
2. **EI-01** deve comparar com um controlador MIDI físico que envie notas, medir latência por entrada, verificar troca de dispositivo e reconexão no Chrome e Edge, inclusive em HTTPS. Conferir se a preparação do site inclui a pasta do estúdio e preserva os arquivos privados fora da publicação.
3. **TM-01** deve revisar digitação e clareza das instruções com um iniciante, incluindo a diferença entre tônica da tonalidade e terça do acorde.
4. **DE-01** deve avaliar os resultados, a navegação e a decisão de publicar com o fundador. O registro desta versão não implica aprovação comercial, merge ou deploy.
