# Fluxo oficial de desenvolvimento

1. Pesquisar o rig real (música, guitarrista, época, fonte primária), consultar o manual e confirmar os parâmetros com dados nativos.
2. Criar lote: banco A/B/C ou variantes justificadas. Registrar a receita JSON, versão, modelos, cadeia, parâmetros, valores, captadores, perfil de saída, referências e hipóteses.
3. Gerar .npreset com backup compatível do usuário. Validar ZIP, schema/versão, posições, mapeamento, valores e integridade de assets. Não publicar os binários proprietários; guardar as entregas privadas.
4. Fazer commit de receita, gerador e documentação. Atualizar `data/catalog.json`, registrar commit e status; só marcar candidato após validação estrutural.
5. Usuário importa e testa fisicamente. Registrar separadamente importação e som. Feedback ideal: versão do preset, captador, saída, problema sonoro, mudança desejada; não exigir todos os detalhes para aceitar um relato.
6. Revisar de forma incremental, poucos parâmetros por vez, conservar a receita anterior e gerar nova versão (v0.2, v0.3 etc.). Preservar histórico no Git. Não alterar receita aprovada sem versionamento.
7. Aprovar somente após confirmação explícita do usuário. A versão testada não é necessariamente a aprovada. Se faltar evidência, manter pendência e continuar outros lotes.
8. Quando houver catálogo consistente, construir página HTML usando dados versionados. Exibir referências, valores, status e modo de geração/download permitido.

## Salvaguardas
- Código, dados, documentação e histórico ficam no GitHub público; manual original, backups e arquivos de importação que incluam assets proprietários ficam privados. Para preservar a capacidade de regeneração, mantenha uma cópia do backup nativo de referência fora do repositório público.
- Banco pessoal privado não é distribuído no GitHub; seus arquivos e documentação ficam privados até autorização específica.
- Não tratar destinos de bancos como fixos. O catálogo virtual pode ter mais timbres que a capacidade física. Confirmar posições antes de importar; não substituir modelos AMP/IR inadvertidamente.
- Nenhuma comunicação direta com firmware, USB ou MIDI no projeto atual.
- O estado do catálogo é atualizado por lote e por resultado de teste, sem presumir aprovação.

**Identificação:** não utilizar P19/P20/P21 ou qualquer número físico para nomear ou identificar lotes na documentação atual ou interface. O slot interno do manifesto é apenas origem técnica; o usuário remapeia livremente o destino.

## Prioridade atual — calibração
Antes de retomar bancos de artistas, concluir a calibração dos timbres multiuso com controles nativos e o ambiente real, conforme [protocolo de calibração](calibration-multiuse.md).

### Entregável do protótipo 01
Entregar os oito presets multiuso importáveis diretamente; controles nativos são base interna de construção, não tarefa obrigatória ao usuário. Colher feedback dos candidatos, preservar versões e manter artistas pausados.
