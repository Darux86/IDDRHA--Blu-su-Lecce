# IDDRHA – BLU SU LECCE

Piccolo gioco arcade satirico in pixel art 8 bit, visuale dall'alto, ambientato in una versione di Lecce.

## Come avviarlo
Apri `index.html` con un browser moderno (doppio clic). Non servono server né connessione Internet.

## Stato
Sviluppo a fasi. Vedi `PROGRESSO.md` per lo stato aggiornato e `docs/ARCHITETTURA.md` per l'architettura.

## Verifica tecnica
```
node test/verifica_struttura.js
```

## Voti e consenso

- Ogni striscia dipinta di blu: -5 voti e -10% consenso.
- Ogni striscia ridipinta di bianco: +3 voti e +10% consenso.
- Ogni fungo raccolto: +10 voti e +50% consenso.
- Ogni DJ set (una ricompensa per pressione continua): +5 voti e +20% consenso.

Voti e consenso non si rigenerano col tempo; le ricompense sono limitate a 100.

Aggiornamento: cinque schermate di completamento, tre game over e vittoria finale sostituite con le illustrazioni approvate. Indicatori di fine livello dinamici.


Musica di gioco: MIERU (MP3 fornito), in loop; DJ e vittoria mantengono le musiche dedicate. M attiva/disattiva audio.
