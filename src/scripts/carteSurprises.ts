/**
 * Surprises de la carte du quartier : quand on clique sur un lieu, le vacancier y apparaît dans une bulle.
 * Chaque scène est une fonction du temps (en secondes) qui renvoie son dessin SVG.
 * Repère d'une scène : sol à y = 0, vers le haut = y négatif, environ 150 de large sur 90 de haut.
 */
type P = [number, number];
interface Pose { tete: P; cou: P; bassin: P; jambes: [P[], P[]]; bras: [P[], P[]] }

const PEAU = '#7A4A2E', NUIT = '#2C1810', OR = '#C99A3B', TERRA = '#BE4A2F', CREME = '#F7F1E6', VERT = '#3E8E4A';
export const borne = (v: number) => Math.min(1, Math.max(0, v));
/** 0 avant `a`, 1 après `b`, en douceur entre les deux. */
const passe = (t: number, a: number, b: number) => { const k = borne((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const n = (v: number) => v.toFixed(1);
const trait = (pts: P[], c: string, w: number) => `<polyline points="${pts.map((p) => `${n(p[0])},${n(p[1])}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rond = (p: P, r: number, c: string, plus = '') => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${r}" fill="${c}" ${plus}/>`;

const jambe = ([hanche, genou, pied]: P[]) => trait([hanche, genou, pied], PEAU, 5.5) + trait([hanche, mix(hanche, genou, 0.8)], TERRA, 7.5) + rond(pied, 3.4, NUIT);
const membre = (pts: P[]) => trait(pts, PEAU, 4.6);
const tete = ([x, y]: P) => rond([x, y], 8.5, PEAU) + `<path d="M${n(x - 8.8)} ${n(y - 0.5)} a8.8 8.8 0 0 1 17.6 0 q -8.800 -5 -17.6 0 Z" fill="${NUIT}"/>`;
/** Le personnage ; `entre` se dessine derrière le bras avant, `devant` par-dessus tout. */
const corps = (p: Pose, entre = '', devant = '') =>
  membre(p.bras[0]) + jambe(p.jambes[0]) + jambe(p.jambes[1]) + trait([p.cou, p.bassin], OR, 13) + tete(p.tete) + entre + membre(p.bras[1]) + devant;

const souleve = (t: number) => {
  const cycle = t % 2.3;
  const k = passe(cycle, 0.3, 0.95) - passe(cycle, 1.55, 1.95); // 0 : barre au sol, 1 : debout
  const tremble = k > 0.9 ? Math.sin(t * 55) * 0.5 : 0;
  const barre = -13 - 15 * k, y = 13 * k, x = tremble;
  const cote = (s: number): P[] => [[s * 4 + x, -16 - 11 * k], [s * (15 - 6 * k), -12 - 2 * k], [s * 9, -1]];
  const brasDe = (s: number): P[] => [[s * 7 + x, -36 - y], [s * 14 + x, (-36 - y + barre) / 2], [s * 17 + x, barre]];
  const poids = (s: number) => `<rect x="${n(s * 45 - 4)}" y="${n(barre - 13)}" width="8" height="26" rx="2.5" fill="${NUIT}"/><rect x="${n(s * 54 - 3)}" y="${n(barre - 9)}" width="6" height="18" rx="2" fill="${TERRA}"/>`;
  const plie = 3 * passe(cycle, 0.2, 0.4) * (1 - passe(cycle, 1.55, 1.95));
  const effort = k > 0.5 ? `<g stroke="#5FA3B5" stroke-width="2" stroke-linecap="round"><path d="M-15 -70 l-5 -4 M15 -70 l5 -4 M-17 -61 h-6 M17 -61 h6"/></g>` : '';
  const choc = cycle > 1.92 && cycle < 2.15 ? `<g stroke="#A8834F" stroke-width="2" stroke-linecap="round"><path d="M-64 -4 l-6 -4 M-62 -1 h-8 M64 -4 l6 -4 M62 -1 h8"/></g>` : '';
  return corps(
    { tete: [x, -50 - y], cou: [x, -36 - y], bassin: [x, -18 - 11 * k], jambes: [cote(-1), cote(1)], bras: [brasDe(-1), brasDe(1)] }, '',
    `<path d="M-58 ${n(barre + plie)} Q 0 ${n(barre - plie)} 58 ${n(barre + plie)}" fill="none" stroke="#8C7B70" stroke-width="3" stroke-linecap="round"/>${poids(-1)}${poids(1)}${rond([-17 + x, barre], 3.4, PEAU)}${rond([17 + x, barre], 3.4, PEAU)}`,
  ) + effort + choc;
};

const pompes = (t: number) => {
  const k = (1 - Math.cos(t * Math.PI * 2 / 0.95)) / 2; // 0 : bras tendus, 1 : en bas
  const m = (a: P, b: P) => mix(a, b, k);
  const epaule = m([24, -29], [25, -11]), bassin = m([-10, -19], [-10, -9]);
  const jambe1: P[] = [bassin, m([-28, -11], [-28, -7]), [-46, -3]];
  const bras: P[] = [epaule, m([27, -15], [11, -16]), [28, -2]];
  return `<rect x="-58" y="-1" width="104" height="4" rx="2" fill="${TERRA}" opacity=".55"/>` +
    corps({ tete: m([38, -36], [39, -16]), cou: epaule, bassin, jambes: [jambe1, jambe1], bras: [bras.map(([x, y]) => [x + 4, y] as P), bras] });
};

const repas = (t: number) => {
  const cycle = (t % 1.15) / 1.15;
  const k = passe(cycle, 0.1, 0.42) - passe(cycle, 0.62, 0.95); // 0 : dans l'assiette, 1 : à la bouche
  const reste = 1 - borne(t / 4.4) * 0.92;
  const main = mix([10, -38], [-5, -53], k);
  const pleine = cycle < 0.45 && reste > 0.1;
  const fourchette = `<path d="M${n(main[0])} ${n(main[1])} l${n(7 - 13 * k)} ${n(3 - 5 * k)}" stroke="#8C7B70" stroke-width="2.4" stroke-linecap="round"/>` + (pleine ? rond([main[0] + 7 - 13 * k, main[1] + 3 - 5 * k], 2.8, TERRA) : '');
  const vapeur = [0, 1, 2].map((i) => { const v = (t * 0.7 + i / 3) % 1; return `<path d="M${22 + i * 7} ${n(-46 - v * 14)} q 3 -3 0 -6 t 0 -6" fill="none" stroke="#B9A797" stroke-width="1.800" stroke-linecap="round" opacity="${n((1 - v) * reste)}"/>`; }).join('');
  const table = `<rect x="2" y="-30" width="58" height="4.500" rx="2" fill="#7A5A34"/><path d="M32 -26 V0 M22 0 H42" stroke="#7A5A34" stroke-width="4" stroke-linecap="round"/>` +
    `<g transform="translate(29 -33) scale(${n(0.3 + reste * 0.7)} ${reste.toFixed(2)})"><path d="M-13 0 Q -10 -13 0 -13 T 13 0 Z" fill="#FFF" stroke="#D8C7AC"/><circle cx="-4" cy="-6" r="2.200" fill="${TERRA}"/><circle cx="4" cy="-8" r="2.200" fill="${TERRA}"/><circle cx="1" cy="-3" r="2" fill="${VERT}"/></g><path d="M12 -34 H46 Q 42 -30 29 -30 T 12 -34 Z" fill="${OR}"/><rect x="50" y="-42" width="7" height="12" rx="1.500" fill="${TERRA}"/>`;
  const chaise = `<path d="M-36 -46 V0 M-36 -18 H-14 V0" fill="none" stroke="#7A5A34" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mache = cycle > 0.5 ? Math.sin(t * 22) * 0.6 : 0;
  return chaise + corps({ tete: [-19, -59 + mache], cou: [-23, -45], bassin: [-24, -25], jambes: [[[-24, -23], [-5, -23], [-3, -2]], [[-24, -23], [-7, -22], [-8, -2]]], bras: [[[-22, -43], [-8, -34], [6, -32]], [[-22, -43], [-10, -36 + 2 * k], main]] }, table + vapeur, fourchette);
};

const comprime = (t: number) => {
  const prend = passe(t, 0.6, 1.2), lache = passe(t, 1.45, 1.9), boit = passe(t, 1.9, 2.4), pose = passe(t, 3.4, 3.9);
  const eau = boit - pose, bascule = eau * 5;
  const m1 = mix(mix([20, -40], [8, -57], prend), [13, -29], lache);
  const m2 = mix([22, -34], [13, -59], eau);
  const cachet = t < 1.42 ? `<g transform="translate(${n(m1[0] + 3)} ${n(m1[1] - 3)}) rotate(-35)"><rect x="-6.500" y="-3.300" width="13" height="6.600" rx="3.300" fill="#FFF" stroke="${NUIT}" stroke-width=".8"/><path d="M0 -3.300 H-3.200 a3.300 3.300 0 0 0 0 6.600 H0 Z" fill="${TERRA}"/></g>` : '';
  const niveau = 10 * (1 - passe(t, 2.4, 3.4));
  const verre = `<g transform="translate(${n(m2[0])} ${n(m2[1])}) rotate(${n(-62 * eau)})"><rect x="-4" y="${n(3 - niveau)}" width="9" height="${n(niveau)}" fill="#7FC0D1"/><path d="M-5 -10 L-4 4 H5 L6 -10" fill="#FFF" fill-opacity=".35" stroke="#5FA3B5" stroke-width="1.600" stroke-linejoin="round"/></g>`;
  const croix = (x: number, y: number, r: number, o: number) => `<path transform="translate(${n(x)} ${n(y)}) scale(${n(r)})" d="M-2 -6 H2 V-2 H6 V2 H2 V6 H-2 V2 H-6 V-2 H-2 Z" fill="${VERT}" opacity="${o.toFixed(2)}"/>`;
  const gueri = t > 3.5 ? [[-28, 0], [30, 0.25], [-20, 0.5], [22, 0.7]].map(([x, d]) => { const v = borne((t - 3.5 - d) / 1.1); return croix(x, -34 - v * 34, 1, v > 0 ? Math.sin(v * Math.PI) : 0); }).join('') : '';
  return croix(-52, -62, 1.7, 1) + `<path d="M36 0 V-26 H66 V0" fill="#FFF" stroke="${VERT}" stroke-width="2"/><path d="M33 -27 H69" stroke="${VERT}" stroke-width="4" stroke-linecap="round"/>` +
    corps({ tete: [1 - bascule * 0.6, -64], cou: [0, -49], bassin: [0, -28], jambes: [[[-2, -27], [-4, -14], [-6, -1]], [[2, -27], [4, -14], [6, -1]]], bras: [[[2, -47], [14, -40 + 2 * eau], m2], [[-2, -47], [6, -36 - 4 * prend * (1 - lache)], m1]] }, verre, cachet) + gueri;
};

const courses = (t: number) => {
  const pas = t * Math.PI * 2 / 0.8, defile = (t * 34) % 46;
  const jambeA = (ph: number): P[] => { const s = Math.sin(ph), leve = Math.max(0, Math.cos(ph)); return [[-22, -27], [-22 + s * 7 + leve * 4, -15], [-23 + s * 13, -1 - leve * 5]]; };
  const rayon = [-2, -1, 0, 1, 2].map((i) => { const x = i * 46 - defile + 20; return `<rect x="${n(x)}" y="-79" width="9" height="13" rx="1.500" fill="${TERRA}"/><rect x="${n(x + 13)}" y="-75" width="8" height="9" rx="1.500" fill="${VERT}"/><circle cx="${n(x + 31)}" cy="-71" r="5" fill="${OR}"/>`; }).join('');
  const ananas = `<path d="M0 -8 l-5 -8 5 4 0 -8 0 8 5 -4 Z" fill="${VERT}" stroke="${VERT}" stroke-linejoin="round"/><ellipse rx="6" ry="8.500" fill="${OR}"/><path d="M-5 -3 L4 6 M-3 -7 L6 2 M5 -3 L-4 6 M3 -7 L-6 2" stroke="#8A6420" stroke-width=".9"/>`;
  const pain = `<rect x="-3.500" y="-16" width="7" height="28" rx="3.500" fill="#D29A52"/><path d="M-2 -10 l4 3 M-2 -3 l4 3" stroke="#8A5A24" stroke-width="1.200"/>`;
  const bouteille = `<path d="M-4 9 V-4 Q -4 -8 -1.800 -9 V-14 H1.800 V-9 Q 4 -8 4 -4 V9 Z" fill="#5FA3B5"/>`;
  const chute = ([dessin, x, debut, angle]: [string, number, number, number]) => { const k = borne((t - debut) / 0.45); return k > 0 ? `<g transform="translate(${x} ${n(-92 + 61 * k * k)}) rotate(${angle})">${dessin}</g>` : ''; };
  const articles = ([[ananas, 17, 0.7, -8], [pain, 29, 1.7, 14], [bouteille, 39, 2.7, 4]] as [string, number, number, number][]).map(chute).join('');
  const roue = (x: number) => `${rond([x, -4], 4, NUIT)}<path d="M${x} -4 l${n(Math.cos(t * 9) * 3)} ${n(Math.sin(t * 9) * 3)}" stroke="${CREME}" stroke-width="1.400"/>`;
  const chariot = `<path d="M2 -40 L8 -36 L14 -15 H42 L48 -33 H9" fill="none" stroke="#6B5E57" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 -27 H46 M20 -33 L22 -15 M30 -33 V-15 M39 -33 L36 -15 M14 -15 L17 -8 H42" fill="none" stroke="#6B5E57" stroke-width="1.500"/>${roue(18)}${roue(40)}`;
  const saut = Math.abs(Math.sin(pas)) * 1.5;
  return `<path d="M-90 -65 H90" stroke="#C9B08A" stroke-width="3"/>${rayon}${articles}` +
    corps({ tete: [-16, -63 - saut], cou: [-18, -49 - saut], bassin: [-22, -28], jambes: [jambeA(pas + Math.PI), jambeA(pas)], bras: [[[-17, -46], [-8, -37], [4, -40]], [[-18, -46 - saut], [-10, -35], [3, -39]]] }, chariot);
};

/** Ayi : pas de personnage, juste l'annonce. Les deux lignes viennent de la carte (français ou anglais). */
const annonce = ([ligne1, ligne2]: string[]) => () =>
  `<g text-anchor="middle" fill="${NUIT}"><text y="-64" font-family="Playfair Display, serif" font-weight="700" font-size="25">Ayi</text><path d="M-14 -53 H14" stroke="${OR}" stroke-width="1.600" stroke-linecap="round"/><text y="-32" font-family="Inter, sans-serif" font-size="15.500">${ligne1}</text><text y="-12" font-family="Inter, sans-serif" font-weight="700" font-size="16.500" fill="${TERRA}">${ligne2}</text></g>`;

/** Durée de chaque scène, et l'instant montré quand les animations sont réduites. */
const SCENES = { souleve: [souleve, 4.6, 1.2], pompes: [pompes, 4.75, 0], repas: [repas, 5, 0.6], comprime: [comprime, 5.3, 1.1], courses: [courses, 5, 3.6] } as const;
type Scene = keyof typeof SCENES;

/** Où s'ouvre la bulle, et ce qu'on y voit (plusieurs scènes : une différente à chaque clic). */
const LIEUX: Record<string, { x: number; y: number; dessous?: boolean; scenes: Scene[] }> = {
  sport: { x: 100, y: 186, scenes: ['souleve', 'pompes'] },
  pharmacie: { x: 230, y: 86, dessous: true, scenes: ['comprime'] },
  commerce1: { x: 100, y: 100, dessous: true, scenes: ['courses'] },
  commerce2: { x: 119, y: 257, scenes: ['courses'] },
  resto: { x: 108, y: 290, scenes: ['repas'] },
  ayi: { x: 230, y: 60, dessous: true, scenes: [] },
};

const L = 164, H = 114; // taille de la bulle
const clics: Record<string, number> = {};

/** Joue la scène d'un lieu dans `calque`. Renvoie de quoi l'arrêter ; `fin` est appelé une seule fois, dans tous les cas. */
export function jouerScene(calque: SVGGElement, lieu: string, largeur: number, fixe: boolean, fin: () => void, lignes?: string[]): () => void {
  const { x, y, dessous = false, scenes } = LIEUX[lieu];
  clics[lieu] = (clics[lieu] ?? -1) + 1;
  const [dessin, duree, arret] = lignes ? [annonce(lignes), 5, 0] as const : SCENES[scenes[clics[lieu] % scenes.length]];
  const taille = largeur < 420 ? 1.35 : 1.12; // plus grand sur téléphone, pour bien voir le geste
  const marge = (L / 2) * taille + 6;
  const cx = (Math.min(600 - marge, Math.max(marge, x)) - x) / taille; // la bulle reste dans la carte, sa pointe sur le lieu
  const haut = dessous ? 10 : -10 - H, sol = haut + H - 14, pointe = dessous ? 10.8 : -10.8;
  const id = `bulle-${lieu}`;
  let raf = 0, fini = false;
  const image = (t: number, ouverture: number) => {
    calque.setAttribute('transform', `translate(${x} ${y + (dessous ? 9 : -7)}) scale(${(taille * ouverture).toFixed(3)})`);
    calque.innerHTML = `<defs><clipPath id="${id}"><rect x="${n(cx - L / 2)}" y="${haut}" width="${L}" height="${H}" rx="12"/></clipPath></defs>
      <rect x="${n(cx - L / 2)}" y="${haut + 3}" width="${L}" height="${H}" rx="12" fill="#000" opacity=".28"/>
      <rect x="${n(cx - L / 2)}" y="${haut}" width="${L}" height="${H}" rx="12" fill="${CREME}" stroke="${OR}" stroke-width="1.6"/>
      <path d="M-8 ${pointe} L0 0 L8 ${pointe}" fill="${CREME}" stroke="${OR}" stroke-width="1.6" stroke-linejoin="round"/>
      <g clip-path="url(#${id})"><g transform="translate(${n(cx)} ${sol})">${lignes ? '' : '<rect x="-90" y="0" width="180" height="20" fill="#E3D3B6"/>'}${dessin(t)}</g></g>`;
  };
  const arreter = () => {
    if (fini) return;
    fini = true;
    cancelAnimationFrame(raf);
    clearTimeout(minuteur);
    calque.innerHTML = '';
    fin();
  };
  const minuteur = fixe ? window.setTimeout(arreter, 4000) : 0;
  if (fixe) { image(arret, 1); return arreter; }
  const debut = performance.now();
  const boucle = (maintenant: number) => {
    const t = Math.max(0, (maintenant - debut) / 1000);
    if (t >= duree + 0.2) { arreter(); return; }
    const a = borne(t / 0.28) - 1;
    const ouverture = t < 0.28 ? 1 + 2.7 * a * a * a + 1.7 * a * a : 1 - passe(t, duree, duree + 0.2);
    image(t, Math.max(0.001, ouverture));
    raf = requestAnimationFrame(boucle);
  };
  raf = requestAnimationFrame(boucle);
  return arreter;
}
