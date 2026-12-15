# mosaic-tone-lab
Biblioteca independente de timbres para LIVTRA MOSAIC, com presets, equipamentos, efeitos e laboratório de sound design.

## Catálogo e controle de qualidade

- [Índice versionado de bancos](data/catalog.json): famílias, receitas, documentos, versões e estados de validação.
- [Fluxo de desenvolvimento e testes](docs/workflow.md): como pesquisar, gerar, testar, corrigir e aprovar.

| Banco | Receita / documentação | Situação inicial |
|---|---|---|
| Multiuso (protótipo 01) | [Dados](data/banks/multiuse-v0.1.json) · [Documentação](docs/multiuse-v0.1.md) | Candidato |
| Piloto genérico | [Piloto v0.1](docs/pilot-v0.1.md) | Arquivado |
| RHCP | [Dados](data/banks/rhcp-v0.1.json) · [Documentação](docs/rhcp-v0.1.md) | Candidato |
| Classic/Southern Rock | [Dados v0.2](data/banks/classic-southern-v0.2.json) · [Documentação v0.2](docs/classic-southern-v0.2.md) | Candidato |

O índice é a fonte de verdade do estado atual. Um arquivo gerado não é um preset sonoramente aprovado.

### Reproduzir os arquivos

Com Python 3 e seu próprio backup nativo da Mosaic:

```bash
python tools/generate_bank.py BACKUP.npreset data/banks/rhcp-v0.1.json pasta_rhcp
python tools/generate_bank.py BACKUP.npreset data/banks/classic-southern-v0.2.json pasta_classic
```

Nenhum backup nativo completo, modelo AMP/IR proprietário ou banco pessoal privado é publicado aqui. Os arquivos de importação são gerados localmente a partir de um backup compatível fornecido pelo usuário. Projeto independente, sem vínculo oficial com a LIVTRA.

Os lotes são identificados pelo estilo/nome, não por posição física do pedal. Escolha o destino livre na janela de importação.

### Coleção v0.1 — protótipo completo

40 presets únicos, 19 bandas, 57 associações, 8 multiuso. Todos candidatos; aprovação de áudio pendente. 

- [Catálogo para o site](data/site-catalog-v0.1.json)
- [Inventário do manual](data/manual-reference-v0.1.json)
- [Documentação da coleção](docs/artist-collection-v0.1.md)
- [Missão para Codex](docs/CODEX-MISSAO-001.md)

Gerar 23 novos candidatos com backup compatível: python tools/generate_artist_collection.py BACKUP.npreset data/banks/artist-collection-v0.1.json pasta_nova.

Os 17 anteriores continuam com suas versões/geradores próprios. Os arquivos binários são privados, gerados a partir de backup do usuário; não são distribuídos neste repositório público.

## Consultar o protótipo navegável

Na raiz do repositório, execute `python3 -m http.server 3000 --bind 127.0.0.1` e abra `http://127.0.0.1:3000/` no navegador. O catálogo é estático e lê os JSONs versionados em `data/`. Cada ficha oferece a receita pública do banco e o histórico técnico. As ilustrações de amplificador, caixas, pedais e controles foram desenhadas para este projeto e seguem a licença do repositório.

Execute `python3 tools/validate_site_catalog.py` para verificar o contrato dos dados. Com Playwright para Python e Chromium disponíveis, execute `python3 tools/test_site_ui.py http://127.0.0.1:3000/` com o servidor ativo. Para incluir a auditoria de acessibilidade, acrescente `--axe /caminho/para/axe.min.js` (axe-core 4.10.3). A opção `--screenshots DIRETORIO` captura a página inicial em desktop e celular.

### Biblioteca de referências AMP (v0.1)

Na navegação, **Amplificadores** agrupa os 30 códigos de fábrica (25 guitarra, 5 baixo) em 20 fichas documentais. A seção permite pesquisa por marca, código MOSAIC, artista ou perfil sonoro; filtros por instrumento e marca; e ligação de cada ficha aos presets candidatos que usam seus códigos. O guia de escolha apresenta hipóteses de aplicação, não presets aprovados.

- [Dados da biblioteca](data/amp-library-v0.1.json): correspondência com o manual, fontes de equipamentos/artistas e graus de certeza.
- [Documentação e critérios](docs/amp-library-v0.1.md)
- Desenhos vetoriais originais em [site/amp-library.js](site/amp-library.js). Sem fotografias, recursos externos ou arquivos proprietários.
