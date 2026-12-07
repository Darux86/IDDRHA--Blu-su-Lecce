# Architettura tecnica – IDDRHA – BLU SU LECCE

## Tecnologia
HTML5 + CSS + JavaScript puro con elemento `<canvas>` 2D. Nessuna libreria esterna, nessuna immagine esterna, nessuna connessione Internet.

**Perché script classici e non moduli ES:** i browser bloccano i moduli ES quando la pagina è aperta da `file://`. Con script classici il gioco parte con un doppio clic su `index.html`.

## Convenzioni
- Un solo oggetto globale: `window.IDDRHA`.
- Ogni modulo è una funzione auto-eseguita che si registra come `IDDRHA.NomeModulo` (es. `IDDRHA.Ciclo`).
- Un modulo dipende solo da moduli caricati prima di lui in `index.html`.
- Nomi di file, funzioni, commenti e testi in italiano.
- Risoluzione logica 320×240, tile 16×16 px, scala intera sullo schermo per pixel nitidi.
- Logica a passo fisso 60 Hz, disegno a ogni frame del browser.

## Moduli previsti (cartelle in `js/`)
| Cartella | Responsabilità | Fase |
|---|---|---|
| `motore/` | Ciclo di gioco, input, gestione stati/schermate | 1 (ciclo), 3, 8 |
| `grafica/` | Palette, sprite pixel art generati da codice, tile, disegno mappa | 2 |
| `movimento/` | Movimento di IDDRHA e collisioni | 3 |
| `parcheggi/` | Parcheggi, pittura, animazione, conteggio | 4 |
| `stato/` | Voti, energia, rabbia e recupero | 5 |
| `personaggi/` | Commercianti, automobilisti, cittadini, turisti, fumetti | 6 |
| `livelli/` | Sei mappe e sistema dei livelli | 7 |
| `interfaccia/` | HUD, menu, schermate | 8 |
| `audio/` | Suoni sintetizzati con Web Audio API (nessun file esterno) | 8 |
| `salvataggi/` | Salvataggio progressi su `localStorage` | 8 |

## Ordine di caricamento (da aggiornare a ogni fase)
1. `js/config.js`
2. `js/motore/ciclo.js`
3. `js/main.js` (sempre ultimo)

## Scelte previste per le fasi successive
- **Grafica:** sprite definiti come matrici di caratteri in codice e disegnati su canvas offscreen, con palette limitata. Nessun file immagine.
- **Audio:** oscillatori Web Audio, con interruttore per disattivarlo; il gioco funziona anche senza.
- **Salvataggi:** `localStorage` con gestione degli errori, perché può non essere disponibile.
- **Mobile:** joystick virtuale e pulsanti DIPINGI/PAUSA sovrapposti al canvas (Fase 8).

## Verifica
`node test/verifica_struttura.js` controlla file, sintassi e avvio simulato del ciclo di gioco.
