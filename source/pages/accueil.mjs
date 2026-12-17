/* Accueil de la Galerie Baugier : la dernière toile au mur, puis le moment « Les toiles contre le mur ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'oeuvres/n1388-960.webp' };

/* Les cinq toiles du moment : une par période. Format réel en cm (largeur × hauteur d'après l'orientation de la photo). */
const TOILES = [
  { id: 'd1980-97', e: 1 },
  { id: 'n390', e: 2 },
  { id: 'n667', e: 3 },
  { id: 'n1128', e: 4 },
  { id: 'n1388', e: 5 },
];

function cartel(c, o) {
  const morceaux = [o.num ? `N°${o.num}` : c.s('cartel.sansNumero')];
  if (o.support) morceaux.push(o.support.toLowerCase());
  morceaux.push(o.format ? `${o.format[0]} × ${o.format[1]} cm` : c.s('cartel.formatInconnu'));
  if (o.annee) morceaux.push(String(o.annee));
  return morceaux.join(' · ');
}

function dimensionsCm(o) {
  if (!o.format) return { l: 80, h: 80, connu: false };
  const [a, b] = o.format, grand = Math.max(a, b), petit = Math.min(a, b);
  return o.w >= o.h ? { l: grand, h: petit, connu: true } : { l: petit, h: grand, connu: true };
}

export default (c) => {
  const oeuvres = c.donnees.oeuvres;
  const parId = Object.fromEntries(oeuvres.map((o) => [o.id, o]));
  const toiles = TOILES.map((t) => ({ ...t, o: parId[t.id] }));
  const recentes = oeuvres.filter((o) => o.annee >= 2023).slice(0, 8);
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-mur" aria-hidden="true"><span class="hero-lumiere" data-effet="lumiere-verriere"></span></div>
  <div class="hero-texte">
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne hero-ligne--italique">${c.t('accueil.hero.titre2')}</span><span class="hero-sous">${c.t('accueil.hero.sous')}</span></h1>
    <p class="hero-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions">
      ${c.lien('oeuvres', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</span>
    </p>
  </div>
  <div class="hero-toile">
    <div class="hero-accroche">
      <svg class="hero-fils" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 L4 100 M50 0 L96 100" vector-effect="non-scaling-stroke"/></svg>
      ${c.media({ nom: 'oeuvres/n1388', alt: c.s('accueil.hero.alt'), priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 60vw, 34vw', attrs: 'data-iris-centre' })}
    </div>
    <p class="hero-cartel"><span>${c.t('accueil.hero.cartel')}</span><span class="hero-cartel-sous">${c.t('accueil.hero.cartelSous')}</span></p>
  </div>
</section>

<section class="toiles" id="toiles" data-moment data-scene data-entete-cache aria-labelledby="toiles-titre">
  <div class="toiles-cadre" data-collant>
    <div class="toiles-rail" aria-hidden="true">
      <span class="toiles-tringle"></span>
      <span class="toiles-regle"><span class="toiles-regle-trait"></span><span>${c.t('accueil.toiles.regle')}</span></span>
      ${toiles.map((t) => { const d = dimensionsCm(t.o); return html`<span class="toiles-place" style="--l:${d.l};--h:${d.h}"></span>`; })}
    </div>
    <div class="toiles-texte">
      <div class="toiles-etape toiles-etape--intro" data-etape="0">
        <p class="toiles-surtitre">${c.t('accueil.toiles.surtitre')}</p>
        <h2 id="toiles-titre">${c.t('accueil.toiles.titre')}</h2>
        <p class="toiles-intro">${c.t('accueil.toiles.intro')}</p>
      </div>
      ${toiles.map((t) => html`<div class="toiles-etape" data-etape="${t.e}">
        <p class="toiles-periode">${c.t(`accueil.toiles.e${t.e}titre`)}</p>
        <p class="toiles-phrase">${c.t(`accueil.toiles.e${t.e}texte`)}</p>
        <p class="toiles-cartel">${cartel(c, t.o)}</p>
      </div>`)}
      <div class="toiles-etape toiles-etape--fin" data-etape="6">
        <p class="toiles-phrase">${c.t('accueil.toiles.fin')}</p>
        <p class="toiles-source">${c.t('accueil.toiles.source')}</p>
        <p>${c.lien('oeuvres', { classe: 'bouton', texte: c.t('accueil.toiles.finAction') })}</p>
      </div>
    </div>
    <div class="toiles-scene" aria-hidden="true"></div>
    <div class="toiles-sol" aria-hidden="true"><span class="toiles-pile"></span></div>
    <ul class="toiles-liste" data-effet="toiles-retournees">
      ${toiles.map((t, i) => { const d = dimensionsCm(t.o); return html`<li class="toile" style="--l:${d.l};--h:${d.h};--i:${i}" data-toile="${i}">
        <div class="toile-pivot">
          ${c.media({ nom: `oeuvres/${t.o.id}`, alt: t.o.alt, classe: 'toile-face', sizes: '(max-width: 760px) 80vw, 40vw' })}
          <div class="toile-dos" data-face="dos" aria-hidden="true"><span class="toile-etiquette" data-audit-ignorer>${c.t('accueil.toiles.dos')}<br>${t.o.num ? `N°${t.o.num}` : c.s('cartel.sansNumero')}</span></div>
        </div>
      </li>`; })}
    </ul>
  </div>
</section>
<section class="vautrin conteneur" id="vautrin">
  <blockquote class="vautrin-bloc">
    <p class="vautrin-citation" data-anime="lignes">«&nbsp;${c.t('accueil.vautrin.citation')}&nbsp;»</p>
    <p class="vautrin-texte" data-anime="mots">${c.t('accueil.vautrin.texte')}</p>
    <footer class="vautrin-auteur"><span class="vautrin-trait" data-effet="trait-vautrin"></span><span><cite>${c.t('accueil.vautrin.auteur')}</cite>, ${c.t('accueil.vautrin.role')}</span></footer>
  </blockquote>
  <p class="vautrin-lien">${c.lien('parcours', { ancre: 'critiques', texte: c.t('accueil.vautrin.lien') })}</p>
</section>

<section class="recentes fond-mur" id="recentes">
  <div class="conteneur recentes-tete">
    <h2 data-anime="lignes">${c.t('accueil.recentes.titre')}</h2>
    <p data-anime>${c.t('accueil.recentes.texte')}</p>
  </div>
  <ul class="conteneur recentes-mur">
    ${recentes.map((o, i) => html`<li class="recentes-toile" data-effet="accrochage" style="--i:${i}">
      <a href="${c.url('oeuvres', o.id)}" data-libelle="${c.libelle('oeuvres')}">
        ${c.media({ nom: `oeuvres/${o.id}`, alt: o.alt, classe: 'recentes-media', sizes: '(max-width: 760px) 45vw, 22vw', ratio: `${o.w} / ${o.h}` })}
        <span class="recentes-cartel">${cartel(c, o)}</span>
      </a>
    </li>`)}
  </ul>
  <p class="conteneur recentes-lien">${c.lien('oeuvres', { classe: 'bouton bouton--contour', texte: c.t('accueil.recentes.lien') })}</p>
</section>

<section class="atelier-bloc conteneur" id="atelier">
  <div class="atelier-bloc-photos">
    ${c.media({ nom: 'atelier-galerie', alt: c.s('pages.atelier.partageAlt'), classe: 'atelier-bloc-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
    ${c.media({ nom: 'atelier-verriere', alt: c.s('atelier.altVerriere'), classe: 'atelier-bloc-second', sizes: '(max-width: 760px) 55vw, 22vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="atelier-bloc-texte">
    <h2 data-anime="lignes">${c.t('accueil.atelier.titre')}</h2>
    <p data-anime>${c.t('accueil.atelier.texte')}</p>
    <dl class="atelier-chiffres">
      <div><dt class="atelier-annee" data-effet="annee-1985"><span>1985</span></dt><dd>${c.t('accueil.atelier.c1')}</dd></div>
      <div><dt><span data-compteur="300">300</span></dt><dd>${c.t('accueil.atelier.c2')}</dd></div>
    </dl>
    <p>${c.lien('atelier', { classe: 'bouton', texte: c.t('accueil.atelier.lien') })}</p>
  </div>
</section>

<section class="louvre conteneur" id="parcours">
  <h2 data-anime="lignes">${c.t('accueil.parcours.titre')}</h2>
  ${c.media({ nom: 'baugier-a-sa-table', alt: c.s('accueil.atelier.altPortrait'), classe: 'louvre-portrait', sizes: '(max-width: 760px) 100vw, 26vw', attrs: 'data-anime="rideau"' })}
  <ol class="louvre-reperes" data-anime="cascade">
    ${[1, 2, 3].map((k) => html`<li><span class="louvre-date">${c.t(`accueil.parcours.r${k}date`)}</span><p>${c.t(`accueil.parcours.r${k}texte`)}</p></li>`)}
  </ol>
  <div class="louvre-villes">
    <p class="louvre-villes-titre">${c.t('accueil.parcours.villesTitre')}</p>
    <ul class="villes" data-effet="villes-allumees">
      ${c.donnees.expositions.villes.map((v) => html`<li>${v}</li>`)}
    </ul>
    <p>${c.lien('parcours', { classe: 'bouton bouton--contour', texte: c.t('accueil.parcours.lien') })}</p>
  </div>
</section>

<section class="fin fond-beton" id="venir">
  <div class="conteneur fin-grille">
    <div class="fin-titre">
      <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      ${c.media({ nom: 'tanneries', alt: c.s('atelier.altTanneries'), classe: 'fin-photo', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions">
        <a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('accueil.fin.appeler')}</a>
        ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.fin.venir') })}
      </p>
      <p class="fin-adresse">${c.site.contact.adresse}</p>
      <p class="fin-enligne">${c.t('accueil.fin.enLigne')} <a href="https://www.riseart.com/artist/130756/marcel-baugier" target="_blank" rel="noopener">Rise Art</a> · <a href="https://www.singulart.com/fr/search?q=baugier" target="_blank" rel="noopener">Singulart</a></p>
    </div>
  </div>
</section>
`;
};
