// Configurazione globale e namespace del gioco.
// Tutti i moduli si registrano come proprietà di window.IDDRHA.
window.IDDRHA = window.IDDRHA || {};

IDDRHA.Config = Object.freeze({
  TITOLO: "IDDRHA – BLU SU LECCE",
  VERSIONE: "1.0.0",
  LARGHEZZA: 320,      // risoluzione logica (pixel)
  ALTEZZA: 240,
  TILE: 16,            // lato di una casella della mappa
  FPS_LOGICI: 60,      // aggiornamenti al secondo
  ENERGIA_INIZIALE: 100,
  NUMERO_LIVELLI: 5
});
