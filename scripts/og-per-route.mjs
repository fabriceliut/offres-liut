/**
 * Post-build: creates per-route index.html copies with correct OG meta tags.
 * Cloudflare serves dist/entrepreneurs/index.html directly for /entrepreneurs/,
 * so social crawlers get the right og:image / og:title without JS execution.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const base = readFileSync(join(DIST, 'index.html'), 'utf-8');

const routes = [
  {
    dir: 'entrepreneurs',
    title: 'Pilotage Dirigeant — Fabrice Liut | Pilotez votre PME depuis la hauteur',
    description: 'Le système de pilotage des dirigeants qui veulent voir clair, décider vite et déléguer sereinement. Sur Notion. 6–8h récupérées/semaine.',
    url: 'https://offres.liut.me/entrepreneurs',
    image: 'https://offres.liut.me/og-entrepreneurs.png',
    twitterTitle: 'Pilotage Dirigeant — Pilotez depuis la hauteur',
    twitterDesc: 'Voir clair, décider vite, déléguer sereinement. 6–8h récupérées/semaine.',
  },
  {
    dir: 'entreprises',
    title: 'Entreprises — Fabrice Liut | 10 jours terrain, résultats mesurés',
    description: '10 jours de travail effectif, 6 mois d\'accompagnement terrain. Design organisationnel pour les entreprises de 5 à 100 personnes. Retour x4,5 observé.',
    url: 'https://offres.liut.me/entreprises',
    image: 'https://offres.liut.me/og-entreprises.png',
    twitterTitle: 'Entreprises — 10 jours terrain, résultats mesurés',
    twitterDesc: '10 jours de travail effectif, 6 mois d\'accompagnement. Retour x4,5.',
  },
  {
    dir: 'ia',
    title: "IA — Fabrice Liut | L'IA aux bons moments, aux bons endroits",
    description: "Intégrez l'intelligence artificielle là où elle crée de la valeur, et nulle part ailleurs. Audit IA, déploiement terrain, formation équipes.",
    url: 'https://offres.liut.me/ia',
    image: 'https://offres.liut.me/og-ia.png',
    twitterTitle: "IA — L'IA aux bons endroits. Pas plus.",
    twitterDesc: "Intégrez l'IA là où elle crée de la valeur. Audit, déploiement, formation.",
  },
  {
    dir: 'diagnostic',
    title: 'Diagnostic Flux & Leviers — Fabrice Liut | Sortez du chemin critique',
    description: "Un diagnostic organisationnel chiffré pour rendre à votre PME l'équivalent d'un à deux temps pleins sans recruter.",
    url: 'https://offres.liut.me/diagnostic',
    image: 'https://offres.liut.me/og-image.png',
    twitterTitle: 'Diagnostic Flux & Leviers — Sortez du chemin critique',
    twitterDesc: "Cartographiez vos flux et identifiez les leviers qui rendent le plus de temps à votre entreprise.",
  },
  {
    dir: 'place-nette',
    title: 'Faire place nette — Fabrice Liut | Offre d’entrée pour PME',
    description: 'Trois semaines pour identifier ce qui freine le travail, mettre un premier changement en pratique avec vos équipes et vérifier qu’il tient. Forfait fixe de 3 400 € HT.',
    url: 'https://offres.liut.me/place-nette',
    image: 'https://offres.liut.me/og-image.png',
    twitterTitle: 'Faire place nette — Un premier changement qui tient',
    twitterDesc: 'Trois semaines, deux journées sur place, un premier changement mis en pratique. Forfait fixe de 3 400 € HT.',
  },
];

function replaceMeta(html, route) {
  return html
    // title tag
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${esc(route.title)}</title>`
    )
    // meta description
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${esc(route.description)}"`
    )
    // canonical
    .replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${route.url}"`
    )
    // og:title
    .replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${esc(route.title)}"`
    )
    // og:description
    .replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${esc(route.description)}"`
    )
    // og:url
    .replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${route.url}"`
    )
    // og:image (first occurrence only)
    .replace(
      /<meta property="og:image" content="[^"]*"/,
      `<meta property="og:image" content="${route.image}"`
    )
    // twitter:title
    .replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${esc(route.twitterTitle)}"`
    )
    // twitter:description
    .replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${esc(route.twitterDesc)}"`
    )
    // twitter:image
    .replace(
      /<meta name="twitter:image" content="[^"]*"/,
      `<meta name="twitter:image" content="${route.image}"`
    );
}

function esc(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

for (const route of routes) {
  const dir = join(DIST, route.dir);
  mkdirSync(dir, { recursive: true });
  const html = replaceMeta(base, route);
  writeFileSync(join(dir, 'index.html'), html, 'utf-8');
  console.log(`✓ dist/${route.dir}/index.html`);
}

console.log('Per-route OG HTML done.');
