# Prática com guitarra e comparação de timbres

**DE-01 · 23/12/2026 · Estudo de viabilidade**

Proposta do fundador para uma etapa futura. O objetivo é tocar uma escala ou tablatura no instrumento real, receber retorno sobre a execução e depois usar a mesma entrada para comparar timbres. Esta nota não altera o escopo aprovado da V21. A captura ao vivo ainda precisa de implementação e teste físico.

## Entrada de áudio

A LIVTRA MOSAIC funciona como interface de áudio USB. O navegador deve pedir permissão quando o músico acionar a entrada e permitir selecionar o dispositivo e o canal. Qualquer interface que forneça ao navegador um canal de guitarra utilizável é candidata a teste. Começar no computador, em HTTPS, com fones, timbre limpo e Loopback desligado para evitar que a base volte pela entrada. Conferir se o canal permanece em silêncio com a guitarra abafada e a base tocando. Evitar duplicar o retorno da guitarra se já houver monitoração direta.

Usar getUserMedia e Web Audio, com processamento local e captura desligada por padrão. Conferir se os ajustes de ganho automático, redução de ruído e cancelamento de eco podem ser desativados. Encerrar a captura ao sair do modo. A proposta dispensa comandos para a pedaleira. O manual documenta MIDI para controle de parâmetros e efeitos. Não pressupor que a guitarra gere eventos de nota via USB. Uma entrada Web MIDI para instrumentos que já enviam notas seria um recurso distinto.

## Primeiro experimento

1. **Treino livre** — Começar com pentatônica menor de Lá. Pedir Lá, Dó e Ré, uma nota por vez, avançando após uma detecção estável. Mostrar a posição recomendada e avaliar a altura com oitava. Um Mi4 na 1ª corda solta e na 2ª corda, casa 5 tem a mesma altura. Não atribuir erro de digitação a partir da frequência isolada.
2. **Treino no tempo** — Reaproveitar o [contrato de eventos de EI-001](../EI-001/EI-001_Eventos.json). Na BL-001, a 60 BPM, tocar Mi4, Si3, Dó4 e Lá3 sobre C, G, Am e F. Os ataques de referência ocorrem aos 0, 4, 8 e 12 segundos após a contagem. Usar o relógio da base. Separar o instante estimado da palhetada do momento em que a altura ficou estável. Calibrar a latência antes de pontuar o ritmo.
3. **Retorno** — Distinguir nota correta, nota diferente, entrada antecipada ou atrasada e sinal inconclusivo. Não descontar pontos por baixa confiança. Oferecer repetição A–B mais lenta das passagens difíceis. Se o ritmo da tablatura for desconhecido, manter apenas o modo livre até confirmação.
4. **Validação** — Medir falsos acertos com a base isolada, erros de oitava, ataques repetidos, silêncio e notas consecutivas em cordas diferentes. Repetir com efeito de distorção e delay para identificar limites. Reservar acordes, bends e avaliação de técnica para estudos posteriores.

## Extensão do Tone Lab

Comparar duas gravações locais da mesma frase com presets selecionados manualmente. Oferecer reprodução A/B com volume de escuta aproximado, preservando os originais. Comparar ataque, sustentação, ruído e presença na banda. Duas execuções podem diferir por causa da palhetada. Para isolar o efeito do preset seria preciso processar a mesma tomada limpa pelos dois timbres e validar o roteamento. Não presumir suporte a reamplificação da MOSAIC ou execução de arquivos de preset no navegador.

## Referências

- Manual MOSAIC do projeto, seções Global Settings Interface, Audio Interface Function e MIDI Control.
- [LIVTRA · MOSAIC e gravação USB-C](https://livtramusic.com/products/mosaic/content-en.html)
- MDN · [Entrada de mídia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia), [AudioWorklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet), [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder) e [Web MIDI](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API).
