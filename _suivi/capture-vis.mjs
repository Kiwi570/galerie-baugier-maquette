import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 761, isMobile: w < 761 });
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto(srv.adresse + '/oeuvres#n667', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `/home/claude/travail/cap/vis-${w}-0.jpg`, type: 'jpeg', quality: 70 });
  await p.click('[data-vis-mur-bouton]'); await p.waitForTimeout(800);
  await p.screenshot({ path: `/home/claude/travail/cap/vis-${w}-1.jpg`, type: 'jpeg', quality: 70 });
  await p.click('[data-vis-suiv]'); await p.waitForTimeout(800);
  await p.screenshot({ path: `/home/claude/travail/cap/vis-${w}-2.jpg`, type: 'jpeg', quality: 70 });
  console.log(w, err);
}
await b.close(); process.exit(0);
