/* Contact : l'adresse en grand, le formulaire simulé (prérempli avec la toile demandée et sa vignette), sur place. */
import { html, brut } from '../../outils/gabarit.mjs';
import { cartelTexte } from './oeuvres.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'tanneries-800.webp' };

export default (c) => {
  const oeuvres = c.donnees.oeuvres;
  const liste = Object.fromEntries(oeuvres.map((o) => [o.id, cartelTexte(c, o)]));
  return html`
<section class="ct-tete conteneur" id="debut">
  <div class="ct-coord">
    <h1 data-anime="gsap" class="ct-titre"><span class="ct-ligne">${c.t('contact.titre1')}</span> <span class="ct-ligne ct-ligne--italique">${c.t('contact.titre2')}</span></h1>
    <p class="ct-adresse" data-iris-centre data-info-cle>207 rue des Tanneurs<br>83670 Barjols</p>
    <p class="ct-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
    <p class="ct-email"><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    <p class="ct-horaires">${c.t('contact.horaires')}</p>
  </div>
  <form data-formulaire class="formulaire ct-form" action="#" novalidate>
    <h2 class="ct-form-titre" data-anime="lignes">${c.t('contact.formTitre')}</h2>
    <div class="ct-vignette" data-vignette hidden data-effet="vignette-demande"><p data-vignette-texte></p></div>
    <div class="champ"><label for="f-sujet">${c.t('contact.sujet')}</label>
      <select id="f-sujet" name="sujet">
        <option value="visite">${c.t('contact.sVisite')}</option>
        <option value="oeuvre">${c.t('contact.sOeuvre')}</option>
        <option value="achat">${c.t('contact.sAchat')}</option>
        <option value="autre" selected>${c.t('contact.sAutre')}</option>
      </select></div>
    <div class="champ"><label for="f-oeuvre">${c.t('contact.oeuvre')}</label><input id="f-oeuvre" name="oeuvre" placeholder="${c.s('contact.oeuvreExemple')}"></div>
    <div class="champ-duo">
      <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
    </div>
    <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
    <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${c.t('contact.donnees')} ${c.t('commun.confidentialite')} · ${c.t('commun.aCompleter')}.</p>
    <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>

<section class="ct-place fond-mur" id="sur-place">
  <div class="conteneur ct-place-grille">
    ${c.media({ nom: 'tanneries', alt: c.s('atelier.altTanneries'), classe: 'ct-place-photo', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('contact.placeTitre')}</h2>
      <ul class="ct-place-liste" data-anime="cascade">
        <li>${c.t('contact.pl1')}</li>
        <li>${c.t('contact.pl2')}</li>
        <li>${c.t('contact.pl3')}</li>
        <li>${c.t('contact.pl4')}</li>
      </ul>
      <p>${c.lien('atelier', { ancre: 'venir', classe: 'bouton bouton--contour', texte: c.t('contact.placeLien') })}</p>
    </div>
  </div>
</section>
<script type="application/json" data-cartels>${brut(JSON.stringify(liste))}</script>
`;
};
