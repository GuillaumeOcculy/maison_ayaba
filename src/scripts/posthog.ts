/**
 * PostHog (région Europe) : provenance des visiteurs, pages vues, clics, cartes de
 * chaleur et enregistrements de visites (champs de saisie masqués).
 *
 * - La clé du projet n'est pas secrète : elle part dans le navigateur de chaque visiteur.
 *   Sans PUBLIC_POSTHOG_KEY, rien ne démarre.
 * - Les envois passent par le domaine du site (/ingest, voir vercel.json). Astro ajoute un
 *   « / » final aux adresses sans extension et PostHog répond 404 à /config/ : la règle
 *   « /ingest/array/:cle/config/ » le retire, sinon les enregistrements ne démarrent pas.
 * - Seul le vrai site envoie des données : ni le serveur local, ni les versions d'essai de
 *   Vercel, ni les anciennes propositions (/propositions/).
 */
import posthog from 'posthog-js';

const cle = import.meta.env.PUBLIC_POSTHOG_KEY;
const { hostname, pathname } = window.location;
const siteEnLigne = /(^|\.)maison-?ayaba\.(com|fr)$/.test(hostname) && !pathname.startsWith('/propositions/');

/** Envoie un événement nommé (sans effet si PostHog n'a pas démarré). */
export function capturer(nom: string, infos: Record<string, unknown> = {}): void {
  try {
    if (posthog.__loaded) posthog.capture(nom, { page: window.location.pathname, langue: document.documentElement.lang, ...infos });
  } catch {
    // L'analyse ne doit jamais casser le site.
  }
}

/** Ce qui intéresse le visiteur : format réservé, appartement demandé, question ouverte. */
function suivreClic(event: MouseEvent): void {
  const cible = event.target as Element | null;

  const question = cible?.closest?.('details:not(.menu) > summary');
  if (question) {
    // Au moment du clic, « open » n'a pas encore changé : fermé veut dire qu'on l'ouvre.
    if (!(question.parentElement as HTMLDetailsElement).open) {
      capturer('question_ouverte', { question: question.textContent?.trim().replace(/\s*[+↓⌄]$/, '').slice(0, 120) });
    }
    return;
  }

  const lien = cible?.closest?.<HTMLAnchorElement>('a[href]');
  if (!lien) return;
  const bouton = lien.textContent?.trim().replace(/\s+/g, ' ').slice(0, 80);

  // Les annonces seulement (/h/wabi-sabi-cotonou-2ch), pas le profil Airbnb.
  const annonce = lien.href.match(/airbnb\.[a-z.]+\/h\/.*?(\d)ch/);
  if (annonce) {
    capturer('clic_airbnb', { appartement: 'Wabi-Sabi', chambres: Number(annonce[1]), bouton });
  } else if (lien.hostname === 'wa.me') {
    const message = new URL(lien.href).searchParams.get('text') ?? '';
    capturer('clic_whatsapp', { sujet: /\bAyi\b/.test(message) ? 'Ayi' : 'question', bouton });
  } else if (lien.hash === '#prevenir') {
    // Va vers le formulaire d'Ayi. L'inscription elle-même est comptée à part (inscription_ayi).
    capturer('clic_prevenir_ayi', { bouton });
  }
}

if (cle && siteEnLigne) {
  try {
    posthog.init(cle, {
      api_host: '/ingest',
      ui_host: 'https://eu.posthog.com',
      defaults: '2026-08-30',
      capture_heatmaps: true, // nouveau nom de « enable_heatmaps », que PostHog abandonne
      // Clics qui ne déclenchent rien : montre ce que les visiteurs prennent à tort pour un bouton.
      capture_dead_clicks: true,
      // Erreurs du site chez les visiteurs, qu'on ne verrait jamais sinon.
      capture_exceptions: true,
      session_recording: { maskAllInputs: true },
    });
    document.addEventListener('click', suivreClic, { capture: true });
  } catch {
    // L'analyse ne doit jamais casser le site.
  }
}
