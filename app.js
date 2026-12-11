function aggiornaStatoConnessione() {
    statoRete.textContent = navigator.onLine
        ? 'Connessione attiva (online)'
        : 'Modalita offline (risorse servite dalla cache)';
}

btnAzione.addEventListener('click', () => {
    statoRete.textContent = 'Azione eseguita correttamente anche in PWA!';
});

window.addEventListener('online', aggiornaStatoConnessione);
window.addEventListener('offline', aggiornaStatoConnessione);
aggiornaStatoConnessione();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            await navigator.serviceWorker.register('./sw.js', { scope: './' });
        } catch (errore) {
            console.error('Registrazione Service Worker fallita:', errore);
        }
    });
}