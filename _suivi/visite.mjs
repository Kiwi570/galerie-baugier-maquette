// Visite d'une page : captures écran par écran (défilement réel, animations jouées), pour juger l'expérience.
// node _suivi/visite.mjs <chemin> <largeur>x<hauteur> <prefixe> [pas en fraction d'écran]
import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [chemin, taille, prefixe, pasF = '0.85'] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 761, isMobile: w < 761 });
const err = []; p.on('pageerror', (e) => err.push(e.message));
await p.goto(srv.adresse + chemin, { waitUntil: 'networkidle' });
await p.waitForTimeout(3300);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
const pas = Math.round(h * +pasF);
let k = 0;
for (let y = 0; y < H - h + pas; y += pas) {
  const cible = Math.min(y, H - h);
  await p.mouse.wheel(0, 0);
  await p.evaluate((y) => window.scrollTo(0, y), cible);
  await p.waitForTimeout(1100);
  await p.screenshot({ path: `/home/claude/travail/visite/${prefixe}-${String(k++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 62 });
  if (cible >= H - h) break;
}
console.log(prefixe, 'écrans', k, 'hauteur', H, 'erreurs', err);
await b.close(); process.exit(0);
