// Ciclo di gioco a passo fisso: la logica gira sempre a 60 aggiornamenti/s,
// il disegno avviene a ogni frame del browser.
IDDRHA.Ciclo = (function () {
  const PASSO_MS = 1000 / IDDRHA.Config.FPS_LOGICI;
  const MAX_RECUPERO_MS = 250; // evita la "spirale della morte" dopo una pausa del browser

  let aggiorna = null;
  let disegna = null;
  let attivo = false;
  let ultimo = 0;
  let accumulo = 0;

  function frame(adesso) {
    if (!attivo) return;
    accumulo += Math.min(adesso - ultimo, MAX_RECUPERO_MS);
    ultimo = adesso;
    while (accumulo >= PASSO_MS) {
      aggiorna(PASSO_MS / 1000);
      accumulo -= PASSO_MS;
    }
    disegna();
    requestAnimationFrame(frame);
  }

  return {
    avvia: function (funzioneAggiorna, funzioneDisegna) {
      aggiorna = funzioneAggiorna;
      disegna = funzioneDisegna;
      attivo = true;
      ultimo = performance.now();
      accumulo = 0;
      requestAnimationFrame(frame);
    },
    ferma: function () { attivo = false; },
    attivo: function () { return attivo; }
  };
})();
