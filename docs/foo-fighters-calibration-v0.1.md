# Foo Fighters — calibração de referência v0.1
Status: candidato, importação e áudio pendentes. Perfil HSS, E Standard, saída Party.

## Evidência
Três exportações recentes contêm os mesmos presets FF CL, FF OV, FF DST (manifestos internos idênticos) e IRs idênticos. Os arquivos EAD exportados variam em bytes, embora tenham mesmos nomes e tamanhos; não se afirma identidade binária de AMP entre exportações. Cada bundle preserva integralmente o EAD de sua própria fonte. O FF OV antigo usava Mar8001; o atual usa VXAC30. Mantemos o atual.

[MANUAL] VXAC30 modela Vox AC30; Mar8001, Marshall JCM800; MesR2, Mesa Rectifier. AC30212, Mar412A e Mes412A são as respectivas famílias de gabinete. Low Cut 20–500 Hz, High Cut 2–20 kHz. Os valores em Hz são convertidos pela escala logarítmica inferida e usada no projeto; confirmar o arredondamento no editor.

[PESQUISA] Entrevista com os três guitarristas, com contraste entre AC30/Hiwatt em estúdio e Dual Rectifier ao vivo: https://www.premierguitar.com/podcast/shred-with-shifty/foo-fighters-tones-like-these
Rig Shiflett 2024: Friedman BE-100 e Vox AC30: https://www.premierguitar.com/videos/rig-rundown/chris-shiflett-2024
Não são ajustes exatos de uma gravação.

## Hipótese de calibração
| Nome | Referência atual | AMP / CAB | Low Cut Hz | High Cut Hz | Captador |
|---|---|---|---|---|---|
| FF CL2 | FF CL | VXAC30 / AC30212 | 82 (mesmo) | ~10375 → 9500 | single braço / braço+meio |
| FF OV2 | FF OV | VXAC30 / Mar412A | 91 (mesmo) | ~9037 → 8200 | HB ponte |
| FF DST2 | FF DST | MesR2 / Mes412A | 20 → 85 | 20000 → 9000 | HB ponte |

Cortes moderados de agudo em CL/OV e limitação da faixa muito ampla da distorção; objetivos são reduzir excesso de graves e aspereza sem mudar saturação. Nenhum diagnóstico acústico foi feito. Preservar todos os outros campos, modelos, cadeia, efeitos, nível e volume de preset. Volume numérico igual não garante igualdade de percepção.

## Cadeia e auditoria
FX1 → FX2 → AMP → CAB → DEL → MOD → REV → EQ. O JSON registra todos os parâmetros serializados e estados, incluindo valores opacos preservados. O tipo MOD variant 11 e campos adicionais do firmware atual não estão confirmados pelo manual; não editados. Nenhum Presence/Master fictício.
Todos os parâmetros modificados dentro da faixa documentada; ZIP, estrutura, índices, IR CRC e conteúdo dos assets comparados com a exportação de origem. Os manifests de presets são reproduzíveis nas três exportações; não há identidade binária EAD entre exportações. Não publicar os backups ou EAD/IR.

## Importação e teste
Escolher posições livres. Como AMP e IR já estão na Mosaic, desativar Import AMP/Distortion e Import IR se o ToneCommand preservar o mapeamento para os mesmos modelos instalados; conferir AMP/CAB depois de importar. Assim não sobrescrever modelos compartilhados. Master baixo no primeiro teste. Mesmo volume de comparação e mesmo captador: tocar a mesma passagem original e revisada. Se o som ficar escuro, subir High Cut em passos de 500 Hz; se fino, reduzir Low Cut em passos de 10 Hz; se embolado, subir Low Cut em passos de 10 Hz; se chiado em pausa, investigar gate separadamente. Não realizar todas as mudanças simultaneamente.

Para reproduzir: python tools/generate_foo_calibration.py BACKUP.npreset data/banks/foo-fighters-calibration-v0.1.json DIRETORIO_SAIDA
Requer backup recente que corresponda aos hashes das receitas. O índice interno de origem não define o destino do usuário.
