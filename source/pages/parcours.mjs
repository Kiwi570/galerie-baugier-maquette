/* Parcours : portrait et naissance à Barjols, frise qui se trace, textes critiques, expositions. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'parcours', fichier: 'parcours', imagePartage: 'baugier-a-sa-table-960.webp' };

const FRISE = ['1946', '1965', '1967', '1968', '1971', '1972', '1980', '1985', '1990', '2003', '2024'];
const VIGNETTES = { 1980: 'd1980-97', 1990: 'n390', 2003: 'n585', 2024: 'n1388' };

export default (c) => {
  const expo = c.donnees.expositions;
  return html`
<section class="pa-tete" id="debut">
  ${c.media({ nom: 'baugier-a-sa-table', alt: c.s('accueil.atelier.altPortrait'), priorite: true, classe: 'pa-portrait', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="pa-tete-texte">
    <p class="pa-surtitre">${c.t('parcours.surtitre')}</p>
    <h1 data-anime="gsap" class="pa-titre"><span class="pa-ligne">${c.t('parcours.titre1')}</span> <span class="pa-ligne pa-ligne--italique">${c.t('parcours.titre2')}</span></h1>
    <p class="masque-ecran-bas">${c.t('parcours.texte')}</p>
    <p class="pa-tete-actions"><a class="bouton" href="#expositions" data-action-principale>${c.t('parcours.action')}</a><span class="pa-info" data-info-cle>${c.t('parcours.info')}</span></p>
  </div>
</section>

<section class="pa-frise conteneur" id="frise">
  <h2 data-anime="lignes">${c.t('parcours.friseTitre')}</h2>
  <div class="frise">
    <span class="frise-trait" data-effet="frise" aria-hidden="true"></span>
    <ol class="frise-liste">
      ${FRISE.map((a) => { const id = VIGNETTES[a], o = id && c.donnees.oeuvres.find((x) => x.id === id); return html`<li class="frise-etape${o ? ' frise-etape--image' : ''}"><span class="frise-date">${a}</span><p>${c.t(`parcours.f${a}`)}</p>${o ? c.media({ nom: `oeuvres/${o.id}`, alt: o.alt, classe: 'frise-vignette', sizes: '120px', attrs: 'data-anime="rideau"' }) : ''}</li>`; })}
    </ol>
  </div>
</section>

<section class="pa-critiques fond-mur" id="critiques">
  <div class="conteneur pa-critiques-grille">
    <h2 data-anime="lignes">${c.t('parcours.critiquesTitre')}</h2>
    <div class="pa-texte-critique">
      <p data-anime>${c.t('parcours.k1')}</p>
      <p data-anime>${c.t('parcours.k2')}</p>
      <p data-anime>${c.t('parcours.k3')}</p>
      <p class="pa-signature">${c.t('parcours.kSource')}</p>
    </div>
    <blockquote class="pa-vautrin">
      <p class="pa-vautrin-phrase" data-anime="mots">${c.t('parcours.v1')}</p>
      <p data-anime>${c.t('parcours.v2')}</p>
      <p data-anime>${c.t('parcours.v3')}</p>
      <footer><cite>Jean Vautrin</cite>, ${c.t('parcours.vRole')}</footer>
    </blockquote>
  </div>
</section>

<section class="pa-expos conteneur" id="expositions">
  <h2 data-anime="lignes">${c.t('parcours.exposTitre')}</h2>
  <ul class="pa-dates" data-anime="cascade">
    ${expo.dates.map((d) => html`<li><span class="pa-annee">${d.annee}</span><span>${d.lieu}</span></li>`)}
  </ul>
  <div class="pa-regions" data-anime="cascade">
    ${expo.regions.map((r) => html`<div class="pa-region"><h3>${r.nom}</h3><ul>${r.lieux.map((l) => html`<li>${l}</li>`)}</ul></div>`)}
  </div>
  <p class="pa-note">${c.t('parcours.exposNote')}</p>
</section>

<section class="pa-suite fond-beton" id="suite">
  <div class="conteneur pa-suite-grille">
    <p class="pa-suite-phrase" data-anime="lignes">${c.t('parcours.suite')}</p>
    <p class="pa-suite-actions">${c.lien('oeuvres', { classe: 'bouton', texte: c.t('parcours.suiteOeuvres') })}${c.lien('atelier', { classe: 'bouton bouton--contour', texte: c.t('parcours.suiteAtelier') })}</p>
  </div>
</section>
`;
};
