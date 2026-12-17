/* Page 404 aux couleurs du client, avec son image. Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="page-tete conteneur introuvable" id="debut">
  <div>
    <h1 data-anime>${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  <div class="dos-404" data-visuel data-iris-centre data-effet="dos-404" aria-hidden="true"><div class="toile-dos" data-face></div></div>
</section>
`;
