{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- taal ---------- */
let taal = 'nl';
try { taal = localStorage.getItem('allure-taal') === 'en' ? 'en' : 'nl'; } catch {}
const t = (nl, en) => taal === 'en' ? en : nl;
const dag = d => t(DAGEN, EN_DAGEN)[d];
const groepNaam = g => t(g.groep, EN_GROEPEN[g.groep][0]);
const groepUitleg = g => t(g.uitleg, EN_GROEPEN[g.groep][1]);
const dienstNaam = d => t(d.naam, EN_DIENSTEN[d.id]);
const vormNaam = v => t(v.naam, EN_VORMEN[v.id]);
const werkNaam = w => t(w[1], EN_WERK[w[0]]);
const artikel = b => ({ ...b, ...t({}, EN_BLOG[b.id]) });

const soortVan = x => ({ ...x, ...t({}, EN_SOORTEN[x.id]) });
const euro = n => '€ ' + n;
const duur = m => { const u = Math.floor(m / 60), r = m % 60; return [u && u + t(' uur', ' hr'), r && r + ' min'].filter(Boolean).join(' '); };
const vanafPrijs = n => t('vanaf ', 'from ') + euro(n);
const reeksPrijs = (a, b) => euro(a) + t(' tot ', ' to ') + b;
const prijs = d => d.prijs == null ? t('Op aanvraag', 'On request') : d.tot ? reeksPrijs(d.prijs, d.tot) : d.vanaf ? vanafPrijs(d.prijs) : euro(d.prijs);
const reeksDuur = (a, b) => duur(a) + (b > a ? t(' tot ', ' to ') + duur(b) : '');
const alle = DIENSTEN.flatMap(g => g.items);
const foto = (n, alt, extra = 'loading="lazy"') => `<img src="img/w${n}.webp" alt="${alt}" ${extra}>`;
const werk = n => WERK.find(w => w[0] === n);
const fotoknop = (n, binnen, extra = '') => `<button type="button" data-foto="${n}" aria-label="${werkNaam(werk(n))}, ${t('vergroot', 'enlarge')}" ${extra}>${binnen}</button>`;
const itemsVan = x => x.items.map(id => alle.find(d => d.id === id));
const soortPrijs = x => { const i = itemsVan(x); return i.length > 1 ? vanafPrijs(Math.min(...i.map(d => d.prijs))) : prijs(i[0]) + (x.id === 'reparatie' ? t(' per nagel', ' per nail') : ''); };
const soortblok = x => { x = soortVan(x); return `<a class="soortblok" href="#dienst-${x.id}">${foto(x.fotos[0], '')}<span><b>${x.naam}</b>${soortPrijs(x)}</span></a>`; };
// Tekst na de komma gaat naar de tweede regel, behalve als de groep al zo heet
const naamregels = (i, groep = '') => {
  const [kop, ...rest] = dienstNaam(i).split(', '), extra = rest.join(', ');
  const onder = [extra && extra.toLowerCase() !== groep.toLowerCase() && extra[0].toUpperCase() + extra.slice(1), i.duur && reeksDuur(i.duur, i.duurTot)].filter(Boolean).join(', ');
  return kop + (onder ? `<small>${onder}</small>` : '');
};
const bedrag = i => i.prijs != null && i.vanaf ? `<small>${t('vanaf', 'from')}</small> ${euro(i.prijs)}` : prijs(i);
const prijsrij = (i, groep) => `<li><span class="naam">${naamregels(i, groep)}</span><i></i><b class="bedrag${i.prijs == null ? ' woord' : ''}">${bedrag(i)}</b><a class="knop klein" href="#contact" data-kies="${i.id}" aria-label="${t('Kies', 'Choose')} ${dienstNaam(i)}">${t('Kies', 'Choose')}</a></li>`;
const blogkaart = b => { b = artikel(b); return `<a href="#blog-${b.id}">${foto(b.foto, '')}<div><h3>${b.titel}</h3><p>${b.intro}</p></div></a>`; };
const vandaag = new Date().getDay();

/* ---------- teksten uit informatie.js ---------- */
const tk = x => x ? x[taal] || x.nl : '';
const telLink = () => `<a href="tel:${SALON.telefoon}">${SALON.telefoonTekst}</a>`;
// Kleine opmaak: **vet**, [tekst](https://link of #pagina), nieuwe regel, {adres} en {telefoon}
const md = s => s
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\((https:[^\s)]+|#[\w-]+)\)/g, (_, a, u) => `<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${a}</a>`)
  .replace(/\n/g, '<br>').replaceAll('{telefoon}', telLink).replaceAll('{adres}', SALON.adres);
const punten = s => s.split('\n').map(r => `<li>${md(r)}</li>`).join('');
const blok = (b, l) => ({
  kop: () => `<h2>${md(b[l])}</h2>`,
  lijst: () => `<ul>${punten(b[l])}</ul>`,
  tips: () => `<ul class="tips">${punten(b[l])}</ul>`,
  foto: () => `<figure>${foto(b.foto, l === 'en' ? EN_WERK[b.foto] : werk(b.foto)[1])}</figure>`,
  bron: () => `<p class="bron">${md(b[l])}</p>`,
}[b.type] || (() => `<p>${md(b[l])}</p>`))();
ARTIKELEN.forEach(a => {
  const inTaal = l => ({ titel: a.titel[l], intro: a.intro[l], tekst: a.blokken.map(b => blok(b, l)).join('') });
  BLOG.push({ id: a.id, foto: a.foto, tijd: a.tijd, ...inTaal('nl') });
  EN_BLOG[a.id] = inTaal('en');
});
BLOG.sort((a, b) => BLOGVOLGORDE.indexOf(a.id) - BLOGVOLGORDE.indexOf(b.id));

const cijfer = n => n.toLocaleString(taal, { minimumFractionDigits: 1 });
const maand = d => d.length === 4 ? d : new Date(d + '-15').toLocaleDateString(taal, { month: 'long', year: 'numeric' });
// Vijf nagels in plaats van sterren, de laatste is voor een deel gelakt
const nagels = n => `<span class="nagels" role="img" aria-label="${cijfer(n)} ${t('van 5 sterren', 'out of 5 stars')}">${[0, 1, 2, 3, 4].map(i => `<i style="--lak-tot:${Math.round(Math.min(1, Math.max(0, n - i)) * 100)}%"></i>`).join('')}</span>`;
const score = s => `<p class="cijfer">${cijfer(s.cijfer)}</p>${nagels(s.cijfer)}<p>${t('van 5, bij ', 'out of 5, from ')}${s.aantal} ${t('beoordelingen op', 'reviews on')} <a href="${s.link}" target="_blank" rel="noopener">${s.bron}</a></p>`;
const review = r => {
  const vertaald = r.taal === 'nl' && taal === 'en', s = vertaald ? r.en : r.nl;
  const maat = s.length < 25 ? ' kort' : s.length < 125 ? ' middel' : '';
  return `<figure class="review${maat}"><blockquote${r.taal === taal || vertaald ? '' : ` lang="${r.taal}"`}>${s}</blockquote><figcaption>${nagels(r.sterren)}<span><b>${r.naam}</b>, ${r.bron}, ${maand(r.datum)}${vertaald ? ', translated from Dutch' : ''}</span></figcaption></figure>`;
};
// Een regel, tip of vraag zonder tekst blijft weg tot hij is ingevuld
const metTitel = lijst => lijst.filter(x => tk(x.tekst)).map(x => `<div><h3>${tk(x.titel)}</h3><p>${md(tk(x.tekst))}</p></div>`).join('');

// Bewaar de Nederlandse tekst uit de pagina, zodat we terug kunnen wisselen
const vast = $$('[data-t]').map(e => [e, e.innerHTML, EN_PAGINA[e.dataset.t]]);
const attr = $$('[data-ta]').map(e => { const [a, k] = e.dataset.ta.split(':'); return [e, a, e.getAttribute(a), EN_PAGINA[k]]; });

const uurtekst = u => u.join(t(' tot ', ' to '));
const lijst = (a, woord) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${woord} ` + a.at(-1);
const dagInZin = d => t(dag(d).toLowerCase(), dag(d));
function tekenVast() {
  document.documentElement.lang = taal;
  vast.forEach(([e, nl, en]) => e.innerHTML = t(nl, en));
  attr.forEach(([e, a, nl, en]) => e.setAttribute(a, t(nl, en)));
  $$('[data-taal]').forEach(b => b.setAttribute('aria-pressed', b.dataset.taal === taal));
  $$('[data-tel]').forEach(a => { a.href = 'tel:' + SALON.telefoon; a.textContent = SALON.telefoonTekst; });
  $$('[data-uren]').forEach(dl => dl.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d =>
    `<div${d === vandaag ? ' class="nu"' : ''}><dt>${dag(d)}${d === vandaag ? t(' (vandaag)', ' (today)') : ''}</dt><dd>${UREN[d] ? uurtekst(UREN[d]) : t('Gesloten', 'Closed')}</dd></div>`).join(''));
  const bedrijf = [[t('E-mail', 'Email'), SALON.email && `<a href="mailto:${SALON.email}">${SALON.email}</a>`], ['KvK', SALON.kvk], [t('Btw-id', 'VAT ID'), SALON.btw]].filter(([, waarde]) => waarde);
  $('#bedrijf').hidden = !bedrijf.length;
  $('#bedrijf').innerHTML = bedrijf.map(([naam, waarde]) => `<span>${naam}: ${waarde}</span>`).join('');
}

/* ---------- home, prijslijst en blog ---------- */
$('#hand').innerHTML = [[33, '50% 30%'], [20, '42% 60%'], [1, '78% 60%'], [44, '32% 55%'], [36, '25% 85%']].map(([n, p], i) =>
  fotoknop(n, foto(n, '', `style="object-position:${p}"`), `class="nagel" style="--i:${i}"`)).join('');
function tekenInhoud() {
  $$('#hand [data-foto]').forEach(b => b.setAttribute('aria-label', werkNaam(werk(+b.dataset.foto)) + ', ' + t('vergroot', 'enlarge')));
  $('#dienstkaarten').innerHTML = ['gelnagels', 'verlenging', 'lak', 'nailart'].map(id => SOORTEN.find(x => x.id === id)).map(soortVan).map(x =>
    `<a href="#dienst-${x.id}">${foto(x.fotos[0], '')}<h3>${x.naam}</h3><p>${soortPrijs(x)}</p></a>`).join('');
  $('#soorten').innerHTML = SOORTEN.map(soortblok).join('') + `<a class="soortblok vraag" href="#contact"><span><b>${t('Weet je het nog niet?', 'Not sure yet?')}</b>${t('Omschrijf wat je mooi vindt, dan krijg je advies.', 'Describe what you like and get advice.')}</span></a>`;
  $('#strook').innerHTML = [47, 12, 38, 23, 7, 26, 49, 14, 45, 30, 50, 28].map(n => fotoknop(n, foto(n, ''))).join('');
  $('#voorbeeld').innerHTML = fotoknop(27, foto(27, '')) + `<div class="bubbel">${maakBericht({ diensten: [alle.find(d => d.id === 'set-lang')], wens: zoals(27), dagen: [4, 5].map(dagInZin) })}</div>`;
  // De dagen waarop de studio het langst open is, als dat 's avonds is
  const laatst = UREN.map(u => u ? u[1] : '').sort().at(-1), avond = [1, 2, 3, 4, 5, 6, 0].filter(d => UREN[d]?.[1] === laatst);
  $('#avond').innerHTML = laatst < '20' ? '' : `<b>${t('Tot ', 'Until ')}${laatst}</b>${t('open op ', 'on ')}${lijst(avond.map(dagInZin), t('en', 'and'))}`;
  $('#score').innerHTML = score(SCORES[0]);
  $('#scores').innerHTML = SCORES.map(s => `<div>${score(s)}</div>`).join('');
  $('#stemmen').innerHTML = REVIEWS.filter(r => r.home).map(review).join('');
  $('#reviewmuur').innerHTML = REVIEWS.map(review).join('');
  $('#regellijst').innerHTML = metTitel(REGELS);
  $('#vragen').innerHTML = VRAGEN.filter(x => tk(x.antwoord)).map(x => `<details><summary>${tk(x.vraag)}</summary><p>${md(tk(x.antwoord))}</p></details>`).join('');
  $('#hygienelijst').innerHTML = metTitel(HYGIENE);
  $('#producten').innerHTML = metTitel(PRODUCTEN);
  $('#blogdrie').innerHTML = BLOG.slice(0, 3).map(blogkaart).join('');
  $('#bloglijst').innerHTML = BLOG.map(blogkaart).join('');
  $('#prijslijst').innerHTML = DIENSTEN.map(g => `<section class="prijsgroep"><img src="img/w${g.foto}.webp" alt="" loading="lazy" style="object-position:${g.punt}"><div><header><h3>${groepNaam(g)}</h3><p>${groepUitleg(g)}</p></header><ul class="rijen">${g.items.map(i => prijsrij(i, groepNaam(g))).join('')}</ul></div></section>`).join('');
}
document.addEventListener('click', e => {
  const k = e.target.closest('[data-kies]');
  if (k) { $('#d-' + k.dataset.kies).checked = true; bijwerken(); }
});

const strook = $('#strook'), rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const schuif = r => strook.scrollBy({ left: r * strook.clientWidth * .7, behavior: rustig ? 'auto' : 'smooth' });
$$('[data-schuif]').forEach(b => b.addEventListener('click', () => schuif(+b.dataset.schuif)));
strook.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); schuif(e.key === 'ArrowRight' ? 1 : -1); } });

// De foto en het voorbeeldbericht verschijnen zodra je ze in beeld scrolt
if (!rustig) {
  const v = $('#voorbeeld'); v.classList.add('wacht');
  new IntersectionObserver(([e], kijk) => { if (e.isIntersecting) { v.classList.remove('wacht'); kijk.disconnect(); } }, { threshold: .4 }).observe(v);
}

/* ---------- video's: spelen in beeld, pauzeren erbuiten ---------- */
// De pauzeknop is onzichtbaar tot je hem met het toetsenbord bereikt
const films = [[$('#herofilm'), $('#heroknop')], [$('#kopfilm video'), $('#kopfilm button')]].map(([film, knop]) => {
  let zelfGestopt = rustig;
  const label = () => {
    knop.setAttribute('aria-label', film.paused ? t('Video afspelen', 'Play video') : t('Video pauzeren', 'Pause video'));
    knop.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${film.paused ? 'M8 5v14l11-7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'}"/></svg>`;
  };
  const speel = () => film.play().catch(() => {});
  film.addEventListener('play', label); film.addEventListener('pause', label);
  knop.addEventListener('click', () => { film._stop = zelfGestopt = !film.paused; film.paused ? speel() : film.pause(); });
  const inBeeld = new IntersectionObserver(([e]) => { if (e.isIntersecting && !zelfGestopt) speel(); else film.pause(); }, { threshold: .1 });
  inBeeld.observe(film);
  return label;
});

/* ---------- galerij en vergroten ---------- */
let filter = 'alles', reeks = WERK, plek = 0;
const zichtbaar = () => WERK.filter(w => filter === 'alles' || w[2].split(' ').includes(filter));
function tekenMuur() {
  $('#filters').innerHTML = FILTERS.map(([k, n]) => `<button type="button" data-filter="${k}" aria-pressed="${k === filter}">${t(n, EN_FILTERS[k])}</button>`).join('');
  $('#muur').innerHTML = zichtbaar().map(w => fotoknop(w[0], foto(w[0], ''), 'data-in="muur"')).join('');
}
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]'); if (!b) return;
  filter = b.dataset.filter; tekenMuur(); $(`[data-filter="${filter}"]`).focus();
});
const kijker = $('#kijker');
const toon = i => {
  plek = (i + reeks.length) % reeks.length; const w = reeks[plek];
  $('#k-foto').src = `img/w${w[0]}.webp`; $('#k-foto').alt = werkNaam(w); $('#k-tekst').textContent = werkNaam(w);
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-foto]'); if (!b) return;
  reeks = b.dataset.in === 'muur' ? zichtbaar() : b.dataset.in ? SOORTEN.find(x => x.id === b.dataset.in).fotos.map(werk) : WERK;
  toon(reeks.findIndex(w => w[0] === +b.dataset.foto)); kijker.showModal();
});
$('#k-sluit').addEventListener('click', () => kijker.close());
$('#k-vorige').addEventListener('click', () => toon(plek - 1));
$('#k-volgende').addEventListener('click', () => toon(plek + 1));
kijker.addEventListener('click', e => { if (e.target === kijker) kijker.close(); });
kijker.addEventListener('keydown', e => { if (e.key === 'ArrowRight') toon(plek + 1); if (e.key === 'ArrowLeft') toon(plek - 1); });
const zoals = n => t('Zoals op de site: ', 'Like on the site: ') + werkNaam(werk(n)).toLowerCase();
$('#k-vraag').addEventListener('click', () => {
  const v = $('#f-wens'), regel = zoals(reeks[plek][0]);
  if (!v.value.includes(regel)) v.value = (v.value.trim() ? v.value.trim() + '\n' : '') + regel;
  kijker.close(); bijwerken();
});

/* ---------- afspraakformulier ---------- */
const form = $('#form');
$('#keuzes').innerHTML = DIENSTEN.map((g, n) => `<div class="keuzegroep"><h3 data-g="${n}"></h3>${g.items.map(i =>
  `<label class="keuze" for="d-${i.id}"><input type="checkbox" id="d-${i.id}" name="dienst" value="${i.id}"><span></span><b></b></label>`).join('')}</div>`).join('');
$('#vormkeuze').innerHTML = VORMEN.map(v => `<label for="v-${v.id}"><input type="radio" id="v-${v.id}" name="vorm" value="${v.id}">${nagel(v)}<span></span></label>`).join('')
  + `<label for="v-weetniet"><input type="radio" id="v-weetniet" name="vorm" value="" checked><svg viewBox="0 0 70 114" aria-hidden="true"><text x="35" y="74" text-anchor="middle">?</text></svg><span></span></label>`;
$('#dagkeuze').innerHTML = [1, 2, 3, 4, 5, 6].map(d => `<label for="dag-${d}"><input type="checkbox" id="dag-${d}" name="dag" value="${d}"><span></span></label>`).join('');
// Alleen de teksten wisselen, zodat ingevulde keuzes blijven staan
function tekenForm() {
  $$('#keuzes [data-g]').forEach(h => h.textContent = groepNaam(DIENSTEN[h.dataset.g]));
  DIENSTEN.forEach(g => g.items.forEach(i => { const l = $(`label[for="d-${i.id}"]`); l.querySelector('span').innerHTML = naamregels(i, groepNaam(g)); l.querySelector('b').textContent = prijs(i); }));
  VORMEN.forEach(v => $(`label[for="v-${v.id}"] span`).textContent = vormNaam(v));
  $('label[for="v-weetniet"] span').textContent = t('Weet ik nog niet', 'Not sure yet');
  [1, 2, 3, 4, 5, 6].forEach(d => $(`label[for="dag-${d}"] span`).innerHTML = `${dag(d)}<small>${uurtekst(UREN[d])}</small>`);
  $('#fout').hidden = true;
  $('#ig-hulp').textContent = t('Instagram kan de tekst niet zelf invullen. Je bericht wordt gekopieerd, plak het daarna in de chat.', 'Instagram can’t fill in the text by itself. Your message is copied, just paste it into the chat.');
}
const lees = () => {
  const f = new FormData(form);
  return { diensten: f.getAll('dienst').map(id => alle.find(d => d.id === id)), vorm: VORMEN.find(v => v.id === f.get('vorm')), wens: f.get('wens').trim(), dagen: f.getAll('dag').map(dagInZin), naam: f.get('naam').trim() };
};
const maakBericht = d => [
  t('Hoi Loredana!', 'Hi Loredana!') + (d.naam ? t(` Ik ben ${d.naam}.`, ` I’m ${d.naam}.`) : ''),
  d.diensten.length ? t('Ik wil graag een afspraak voor:', 'I would like to book:') + '\n' + d.diensten.map(x => '- ' + dienstNaam(x)).join('\n') : (d.wens ? '' : t('Ik wil graag een afspraak maken.', 'I would like to make an appointment.')),
  d.vorm && t('Vorm: ', 'Shape: ') + vormNaam(d.vorm).toLowerCase(),
  d.wens && (d.diensten.length ? t('Wensen: ', 'Wishes: ') : '') + d.wens,
  d.dagen.length && t('Ik kan op ', 'I’m free on ') + lijst(d.dagen, t('of', 'or')) + '.',
].filter(Boolean).join('\n\n');
function bijwerken() {
  const d = lees(), tekst = maakBericht(d);
  $('#bericht').textContent = tekst;
  const tel = f => d.diensten.reduce((s, x) => s + (f(x) || 0), 0);
  const som = tel(x => x.prijs), max = tel(x => x.tot || x.prijs), min = tel(x => x.duur);
  const open = d.diensten.some(x => x.prijs == null), vanaf = d.diensten.some(x => x.vanaf);
  $('#totaal').textContent = !d.diensten.length ? t('Nog geen behandeling gekozen', 'No treatment chosen yet')
    : [som && (vanaf || open ? t('Vanaf ', 'From ') + euro(som) : t('Samen ', 'Total ') + (max > som ? reeksPrijs(som, max) : euro(som))), min && t('ongeveer ', 'about ') + reeksDuur(min, tel(x => x.duurTot || x.duur)), open && t('prijs van de lak op aanvraag', 'polish price on request')].filter(Boolean).join(', ');
  $('#stuur-wa').href = 'https://wa.me/' + SALON.telefoon.replace('+', '') + '?text=' + encodeURIComponent(tekst);
  $('#stuur-ig').href = 'https://ig.me/m/' + SALON.instagram;
  if (d.diensten.length || d.wens) $('#fout').hidden = true;
}
form.addEventListener('input', bijwerken); form.addEventListener('change', bijwerken);
form.addEventListener('submit', e => e.preventDefault());
const compleet = e => {
  const d = lees(); if (d.diensten.length || d.wens) return true;
  e.preventDefault();
  $('#fout').textContent = t('Kies bij stap 1 een behandeling, of typ je vraag bij stap 2.', 'Choose a treatment in step 1, or type your question in step 2.'); $('#fout').hidden = false;
  return false;
};
$('#stuur-wa').addEventListener('click', compleet);
$('#stuur-ig').addEventListener('click', e => {
  if (!compleet(e)) return;
  const klaar = x => $('#ig-hulp').textContent = x;
  const mis = () => klaar(t('Kopiëren lukte niet. Selecteer de tekst hierboven en plak hem zelf in de chat.', 'Copying didn’t work. Select the text above and paste it into the chat yourself.'));
  try { navigator.clipboard.writeText(maakBericht(lees())).then(() => klaar(t('Je bericht is gekopieerd. Plak het in de chat op Instagram.', 'Your message is copied. Paste it into the Instagram chat.')), mis); } catch { mis(); }
});

/* ---------- pagina's ---------- */
const TITELS = { home: ['Nagelstudio Assen: gelnagels en nail art', 'Nail salon in Assen: gel nails and nail art'], diensten: ['Diensten en prijzen', 'Services and prices'], galerij: ['Galerij', 'Gallery'], blog: ['Blog', 'Blog'], over: ['Over Loredana', 'About Loredana'], contact: ['Afspraak maken', 'Book an appointment'],
  reviews: ['Reviews', 'Reviews'], regels: ['Huisregels en vragen', 'House rules and questions'], hygiene: ['Hygiëne en producten', 'Hygiene and products'] };
const omschrijving = $('meta[name=description]'), standaardTekst = omschrijving.content;
const kop = $('#kop');
let pagina = 'home';
// Eén video voor de kop van alle andere pagina's, met per pagina een ander begin
const kopfilm = $('#kopfilm'), BEGIN = { diensten: 0, galerij: 8.5, blog: 4, over: 5.5, contact: 2, artikel: 7, reviews: 3, regels: 6.5, hygiene: 1 };
function zetKopfilm() {
  const plek = pagina !== 'home' && $(`[data-page="${pagina}"] .wijn`); if (!plek) return;
  kopfilm.hidden = false;
  if (kopfilm.parentElement === plek) return;
  plek.prepend(kopfilm); const v = kopfilm.firstChild; v.currentTime = BEGIN[pagina]; if (!rustig && !v._stop) v.play().catch(() => {});
}
function toonPagina() {
  const h = location.hash.slice(1) || 'home';
  let titel = TITELS[h] && t(...TITELS[h]), kort = ''; pagina = h;
  const gevonden = h.startsWith('blog-') && BLOG.find(b => b.id === h.slice(5));
  const dienst = h.startsWith('dienst-') && SOORTEN.find(x => x.id === h.slice(7));
  if (gevonden) {
    const a = artikel(gevonden), plek = BLOG.indexOf(gevonden); pagina = 'artikel'; titel = a.titel; kort = a.intro;
    $('#artikel').innerHTML = `<header class="wijn"><div class="wrap"><div><p><a href="#blog">${t('Terug naar de blog', 'Back to the blog')}</a></p><h1>${a.titel}</h1><p>${a.intro}</p><p class="tijd">${a.tijd} ${t('minuten lezen', 'minute read')}</p></div>${foto(a.foto, werkNaam(werk(a.foto)), '')}</div></header>
      <div class="lees">${a.tekst}<p><a class="knop" href="#contact">${t('Afspraak maken', 'Book now')}</a></p></div>
      <section class="blos"><div class="wrap"><h2>${t('Lees ook', 'Read next')}</h2><div class="blogdrie">${[1, 2, 3].map(n => blogkaart(BLOG[(plek + n) % BLOG.length])).join('')}</div></div></section>`;
  } else if (dienst) {
    const x = soortVan(dienst), eerste = itemsVan(x)[0]; pagina = 'artikel'; titel = x.naam + ' in Assen'; kort = x.intro;
    $('#artikel').innerHTML = `<header class="wijn"><div class="wrap"><div><p><a href="#diensten">${t('Alle diensten', 'All services')}</a></p><h1>${x.naam}</h1><p>${x.intro}</p><p class="feiten"><b>${soortPrijs(x)}</b>${eerste.duur ? `<span>${t('ongeveer ', 'about ') + reeksDuur(eerste.duur, eerste.duurTot)}</span>` : ''}</p><a class="knop licht" href="#contact" data-kies="${eerste.id}">${t('Kies deze dienst', 'Choose this service')}</a></div>${foto(x.fotos[0], werkNaam(werk(x.fotos[0])), '')}</div></header>
      <section class="wit"><div class="wrap soortuitleg"><div><h2>${t('Wat is het?', 'What is it?')}</h2>${x.wat.map(p => `<p>${p}</p>`).join('')}<p class="weten"><b>${t('Goed om te weten', 'Good to know')}</b>${x.weten}</p></div>
        <div><h2>${t('Zo gaat het', 'How it goes')}</h2><ol class="stappen">${x.stappen.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div></div></section>
      <section class="blos"><div class="wrap"><h2>${x.kop || t('Werk uit de studio', 'Work from the studio')}</h2><div class="soortfotos${x.fotos.length === 6 ? ' drie' : ''}">${x.fotos.map(n => fotoknop(n, foto(n, ''), `data-in="${x.id}"`)).join('')}</div></div></section>
      <section class="wit"><div class="wrap prijsblok"><div><h2>${t('Prijs en tijd', 'Price and time')}</h2><p>${t('Kies een behandeling en hij staat klaar in je afspraakverzoek.', 'Choose a treatment and it is added to your booking request.')}</p></div><ul class="rijen">${itemsVan(x).map(i => prijsrij(i)).join('')}</ul></div></section>`;
  } else if (!titel) { pagina = 'home'; titel = t(...TITELS.home); }
  $$('[data-page]').forEach(p => p.hidden = p.dataset.page !== pagina);
  zetKopfilm();
  $$('#menu a').forEach(l => { const s = l.getAttribute('href').slice(1); (s === pagina || (s === 'blog' && gevonden) || (s === 'diensten' && dienst)) ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'); });
  document.title = titel + ' | Allure Studio';
  omschrijving.content = kort || t(standaardTekst, 'Gel nails, semi-permanent polish and nail art by Loredana in Assen. See prices and work, and request your appointment via WhatsApp or Instagram.');
  document.body.dataset.pagina = pagina;
}
// Naar beneden scrollen verbergt de kop, naar boven scrollen haalt hem terug
let vorigeY = 0;
const kopStand = () => {
  const y = Math.max(0, scrollY), einde = document.documentElement.scrollHeight - innerHeight;
  kop.classList.toggle('helder', y < 40);
  $('#vast').classList.toggle('toon', y > innerHeight * .6);
  if (y < 160 || kop.classList.contains('menu-open')) kop.classList.remove('weg');
  else if (Math.abs(y - vorigeY) < 6 || y >= einde) return; // trilling en doorveren onderaan niet meetellen
  else kop.classList.toggle('weg', y > vorigeY);
  vorigeY = y;
};
addEventListener('scroll', kopStand, { passive: true });
// Eigen schuifbalk: een smalle nagel rechts. Met de muis kun je hem slepen, of klikken waar je heen wilt.
const wortel = document.documentElement, rail = document.createElement('div'), RAND = 10;
rail.className = 'schuif'; rail.ariaHidden = 'true'; rail.innerHTML = '<i></i>';
document.body.append(rail); wortel.classList.add('eigen-balk');
const duim = rail.firstChild, ruimte = () => wortel.scrollHeight - innerHeight, baan = () => innerHeight - duim.offsetHeight - 2 * RAND;
const zetSchuif = () => {
  rail.hidden = ruimte() < 1;
  if (!rail.hidden) duim.style.translate = `0 ${RAND + baan() * Math.min(1, Math.max(0, scrollY / ruimte()))}px`;
};
let railTijd;
addEventListener('scroll', () => { zetSchuif(); rail.classList.add('toon'); clearTimeout(railTijd); railTijd = setTimeout(() => rail.classList.remove('toon'), 900); }, { passive: true });
addEventListener('resize', zetSchuif); new ResizeObserver(zetSchuif).observe(document.body);
const sleep = e => scrollTo({ top: (e.clientY - RAND - duim.offsetHeight / 2) / baan() * ruimte(), behavior: 'instant' });
rail.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); rail.setPointerCapture(e.pointerId); sleep(e); });
rail.addEventListener('pointermove', e => { if (rail.hasPointerCapture(e.pointerId)) sleep(e); });
addEventListener('hashchange', () => { toonPagina(); sluitMenu(); scrollTo(0, 0); kopStand(); $('#inhoud').focus({ preventScroll: true }); });

const menuknop = $('#menuknop'), menu = $('#menu');
const menuStand = o => { menu.classList.toggle('open', o); kop.classList.toggle('menu-open', o); menuknop.setAttribute('aria-expanded', o); menuknop.textContent = o ? t('Sluiten', 'Close') : 'Menu'; };
function sluitMenu() { menuStand(false); }
menuknop.addEventListener('click', () => menuStand(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) sluitMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') sluitMenu(); });
$('[data-skip]').addEventListener('click', e => { e.preventDefault(); $('#inhoud').focus(); });

function teken() {
  tekenVast(); tekenInhoud(); tekenMuur(); tekenForm(); bijwerken(); films.forEach(l => l()); toonPagina();
  menuStand(menu.classList.contains('open')); kopStand();
}
$$('[data-taal]').forEach(b => b.addEventListener('click', () => {
  taal = b.dataset.taal; try { localStorage.setItem('allure-taal', taal); } catch {}
  teken();
}));
teken();

// Adres en openingstijden in een vorm die Google begrijpt
const [straat, plaats] = SALON.adres.split(', '), gegevens = document.createElement('script');
gegevens.type = 'application/ld+json';
gegevens.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'NailSalon', name: 'Allure Studio', telephone: SALON.telefoon,
  address: { '@type': 'PostalAddress', streetAddress: straat, addressLocality: plaats, addressCountry: 'NL' },
  openingHoursSpecification: UREN.flatMap((u, d) => u ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: EN_DAGEN[d], opens: u[0], closes: u[1] }] : []),
  sameAs: ['https://www.instagram.com/' + SALON.instagram + '/', SALON.treatwell] });
document.head.append(gegevens);
}
