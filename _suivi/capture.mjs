// Captures de travail : node _suivi/capture.mjs <chemin> <largeur>x<hauteur> <defilements en px séparés par des virgules> [prefixe]
import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [chemin = '/', taille = '1440x900', defs = '0', prefixe = 'cap'] = process.argv.slice(2);
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());
const base = srv.adresse;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 761, isMobile: w < 761 });
const erreurs = []; p.on('pageerror', (e) => erreurs.push(e.message)); p.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()));
await p.goto(base + chemin, { waitUntil: 'networkidle' });
await p.waitForTimeout(3200);
let k = 0;
for (const y of defs.split(',').map(Number)) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(900);
  await p.screenshot({ path: `/home/claude/travail/cap/${prefixe}-${w}-${k++}.jpg`, type: 'jpeg', quality: 70 });
}
console.log('hauteur', await p.evaluate(() => document.documentElement.scrollHeight), 'erreurs', erreurs.slice(0, 5));
await b.close(); process.exit(0);
