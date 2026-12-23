# Um site para escolher o timbre e praticar

**DE-01 · 23/12/2026 · Proposta de arquitetura e nomenclatura para discussão**

O fundador identificou a unificação como prioridade antes dos desafios. Os nomes e o desenho abaixo são uma recomendação da Direção. O site, os endereços e os protótipos continuam inalterados.

## Decisão proposta

Usar **Braço Livre** como nome da plataforma para guitarra e violão. Conservar **Mosaic Tone Lab** como nome da biblioteca independente para a LIVTRA MOSAIC. Nomear a área de aprendizagem e treino **Estúdio de Prática**. No menu, usar palavras curtas em português. A marca da pedaleira fica associada à área em que ela importa.

| Menu principal | O que o músico encontra |
| --- | --- |
| Início | Retomar o último estudo, abrir um treino ou encontrar um timbre. |
| Timbres | Mosaic Tone Lab, com filtros por banda e uso, fichas de presets e referências de equipamentos. |
| Praticar | Estúdio de Prática, com Escalas e harmonia, Solos e tablaturas e exercícios guiados. |
| Manual | Ajuda do site e orientações específicas da pedaleira em seções distintas. |

Bandas e Multiuso continuam acessíveis em Timbres. Preservar as rotas existentes `#/bandas`, `#/multiuso`, `#/timbres` e `#/manual`. O Estúdio de Solos passa a ser uma ferramenta de Praticar. Os desafios poderão entrar na mesma área quando houver um piloto. Se a prioridade for preservar a marca atual no cabeçalho, a mesma estrutura funciona com Mosaic Tone Lab no topo e Braço Livre como nome do estúdio.

## Primeiro percurso para testar

1. O músico abre a ficha de um timbre limpo e escolhe **Praticar com este timbre**. O estúdio apresenta a referência selecionada e permite abrir o estudo **Uma nota por acorde** em Dó maior, a 60 BPM.
2. Ao tocar C → G → Am → F, o aluno busca Mi → Si → Dó → Lá. Pode consultar a ficha ou escolher outro timbre sem perder tom, posição, andamento, compasso e seleção de repetição.
3. Na volta pela página inicial, **Continuar estudo** recupera a sessão pausada. Quem entra diretamente em Praticar pode fazer o mesmo exercício sem pedaleira, preset ou permissão de microfone.

O site carrega a referência do preset. O guitarrista seleciona o som no equipamento. Evitar mensagens que sugiram ativação automática. A base usa os instrumentos do estúdio. O ritmo da base e o timbre da guitarra do aluno são escolhas independentes.

## Critérios para o primeiro protótipo

- Reutilizar o cabeçalho e a navegação em todas as telas. Usar um único controle de reprodução na sessão de prática.
- Manter os identificadores do estudo e da ficha de timbre separados. Guardar o progresso localmente. Se uma ficha deixar de existir, abrir o estudo com a opção de escolher outra.
- Ao consultar uma ficha, preservar a sessão. Ao voltar, evitar reinício automático de áudio ou duplicação da base. Conferir também o botão Voltar do navegador.
- Testar os caminhos timbre → prática → troca de timbre → retomada e prática direta sem equipamento. Validar no computador e no celular.
- Testar esses percursos antes de adicionar desafios ou captura de guitarra. Manter a revisão das correções de [EI-001](../EI-001/EI-001_Integracao.md) como trabalho independente.
