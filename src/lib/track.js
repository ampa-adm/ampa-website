/*
 * Medição de cliques nos CTAs e envio do formulário.
 * Só registra se o visitante aceitou cookies de medição.
 * Os eventos vão para window.dataLayer (Google Tag Manager) e, se existir,
 * para window.plausible. Conecte a ferramenta escolhida no index.html.
 */

export const CONSENT_KEY = 'ampa-consent';

export function getConsent() {
    try {
        return localStorage.getItem(CONSENT_KEY);
    } catch {
        return null;
    }
}

export function setConsent(value) {
    try {
        localStorage.setItem(CONSENT_KEY, value);
    } catch {
        /* armazenamento indisponível: segue sem lembrar a escolha */
    }
}

export function track(event, props = {}) {
    if (typeof window === 'undefined' || getConsent() !== 'accepted') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...props });
    if (typeof window.plausible === 'function') window.plausible(event, { props });
}
