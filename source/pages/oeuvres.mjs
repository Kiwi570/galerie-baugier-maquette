/* Œuvres : les quatre périodes en ouverture (elles filtrent), la grille des 113 œuvres, la visionneuse avec « Voir au mur ». */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'oeuvres', fichier: 'oeuvres', imagePartage: 'oeuvres/n1368-960.webp' };

const PERIODES = [1980, 1990, 2000, 2010];

export function cartelTexte(c, o) {
  const m = [o.num ? `N°${o.num}` : c.s(`cartel.periode${o.periode}`)];
  if (o.support) m.push(o.support.toLowerCase());
  m.push(o.format ? `${o.format[0]} × ${o.format[1]} cm` : c.s('cartel.formatInconnu'));
  if (o.annee) m.push(String(o.annee));
  return m.join(' · ');
}

/* Cartel court de la grille : la période est déjà dans le titre du groupe. */
function cartelCourt(c, o) {
  if (!o.num && !o.format) return c.s('oeuvres.sansCartel');
  const m = [o.num ? `N°${o.num}` : c.s('cartel.sansNumero')];
  if (o.support) m.push(o.support.toLowerCase());
  if (o.format) m.push(`${o.format[0]} × ${o.format[1]} cm`);
  if (o.annee) m.push(String(o.annee));
  return m.join(' · ');
}

const familleSupport = (s) => (!s ? 'autre' : s === 'Toile' ? 'toile' : s === 'Papier' ? 'papier' : s === 'Papier sur toile' ? 'papier-toile' : 'bois');

export default (c) => {
  const oeuvres = c.donnees.oeuvres;
  const parPeriode = Object.fromEntries(PERIODES.map((p) => [p, oeuvres.filter((o) => o.periode === p)]));
  const vignettes = { 1980: ['d1980-97', 'd1980-103', 'd1980-95'], 1990: ['n390', 'n414', 'n424'], 2000: ['n667', 'n689', 'n754'], 2010: ['n1368', 'n1128', 'n1206'] };
  const donneesJs = oeuvres.map((o) => ({ id: o.id, p: o.periode, s: familleSupport(o.support), l: o.format ? (o.w >= o.h ? Math.max(...o.format) : Math.min(...o.format)) : 0, h: o.format ? (o.w >= o.h ? Math.min(...o.format) : Math.max(...o.format)) : 0 }));
  return html`
<section class="oe-tete" id="debut">
  <div class="conteneur oe-tete-haut">
    <h1 class="oe-titre" data-anime="lignes">${c.t('oeuvres.titre')}</h1>
    <div class="oe-tete-texte">
      <p>${c.t('oeuvres.texte')}</p>
      <p class="oe-tete-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('oeuvres.demander'), params: 'sujet=oeuvre', attrs: 'data-action-principale' })}<span class="oe-info" data-info-cle>${c.t('oeuvres.info')}</span></p>
    </div>
  </div>
  <ul class="conteneur oe-periodes">
    ${PERIODES.map((p, k) => html`<li>
      <a class="oe-periode" href="${c.url('oeuvres', 'grille', `periode=${p}`)}" data-periode-lien="${p}" data-sans-transition${k === 0 ? html` data-iris-centre` : ''}>
        <span class="oe-periode-pile" data-effet="periodes">${vignettes[p].map((id, i) => html`<img src="/assets/images/oeuvres/${id}-480.webp" alt="" width="480" height="480" loading="${k < 2 ? 'eager' : 'lazy'}" style="--j:${i}">`)}</span>
        <span class="oe-periode-nom">${c.t(`cartel.periode${p}`)}</span>
        <span class="oe-periode-nombre">${c.t('oeuvres.nombre', { n: parPeriode[p].length })}</span>
      </a>
    </li>`)}
  </ul>
</section>

<section class="oe-catalogue" id="grille" data-catalogue>
  <div class="oe-filtres" role="group" aria-label="${c.s('oeuvres.filtres')}">
    <div class="conteneur oe-filtres-rangee">
      <div class="oe-filtre-groupe">
        <span class="oe-filtre-nom">${c.t('oeuvres.periode')}</span>
        <button type="button" data-filtre="periode" data-valeur="" aria-pressed="true">${c.t('oeuvres.toutes')}</button>
        ${PERIODES.map((p) => html`<button type="button" data-filtre="periode" data-valeur="${p}" aria-pressed="false">${c.t(`oeuvres.court${p}`)}</button>`)}
      </div>
      <div class="oe-filtre-groupe">
        <span class="oe-filtre-nom">${c.t('oeuvres.support')}</span>
        <button type="button" data-filtre="support" data-valeur="" aria-pressed="true">${c.t('oeuvres.tous')}</button>
        ${['toile', 'papier', 'papier-toile', 'bois'].map((s) => html`<button type="button" data-filtre="support" data-valeur="${s}" aria-pressed="false">${c.t(`oeuvres.s-${s}`)}</button>`)}
      </div>
      <p class="oe-compte" role="status" aria-live="polite"><span data-compte>${oeuvres.length}</span> ${c.t('oeuvres.oeuvres')}</p>
    </div>
  </div>
  <div class="conteneur oe-groupes">
    ${[2010, 2000, 1990, 1980].map((p) => { const liste = oeuvres.filter((o) => o.periode === p); return html`<div class="oe-groupe" data-groupe="${p}" role="group" aria-labelledby="g-${p}">
      <header class="oe-groupe-tete">
        <h2 id="g-${p}" data-anime="lignes">${c.t(`cartel.periode${p}`)}</h2>
        <p class="oe-groupe-phrase">${c.t(`oeuvres.phrase${p}`)}</p>
        <p class="oe-groupe-nombre"><span data-groupe-compte>${liste.length}</span> ${c.t('oeuvres.oeuvres')}</p>
      </header>
      <ul class="oe-rangees">
        ${liste.map((o) => html`<li class="oe-carte" id="${o.id}" data-p="${o.periode}" data-s="${familleSupport(o.support)}" style="--r:${(o.w / o.h).toFixed(3)}">
          <button type="button" class="oe-ouvrir" data-ouvrir="${o.id}" aria-label="${c.s('oeuvres.agrandir')} : ${cartelTexte(c, o)}">
            ${c.media({ nom: `oeuvres/${o.id}`, alt: o.alt, classe: 'oe-media', sizes: '(max-width: 760px) 50vw, 25vw', ratio: `${o.w} / ${o.h}` })}
          </button>
          <p class="oe-cartel">${cartelCourt(c, o)}${o.collection ? html`<br><span class="oe-collection">${o.collection}</span>` : ''}</p>
        </li>`)}
      </ul>
    </div>`; })}
  </div>
  <p class="conteneur oe-vide" data-vide hidden>${c.t('oeuvres.vide')}</p>
</section>

<section class="oe-acheter fond-beton" id="acheter">
  <div class="conteneur oe-acheter-grille">
    <h2 data-anime="lignes">${c.t('oeuvres.acheterTitre')}</h2>
    <ul class="oe-acheter-liste" data-anime="cascade">
      <li><strong>${c.t('oeuvres.a1titre')}</strong><span>${c.t('oeuvres.a1texte')}</span></li>
      <li><strong>${c.t('oeuvres.a2titre')}</strong><span>${c.t('oeuvres.a2texte')} <a href="https://www.riseart.com/artist/130756/marcel-baugier" target="_blank" rel="noopener">Rise Art</a> · <a href="https://www.singulart.com/fr/search?q=baugier" target="_blank" rel="noopener">Singulart</a></span></li>
      <li><strong>${c.t('oeuvres.a3titre')}</strong><span>${c.t('oeuvres.a3texte')}</span></li>
    </ul>
  </div>
</section>

<div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('oeuvres.visionneuse')}" hidden>
  <div class="vis-scene">
    <div class="vis-mur" data-vis-mur><span class="vis-sol" aria-hidden="true"></span>${c.media({ nom: 'grok/salon-mur', alt: c.s('oeuvres.altSalon'), classe: 'vis-salon', sizes: '100vw' })}<span class="vis-echelle">${c.t('oeuvres.canape')}</span></div>
    <figure class="vis-figure"></figure>
  </div>
  <div class="vis-barre">
    <p class="vis-cartel" data-vis-cartel></p>
    <div class="vis-actions">
      <button type="button" class="bouton bouton--contour" data-vis-mur-bouton aria-pressed="false">${c.t('oeuvres.voirMur')}</button>
      <a class="bouton" data-vis-demande href="${c.url('contact', '', 'sujet=oeuvre')}" data-libelle="${c.libelle('contact')}">${c.t('oeuvres.demanderCelle')}</a>
    </div>
    <p class="vis-mur-note" data-vis-note hidden>${c.t('oeuvres.murInconnu')}</p>
  </div>
  <button type="button" class="vis-nav vis-prec" data-vis-prec aria-label="${c.s('oeuvres.precedente')}">‹</button>
  <button type="button" class="vis-nav vis-suiv" data-vis-suiv aria-label="${c.s('oeuvres.suivante')}">›</button>
  <button type="button" class="vis-fermer" data-vis-fermer>${c.t('commun.fermer')}</button>
</div>
<script type="application/json" data-oeuvres>${brut(JSON.stringify(donneesJs))}</script>
`;
};
