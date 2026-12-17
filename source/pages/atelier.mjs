/* L'atelier : la salle en plein cadre, l'histoire de la tannerie, la galerie, venir (trajets dessinés). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'atelier-galerie-1280.webp' };

/* Carte schématique : positions approchées, en coordonnées du dessin (Barjols au centre). */
const VILLES = [
  { cle: 'aix', x: 150, y: 214, tx: 150, ty: 196, ancre: 'middle' },
  { cle: 'marseille', x: 118, y: 338, tx: 118, ty: 366, ancre: 'middle' },
  { cle: 'hyeres', x: 430, y: 420, tx: 430, ty: 448, ancre: 'middle' },
  { cle: 'nice', x: 760, y: 150, tx: 760, ty: 132, ancre: 'middle' },
];
const BARJOLS = { x: 400, y: 222 };

export default (c) => html`
<section class="at-tete" id="debut">
  ${c.media({ nom: 'atelier-galerie', alt: c.s('atelier.alt'), priorite: true, classe: 'at-tete-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="at-tete-texte">
    <div class="conteneur">
      <p class="at-surtitre">${c.t('atelier.surtitre')}</p>
      <h1 data-anime="gsap" class="at-titre"><span class="at-ligne">${c.t('atelier.titre1')}</span> <span class="at-ligne at-ligne--italique">${c.t('atelier.titre2')}</span></h1>
      <p class="at-tete-actions"><a class="bouton" href="#venir" data-action-principale>${c.t('atelier.action')}</a><span class="at-info" data-info-cle>${c.t('atelier.info')}</span></p>
    </div>
  </div>
</section>

<section class="at-histoire conteneur" id="histoire">
  <div class="at-histoire-texte">
    <h2 data-anime="lignes">${c.t('atelier.histoireTitre')}</h2>
    <p data-anime>${c.t('atelier.histoireTexte')}</p>
    <dl class="at-reperes" data-anime="cascade">
      <div><dt>1985</dt><dd>${c.t('atelier.r1')}</dd></div>
      <div><dt>300 m²</dt><dd>${c.t('atelier.r2')}</dd></div>
      <div><dt>2</dt><dd>${c.t('atelier.r3')}</dd></div>
    </dl>
  </div>
  <div class="at-histoire-photo">
    ${c.media({ nom: 'tanneries', alt: c.s('atelier.altTanneries'), classe: 'at-tanneries', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    <p class="at-legende">${c.t('atelier.legendeTanneries')}</p>
  </div>
</section>

<section class="at-galerie fond-mur" id="galerie">
  <div class="conteneur at-galerie-grille">
    <div class="at-galerie-texte">
      <h2 data-anime="lignes">${c.t('atelier.galerieTitre')}</h2>
      <p data-anime>${c.t('atelier.galerieTexte')}</p>
      <ul class="at-techniques" data-anime="cascade">
        ${['t1', 't2', 't3', 't4', 't5'].map((k) => html`<li>${c.t(`atelier.${k}`)}</li>`)}
      </ul>
      <p class="at-source">${c.t('atelier.source')}</p>
    </div>
    ${c.media({ nom: 'atelier-salle', alt: c.s('atelier.altSalle'), classe: 'at-photo at-photo--1', sizes: '(max-width: 760px) 100vw, 35vw', attrs: 'data-fx="parallaxe"' })}
    ${c.media({ nom: 'atelier-verriere', alt: c.s('atelier.altVerriere'), classe: 'at-photo at-photo--2', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
  </div>
  <p class="conteneur at-video"><a href="https://www.instagram.com/p/DAv-hmgxcHW/" target="_blank" rel="noopener">${c.t('atelier.video')}</a></p>
</section>

<section class="at-venir conteneur" id="venir">
  <div class="at-venir-texte">
    <h2 data-anime="lignes">${c.t('atelier.venirTitre')}</h2>
    <p class="at-adresse">${c.site.contact.adresse}</p>
    <dl class="at-pratique" data-anime="cascade">
      <div><dt>${c.t('atelier.p1t')}</dt><dd>${c.t('atelier.p1')}</dd></div>
      <div><dt>${c.t('atelier.p2t')}</dt><dd>${c.t('atelier.p2')}</dd></div>
      <div><dt>${c.t('atelier.p3t')}</dt><dd>${c.t('atelier.p3')}</dd></div>
    </dl>
    <p class="at-venir-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('atelier.ecrire') })}</p>
    <p class="at-source">${c.t('atelier.sourceOt')}</p>
  </div>
  <figure class="at-carte" data-visuel>
    <svg viewBox="0 0 860 480" role="img" aria-labelledby="at-carte-titre" data-fx="trace" data-effet="trajets">
      <title id="at-carte-titre">${c.t('atelier.carteTitre')}</title>
      ${VILLES.map((v) => html`<path class="at-trajet" d="M${BARJOLS.x} ${BARJOLS.y} Q ${(BARJOLS.x + v.x) / 2} ${Math.min(BARJOLS.y, v.y) - 40} ${v.x} ${v.y}" data-fx-trait/>`)}
      ${VILLES.map((v) => html`<circle class="at-ville" cx="${v.x}" cy="${v.y}" r="7"/><text class="at-ville-nom" x="${v.tx}" y="${v.ty}" text-anchor="${v.ancre}">${c.s(`atelier.v-${v.cle}`)}</text>`)}
      <circle class="at-barjols-halo" cx="${BARJOLS.x}" cy="${BARJOLS.y}" r="22"/>
      <circle class="at-barjols" cx="${BARJOLS.x}" cy="${BARJOLS.y}" r="10"/>
      <text class="at-ville-nom at-ville-nom--barjols" x="${BARJOLS.x + 22}" y="${BARJOLS.y - 22}">Barjols</text>
    </svg>
    <ul class="at-durees">
      ${VILLES.map((v) => html`<li><strong>${c.t(`atelier.d-${v.cle}`)}</strong> ${c.t(`atelier.v-${v.cle}`)}</li>`)}
    </ul>
  </figure>
</section>
`;
