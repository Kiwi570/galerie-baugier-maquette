/* Galerie Baugier : effets propres au site. Le socle gère l'ouverture, le voile, l'en-tête, les apparitions.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet, quand, suivre, lacher, rafraichir } from './socle/index.js?v=2';

const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const telephone = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- Premier écran : la lumière de la verrière glisse sur le mur, en boucle. ---------- */
function lumiereVerriere() {
  const el = $('.hero-lumiere');
  if (!el) return;
  const periode = 11;
  boucle(el, (dt, t) => {
    const p = (t % periode) / periode;
    el.style.transform = `translateX(${-120 + p * 420}%) skewX(-14deg)`;
  });
}

/* ---------- Le moment : les toiles contre le mur. ---------- */
function toilesContreLeMur() {
  const section = $('.toiles');
  if (!section || !gsap || !ScrollTrigger) return;
  const cadre = $('.toiles-cadre', section), rail = $('.toiles-rail', section), scene = $('.toiles-scene', section), pile = $('.toiles-pile', section);
  const toiles = $$('.toile', section), pivots = toiles.map((t) => $('.toile-pivot', t));
  const places = $$('.toiles-place', section), etapes = $$('.toiles-etape', section);
  const dims = toiles.map((t) => ({ l: +t.style.getPropertyValue('--l'), h: +t.style.getPropertyValue('--h') }));
  const n = toiles.length;
  const M = { pile: [], rail: [], final: [], tringle: 0, cmFinal: 1 };
  const tringle = $('.toiles-tringle', section), regle = $('.toiles-regle', section);

  function mesurer() {
    const C = cadre.getBoundingClientRect();
    const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - C.left, y: r.top - C.top, w: r.width, h: r.height }; };
    /* Échelle du rail : toutes les toiles tiennent sur la tringle, à leur taille relative. */
    const R = rel(rail), styleRail = getComputedStyle(rail);
    const ecart = telephone() ? 10 : 28;
    rail.style.setProperty('--ecart', ecart + 'px');
    const largeurDispo = R.w - (n - 1) * ecart - (telephone() ? 0 : 40);
    const hauteurDispo = R.h - parseFloat(styleRail.paddingTop) - 10;
    const somme = dims.reduce((a, d) => a + d.l, 0), maxH = Math.max(...dims.map((d) => d.h));
    const cm = Math.max(0.2, Math.min(largeurDispo / somme, hauteurDispo / maxH));
    cadre.style.setProperty('--cm', cm + 'px');
    cadre.style.setProperty('--cm-n', String(cm));
    const S = rel(scene), P = rel(pile), H = C.height;
    let curseur = P.x + P.w;
    const tel = telephone(), sol = rel($('.toiles-sol', section));
    const cmPile = tel ? Math.min(S.h * 0.42 / maxH, S.w * 0.62 / 240) : Math.min(0.4 * H / maxH, P.w / 240 * 1.1, cm * 2.4);
    const base = tel ? S.y + S.h - 2 : P.y + 1;
    if (tel) curseur = S.x + S.w;
    toiles.forEach((t, i) => {
      const d = dims[i];
      const k = Math.min(S.w / d.l, S.h / d.h);
      const w = d.l * k, h = d.h * k, cx = S.x + S.w / 2, cy = S.y + S.h / 2;
      t.style.width = w + 'px'; t.style.height = h + 'px'; t.style.left = (cx - w / 2) + 'px'; t.style.top = (cy - h / 2) + 'px';
      /* Rangée de la pile : debout sur le sol, de droite à gauche, la première devant. */
      const pw = d.l * cmPile, ph = d.h * cmPile;
      const px = curseur - pw / 2;
      curseur -= Math.max(pw * 0.42, 26);
      M.pile[i] = { x: px - cx, y: (base - ph / 2) - cy, s: ph / h };
      const L = rel(places[i]);
      M.rail[i] = { x: L.x + L.w / 2 - cx, y: L.y + L.h / 2 - cy, s: L.h / h };
    });
    /* Accrochage final (ordinateur) : les cinq toiles se rapprochent et grandissent ensemble, toujours à l'échelle. */
    const ecartF = 44, cmF = tel ? cm : Math.max(cm, Math.min((C.width * 0.86 - (n - 1) * ecartF) / somme, (H * 0.4) / maxH));
    const ligne = tel ? null : H * 0.1;
    let xF = (C.width - (somme * cmF + (n - 1) * ecartF)) / 2;
    M.cmFinal = cmF;
    M.tringle = tel ? 0 : ligne - rel(tringle).y - 10;
    M.regle = tel ? 0 : (ligne + maxH * cmF + 18) - (rel(regle).y - (gsap.getProperty(regle, 'y') || 0));
    toiles.forEach((t, i) => {
      if (tel) { M.final[i] = M.rail[i]; return; }
      const d = dims[i], k = parseFloat(t.style.height) / d.h;
      const cx = S.x + S.w / 2, cy = S.y + S.h / 2;
      M.final[i] = { x: xF + d.l * cmF / 2 - cx, y: ligne + d.h * cmF / 2 - cy, s: (d.h * cmF) / (d.h * k) };
      xF += d.l * cmF + ecartF;
    });
  }
  mesurer();

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut', immediateRender: false },
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: mesurer },
  });
  toiles.forEach((t, i) => {
    gsap.set(t, { x: M.pile[i].x, y: M.pile[i].y, scale: M.pile[i].s, rotation: -3, zIndex: 10 - i, transformOrigin: '50% 50%' });
    gsap.set(pivots[i], { rotationY: 180 });
  });
  etapes.forEach((e, k) => gsap.set(e, { visibility: k === 0 ? 'visible' : 'hidden' }));
  tl.set({}, {}, 0);
  const PAS = 0.9;
  toiles.forEach((t, i) => {
    const a = 0.1 + i * PAS;
    tl.set(t, { zIndex: 30 }, a)
      .fromTo(t, { x: () => M.pile[i].x, y: () => M.pile[i].y, scale: () => M.pile[i].s, rotation: -3 },
        { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.22 }, a)
      .fromTo(pivots[i], { rotationY: 180 }, { rotationY: 0, duration: 0.2 }, a + 0.06)
      .set(etapes[i], { visibility: 'hidden' }, a + 0.08)
      .fromTo(etapes[i + 1], { visibility: 'hidden', clipPath: 'inset(0% 0% 100% 0%)' },
        { visibility: 'visible', clipPath: 'inset(0% 0% 0% 0%)', duration: 0.14, ease: 'power1.out' }, a + 0.14)
      .fromTo(t, { x: 0, y: 0, scale: 1 }, { x: () => M.rail[i].x, y: () => M.rail[i].y, scale: () => M.rail[i].s, duration: 0.2 }, a + 0.68)
      .set(t, { zIndex: 5 + i }, a + 0.88);
  });
  const fin = 0.1 + n * PAS;
  tl.set(etapes[n], { visibility: 'hidden' }, fin)
    .addLabel('final', fin);
  toiles.forEach((t, i) => tl.fromTo(t, { x: () => M.rail[i].x, y: () => M.rail[i].y, scale: () => M.rail[i].s },
    { x: () => M.final[i].x, y: () => M.final[i].y, scale: () => M.final[i].s, duration: 0.4, ease: 'power3.inOut' }, fin + i * 0.03));
  tl.fromTo(tringle, { y: 0 }, { y: () => M.tringle, duration: 0.4, ease: 'power3.inOut' }, fin)
    .fromTo(regle, { y: 0 }, { y: () => M.regle, duration: 0.4, ease: 'power3.inOut' }, fin)
    .fromTo(cadre, { '--cm-regle': () => parseFloat(cadre.style.getPropertyValue('--cm-n')) || 1 }, { '--cm-regle': () => M.cmFinal, duration: 0.4 }, fin)
    .fromTo(etapes[n + 1], { visibility: 'hidden', clipPath: 'inset(0% 0% 100% 0%)' }, { visibility: 'visible', clipPath: 'inset(0% 0% 0% 0%)', duration: 0.16 }, fin + 0.3)
    .set({}, {}, fin + 0.95);
  window.addEventListener('resize', () => { /* ScrollTrigger se rafraîchit seul ; mesurer() repasse par onRefreshInit. */ }, { passive: true });
}


/* ---------- Petites animations des sections. ---------- */
/* Les toiles récentes s'accrochent : chacune se balance sur son clou puis s'immobilise. */
function accrochage() {
  const mur = $('.recentes-mur');
  if (!mur || !gsap) return;
  const toiles = $$('.recentes-toile', mur);
  gsap.set(toiles, { rotation: (i) => (i % 2 ? 7 : -7), y: -28 });
  let fait = false;
  ScrollTrigger.create({ trigger: '.recentes', start: 'top 70%', onEnter: () => {
    if (fait) return; fait = true;
    gsap.to(toiles, { y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08 });
    gsap.to(toiles, { rotation: 0, duration: 1.6, ease: 'elastic.out(1, 0.32)', stagger: 0.08 });
  } });
}
/* Le trait sous le nom de Jean Vautrin se trace. */
function traitVautrin() {
  const el = $('.vautrin-trait');
  if (!el || !gsap) return;
  gsap.fromTo(el, { '--trait': 0 }, { '--trait': 1, ease: 'none', scrollTrigger: { trigger: '.vautrin', start: 'top 65%', end: 'bottom 70%', scrub: 0.5 } });
}
/* 1985 se pose comme une date tamponnée. */
function annee1985() {
  const el = $('.atelier-annee span');
  if (!el || !gsap) return;
  gsap.fromTo(el, { scale: 0.45, rotation: -10 }, { scale: 1, rotation: 0, ease: 'none', scrollTrigger: { trigger: '.atelier-bloc', start: 'top 80%', end: 'center 60%', scrub: 0.5 } });
}
/* Les villes des expositions s'allument une à une au défilement. */
function villesAllumees() {
  const liste = $('.villes');
  if (!liste || !gsap) return;
  const villes = $$('li', liste);
  gsap.set(villes, { '--allume': 0 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.louvre', start: 'top 75%', end: 'bottom 75%', scrub: 0.4 } });
  villes.forEach((v, i) => tl.to(v, { '--allume': 1, duration: 0.3, ease: 'back.out(3)' }, i * 0.25));
}

/* ======================= Œuvres ======================= */
/* Les vignettes des périodes se succèdent toutes seules. */
function periodes() {
  const POS = [[0, 0, 0], [9, -3, 5], [-9, -4, -5]];
  $$('.oe-periode-pile').forEach((pile, k) => {
    const imgs = $$('img', pile), n = imgs.length;
    if (n < 2) return;
    /* Démarre après l'ouverture et ses films : rien ne disparaît, la toile de devant passe derrière en se levant. */
    let t0 = null;
    boucle(pile, (dt, t) => {
      if (t0 === null) t0 = t + 3 + k * 0.6;
      const u = Math.max(0, t - t0) / 3.2, pas = Math.floor(u), f = Math.min(1, (u - pas) / 0.35), e = f * f * (3 - 2 * f);
      imgs.forEach((im, j) => {
        const de = ((j - pas) % n + n) % n, vers = (de + n - 1) % n;
        const A = POS[de], B = POS[vers];
        const lev = de === 0 ? Math.sin(e * Math.PI) * -18 : 0;
        im.style.transform = `translate(${A[0] + (B[0] - A[0]) * e}%, ${A[1] + (B[1] - A[1]) * e + lev}%) rotate(${A[2] + (B[2] - A[2]) * e}deg)`;
        im.style.zIndex = String(e < 0.5 ? 3 - de : 3 - vers);
      });
    });
  });
}

/* Filtres de la grille, gardés dans l'adresse (?periode=2000&support=toile). */
function catalogue() {
  const cat = $('[data-catalogue]');
  if (!cat) return;
  const cartes = $$('.oe-carte', cat), compte = $('[data-compte]', cat), vide = $('[data-vide]', cat);
  const etat = { periode: '', support: '' };
  const params = new URLSearchParams(location.search);
  etat.periode = params.get('periode') || ''; etat.support = params.get('support') || '';
  function appliquer(ecrire) {
    let n = 0;
    cartes.forEach((c) => {
      const ok = (!etat.periode || c.dataset.p === etat.periode) && (!etat.support || c.dataset.s === etat.support);
      c.classList.toggle('cache', !ok);
      if (ok) n++;
    });
    compte.textContent = String(n);
    vide.hidden = n > 0;
    $$('[data-groupe]', cat).forEach((g) => {
      const k = $$('.oe-carte:not(.cache)', g).length;
      g.classList.toggle('vide', k === 0);
      $('[data-groupe-compte]', g).textContent = String(k);
    });
    $$('button[data-filtre]', cat).forEach((b) => b.setAttribute('aria-pressed', String(etat[b.dataset.filtre] === b.dataset.valeur)));
    if (ecrire) {
      const q = new URLSearchParams();
      if (etat.periode) q.set('periode', etat.periode);
      if (etat.support) q.set('support', etat.support);
      history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    }
    if (gsap) gsap.fromTo(cartes.filter((c) => !c.classList.contains('cache')), { opacity: 0.25 }, { opacity: 1, duration: 0.4, stagger: 0.01, clearProps: 'opacity' });
    rafraichir?.();
  }
  $$('button[data-filtre]', cat).forEach((b) => b.addEventListener('click', () => {
    etat[b.dataset.filtre] = b.dataset.valeur;
    appliquer(true);
    const haut = cat.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0);
    if (scrollY > haut + 10) window.scrollTo({ top: haut, behavior: 'instant' });
  }));
  $$('[data-periode-lien]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    etat.periode = a.dataset.periodeLien; etat.support = '';
    appliquer(true);
    history.replaceState(history.state, '', location.pathname + location.search + '#grille');
    const haut = cat.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0);
    if (gsap) gsap.to(window, { duration: 0.01, onComplete: () => window.scrollTo({ top: haut, behavior: 'smooth' }) }); else window.scrollTo(0, haut);
  }));
  if (etat.periode || etat.support) appliquer(false);
}

/* Visionneuse : clavier, glissement, lien direct (#n1388), et « Voir au mur » à l'échelle. */
function visionneuse() {
  const v = $('[data-visionneuse]');
  if (!v) return;
  const donnees = JSON.parse($('[data-oeuvres]').textContent);
  const parId = Object.fromEntries(donnees.map((o) => [o.id, o]));
  const figure = $('.vis-figure', v), img = document.createElement('img'), cartel = $('[data-vis-cartel]', v), demande = $('[data-vis-demande]', v);
  const boutonMur = $('[data-vis-mur-bouton]', v), note = $('[data-vis-note]', v), mur = $('[data-vis-mur]', v);
  let courant = null, retour = null, auMur = false;
  img.decoding = 'async';
  const visibles = () => $$('.oe-carte:not(.cache)').map((c) => c.id);
  /* Salon (illustration) : canapé de 2,2 m de x 322 à 1442 sur 1728 px, dossier à y 535, sol à y 1000 sur 1152 px. */
  const SALON = { l: 1728, h: 1152, canapeX: 322, canapeL: 1120, dossier: 535, sol: 1000, cm: 220 };
  function echelle() {
    const o = parId[courant];
    const connu = !!(o && o.l > 0);
    boutonMur.hidden = !connu;
    if (!connu && auMur) { auMur = false; v.classList.remove('au-mur'); boutonMur.setAttribute('aria-pressed', 'false'); }
    note.hidden = true;
    if (!connu) return;
    const S = $('.vis-scene', v).getBoundingClientRect();
    const couvre = Math.max(S.width / SALON.l, S.height / SALON.h);
    const pxParCm = (k) => SALON.canapeL * k / SALON.cm;
    /* L'image du salon est calée en bas ; on la réduit si la toile ne tiendrait pas au-dessus du canapé. */
    const tient = (S.height - 70) / (SALON.h - SALON.dossier + (25 + o.h) * SALON.canapeL / SALON.cm);
    const tientL = S.width * 0.9 / (o.l * SALON.canapeL / SALON.cm);
    const k = Math.min(couvre, tient, tientL), pc = pxParCm(k);
    const lx = (S.width - SALON.l * k) / 2, ly = S.height - SALON.h * k;
    v.style.setProperty('--salon-x', lx + 'px'); v.style.setProperty('--salon-y', ly + 'px');
    v.style.setProperty('--salon-l', SALON.l * k + 'px'); v.style.setProperty('--salon-h', SALON.h * k + 'px');
    v.style.setProperty('--sol-y', (ly + SALON.sol * k) + 'px');
    const cx = lx + (SALON.canapeX + SALON.canapeL / 2) * k, bas = ly + SALON.dossier * k - 25 * pc;
    v.style.setProperty('--l-px', o.l * pc + 'px'); v.style.setProperty('--h-px', o.h * pc + 'px');
    v.style.setProperty('--x-px', (cx - o.l * pc / 2) + 'px'); v.style.setProperty('--y-px', (bas - o.h * pc) + 'px');
  }
  function montrer(id) {
    const carte = document.getElementById(id);
    if (!carte) return;
    courant = id;
    const source = $('img', carte);
    if (!img.isConnected) figure.append(img);
    img.src = `/assets/images/oeuvres/${id}-1600.webp`;
    img.alt = source ? source.alt : '';
    cartel.textContent = $('.oe-cartel', carte).textContent;
    demande.href = demande.href.replace(/([?&])oeuvre=[^&#]*/, '').replace(/\?$/, '') + (demande.href.includes('?') ? '&' : '?') + 'oeuvre=' + encodeURIComponent(id);
    demande.href = demande.href.replace(/&+/g, '&').replace('?&', '?');
    echelle();
    history.replaceState(history.state, '', location.pathname + location.search + '#' + id);
  }
  function ouvrir(id, depuis) {
    retour = depuis || document.activeElement;
    v.hidden = false; document.documentElement.classList.add('defilement-bloque');
    suivre?.(v);
    montrer(id);
    $('[data-vis-fermer]', v).focus();
  }
  function fermer() {
    v.hidden = true; document.documentElement.classList.remove('defilement-bloque');
    lacher?.(v);
    history.replaceState(history.state, '', location.pathname + location.search);
    const c = document.getElementById(courant);
    (retour && document.contains(retour) ? retour : c && $('button', c))?.focus();
  }
  function pas(d) { const l = visibles(), i = l.indexOf(courant); montrer(l[(i + d + l.length) % l.length]); }
  $$('[data-ouvrir]').forEach((b) => b.addEventListener('click', () => ouvrir(b.dataset.ouvrir, b)));
  $('[data-vis-fermer]', v).addEventListener('click', fermer);
  $('[data-vis-prec]', v).addEventListener('click', () => pas(-1));
  $('[data-vis-suiv]', v).addEventListener('click', () => pas(1));
  boutonMur.addEventListener('click', () => { auMur = !auMur; v.classList.toggle('au-mur', auMur); boutonMur.setAttribute('aria-pressed', String(auMur)); echelle(); });
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowLeft') pas(-1);
    else if (e.key === 'ArrowRight') pas(1);
    else if (e.key === 'Tab') {
      const f = $$('button, a[href]', v).filter((x) => !x.hidden && x.offsetParent !== null);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  let x0 = null;
  v.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  v.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 60 && !e.target.closest('button,a')) pas(e.clientX < x0 ? 1 : -1); x0 = null; });
  window.addEventListener('resize', () => { if (!v.hidden) echelle(); });
  const h = location.hash.slice(1);
  if (h && parId[h]) quand('pret', () => ouvrir(h));
}

/* ======================= Pages intérieures ======================= */
/* La frise du parcours se trace au défilement. */
function frise() {
  const el = $('.frise-trait');
  if (!el || !gsap) return;
  gsap.fromTo(el, { '--frise': 0 }, { '--frise': 1, ease: 'none', scrollTrigger: { trigger: '.frise', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } });
}
/* Le halo de Barjols respire sur la carte des trajets. */
function haloBarjols() {
  const h = $('.at-barjols-halo');
  if (!h) return;
  boucle(h, (dt, t) => { const p = (t % 2.4) / 2.4; h.style.transform = `scale(${1 + p * 1.6})`; h.style.opacity = String(1 - p); });
}
/* Contact : la toile demandée (?oeuvre=n1368) glisse dans le formulaire. */
function vignetteDemande() {
  const v = $('[data-vignette]');
  if (!v) return;
  const id = new URLSearchParams(location.search).get('oeuvre');
  const cartels = JSON.parse($('[data-cartels]')?.textContent || '{}');
  const champ = $('#f-oeuvre'), sujet = $('#f-sujet');
  if (!id || !cartels[id]) return;
  champ.value = cartels[id].split(' · ')[0];
  if (sujet) sujet.value = 'oeuvre';
  const im = document.createElement('img');
  im.alt = ''; im.width = 96; im.height = 96; im.src = `/assets/images/oeuvres/${id}-480.webp`;
  v.prepend(im);
  $('[data-vignette-texte]', v).textContent = cartels[id];
  v.hidden = false;
  if (gsap) quand('pret', () => gsap.fromTo(v, { x: 60, rotation: 4, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.6)', delay: 0.3 }));
}
/* 404 : la toile restée dos au mur se balance. */
function dos404() {
  const d = $('.dos-404');
  if (!d) return;
  boucle(d, (dt, t) => { d.style.transform = `rotate(${Math.sin(t * 1.4) * 3}deg)`; });
}
const LIGNES = '.hero-ligne, .at-ligne, .pa-ligne, .ct-ligne';

demarrer({
  preparer() {
    lumiereVerriere();
    toilesContreLeMur();
    accrochage();
    traitVautrin();
    annee1985();
    villesAllumees();
    periodes();
    catalogue();
    visionneuse();
    frise();
    haloBarjols();
    vignetteDemande();
    dos404();
  },
  /* Intro : le nom sur le béton, un trait, puis le logo glisse jusqu'à la toile et le panneau s'ouvre sur elle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 })
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 1.0 });
    if ($(LIGNES)) {
      tl.fromTo(LIGNES, { opacity: 0, y: '0.35em' }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.14 }, 1.5)
        .call(() => document.documentElement.classList.add('hero-arrive'), null, 2.4);
    }
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('hero-arrive');
    if (gsap && $(LIGNES)) gsap.set(LIGNES, { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap || !$(LIGNES)) return;
    gsap.fromTo(LIGNES, { opacity: 0, y: '0.35em' }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.15,
      onComplete: () => document.documentElement.classList.add('hero-arrive') });
  },
});
