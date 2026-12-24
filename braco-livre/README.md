# Braço Livre

Protótipo de estudo de guitarra e violão para a plataforma universal que reunirá Tone Lab e PraticLab. O músico poderá relacionar o que toca no braço às notas da escala e aos acordes da base.

## Prioridade de desenvolvimento · 23/12/2026

O fundador definiu o **PraticLab** como primeira frente de desenvolvimento. Os três pilares são **aprender a tocar, evoluir musicalmente e se divertir com a guitarra**. A navegação entre o catálogo e o estúdio está em teste na branch de desenvolvimento. A seleção de timbre na pedaleira continua manual.

**[REV-001 · Revisão de produto e engenharia](REV-001/README.md)** · A Direção consolidou os pareceres de Engenharia, Áudio e Teoria. A revisão inclui contraprovas e uma proposta de arquitetura. A candidata PL-003 continua em bancada e a pista da PL-002 fica preservada.

**[PL-003 · Notas inesperadas com a MOSAIC](PL-003/README.md)** · Parecer SD-002 revisado. Investigação de áudio e engenharia em branch separada. A pista e o site privado da PL-002 ficam preservados.

**[PL-002 · Pista e Tirador de Solo](PL-002/README.md)** · Revisão atual do [PraticLab](praticlab/index.html). Feedback visual para braço, áudio e MIDI. O estudo por trechos parte de tablaturas coladas. Inclui preparação do site e ensaios de resposta. O teste com a interface física e a publicação pública seguem pendentes.

**[PL-001 · Estúdio de prática](PL-001/README.md)** · [Código da página](praticlab/index.html), exercícios em 12 tons, desafios, entrada de áudio e MIDI experimental. A validação com hardware e a publicação seguem pendentes.

## Estado em 23 de dezembro de 2026

A V20 e o Estúdio de Solos são protótipos independentes. O fundador incluiu no escopo o player de tablaturas com avanço, repetição de trechos e velocidade ajustável. A Direção recebeu o diagnóstico musical e os ensaios de áudio. A Engenharia concluiu o diagnóstico EI-001 e verificou os dois P0 em cópia experimental. A revisão da Direção e a integração continuam pendentes.

**[Consolidação da V21 e encaminhamento a EI-01](DE-01/Consolidacao-V21.md)** · Dois defeitos reproduzidos na V20, critérios de aceite e documentação dos agentes.

- [Diretriz de registro no Git e responsabilidades](AGENTS.md)
- [Direção Executiva, aula piloto e Anexo A sobre o player](Braco_Livre_DE01_Direcao_Executiva_v1.0.md)
- [TM-001 · Auditoria musical](Braco_Livre_TM01_Contexto_v1.0.md)
- [EI-001 · Arquitetura e integração](Braco_Livre_EI01_Contexto_v1.0.md)
- [SD-001 · Áudio e sincronismo](Braco_Livre_SD01_Contexto_v1.0.md)

## Direção aprovada para a unificação

- [Um site para escolher o timbre e praticar](DE-01/Unificacao.md) · Tone Lab e PraticLab são os nomes preferidos das áreas. FretLab é a preferência inicial para a plataforma. A marca pública segue em avaliação.

## Estudo de viabilidade

- [Desafios com guitarra · Acerte a terça](DE-01/Desafios.md) · exercício manual em três fases e proposta para avaliação futura.

- [Prática com guitarra e comparação de timbres](DE-01/Pratica-com-guitarra.md) · proposta de leitura de notas pelo áudio da interface, ainda sem implementação.

## Engenharia · EI-001

- [Parecer e integração](EI-001/EI-001_Integracao.md) · causas, correções experimentais, relógio, dados e sequência proposta.
- [Contrato de eventos](EI-001/EI-001_Eventos.json) · aula BL-001 e tablatura com ritmo desconhecido.
- [Testes e limites](EI-001/EI-001_Testes.md) · [resultados isolados](EI-001/resultado.json) e [captura em navegador](EI-001/navegador.json).

Em `braco-livre/`, execute `node EI-001/aceite.cjs --conferir` para comparar V20 e cópia. O teste `node DE-01/reproduzir-p0.cjs` continua reproduzindo os dois defeitos da referência. A cópia é gerada fora dos HTMLs originais. Use `node EI-001/conferir-navegador.cjs` para validar o registro de 12 partidas com síntese e amostras a 60, 100 e 200 BPM.

## Protótipos preservados

- [Braço Livre V20](upload/Braco_Livre_V20.html) contém o braço interativo, o campo harmônico, as escalas e a base de acompanhamento.
- [Estúdio de Solos](upload/estudio-de-solos.html) organiza tablaturas em texto e oferece metrônomo, registro manual de repetições e anotações locais.

Os dois HTMLs originais estão em `upload/`. Os documentos foram adaptados ao repositório público com referências relativas e identificação do fundador pela conta do projeto. Os arquivos editáveis substituem a necessidade de distribuir o pacote ZIP.

## Verificação

A partir de `braco-livre/`, execute `node tests.cjs` com Node.js. O teste usa as funções musicais do HTML local. Na V20 de referência, foram verificados 336 acordes e 2.412 percursos, com zero divergências nos critérios avaliados. O exemplo Dó♯/Ré♭ no console destaca uma questão de grafia para TM. A validação visual, auditiva e ergonômica segue pendente.

O [caso BL-001](BL-001_teste_player.json) descreve a sequência C → G → Am → F. As terças são Mi, Si, Dó e Lá. A seleção dos compassos 2 e 3 dura oito segundos por volta a 60 BPM. O caso especifica um teste futuro do player.

## Áudio da V20

O HTML preserva os créditos, links, condições e descrição das adaptações dos bancos incorporados. Os créditos do próprio protótipo indicam 20 amostras do [Salamander Drumkit de Alexander Holm](https://github.com/studiorack/salamander-drumkit) sob [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) e 63 amostras do FluidR3 GM de Frank Wen, distribuídas por Benjamin Gleitzman em [MIDI.js Soundfonts](https://gleitz.github.io/midi-js-soundfonts/), sob [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Os termos desses bancos são próprios de cada fonte.
