/**
 * Se souvient du lien par lequel le visiteur est arrivé (utm_source=instagram, utm_campaign=…).
 *
 * Pourquoi : ces repères ne sont que dans l'adresse de la première page. Une personne arrivée par
 * le lien d'une influenceuse passe ensuite de l'accueil à la page d'Ayi, et l'adresse ne dit plus
 * d'où elle vient. On les garde le temps de la visite (sessionStorage : effacé à la fermeture de
 * l'onglet) pour les joindre à l'inscription sur la liste d'attente (ListeAttente.astro).
 */
const CLE = 'ayaba-provenance';
const REPERES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

/** À appeler sur chaque page : un nouveau lien suivi remplace l'ancien. */
export function noterProvenance(): void {
  try {
    const adresse = new URLSearchParams(window.location.search);
    const trouves = REPERES.filter((r) => adresse.get(r)).map((r) => [r, adresse.get(r)!.slice(0, 100)]);
    if (trouves.length) sessionStorage.setItem(CLE, JSON.stringify(Object.fromEntries(trouves)));
  } catch {
    // Stockage bloqué (navigation privée) : on perd la provenance, jamais l'inscription.
  }
}

export function lireProvenance(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(CLE) ?? '{}');
  } catch {
    return {};
  }
}
