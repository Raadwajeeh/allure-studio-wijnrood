// Alle teksten en gegevens die je zelf kunt aanpassen staan in dit bestand.

const SALON = {
  telefoon: '+31684494842',            // gebruikt voor bellen en WhatsApp
  telefoonTekst: '06 8449 4842',
  instagram: 'allure_studionl',
  adres: 'Deelheugte 113, Assen',
  treatwell: 'https://widget.treatwell.nl/salon/allure-studio/',
  // Wettelijk verplicht op de site. Zodra je ze invult, staan ze in de voet.
  email: '',
  kvk: '',
  btw: '',
};

// Index = dag van de week, 0 = zondag
const UREN = [
  null,
  ['16:00', '22:00'],
  ['16:00', '22:00'],
  ['13:00', '20:00'],
  ['10:00', '22:00'],
  ['10:00', '22:00'],
  ['15:00', '21:00'],
];
const DAGEN = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];

// naam: tekst na een komma komt in de prijslijst op de tweede regel
// foto en punt: de nagelfoto naast de groep en welk deel je ervan ziet
// prijs: null = op aanvraag, vanaf: true = "vanaf"-prijs, duur in minuten
// tot en duurTot: de hoogste prijs en de langste duur, als die per klant verschillen
const DIENSTEN = [
  { groep: 'Nieuwe set', foto: 20, punt: '42% 60%', uitleg: 'Een complete set gelnagels, op je eigen lengte of verlengd. In elke kleur, met French, babyboom of glitter.',
    items: [
      { id: 'set-kort', naam: 'Gelnagels, nieuwe set', prijs: 40, tot: 45, duur: 95, duurTot: 105 },
      { id: 'set-lang', naam: 'Gelnagels met verlenging, nieuwe set', prijs: 45, tot: 55, duur: 120, duurTot: 135 },
    ] },
  { groep: 'Opvullen', foto: 12, punt: '62% 82%', uitleg: 'Na drie tot vier weken zie je uitgroei bij de nagelriem. Met opvullen is je set weer als nieuw.',
    items: [
      { id: 'opvullen-kort', naam: 'Gelnagels, opvullen', prijs: 30, duur: 75 },
      { id: 'opvullen-lang', naam: 'Gelnagels met verlenging, opvullen', prijs: 40, duur: 135 },
    ] },
  { groep: 'Lak en nail art', foto: 38, punt: '55% 45%', uitleg: 'Semi-permanente lak voor kleur die blijft zitten, en nail art van een subtiel glittertje tot een eigen ontwerp.',
    items: [
      { id: 'lak', naam: 'Semi-permanente nagellak', prijs: null, duur: null },
      { id: 'nailart', naam: 'Nail art', prijs: 6, vanaf: true, duur: 15 },
    ] },
  { groep: 'Herstel en verwijderen', foto: 4, punt: '30% 60%', uitleg: 'Een nagel gebroken, of toe aan een pauze? Laat het netjes doen, dan blijven je eigen nagels heel.',
    items: [
      { id: 'reparatie', naam: 'Reparatie, per nagel', prijs: 5, duur: 10 },
      { id: 'verwijderen', naam: 'Gelnagels verwijderen', prijs: 17, duur: 35 },
    ] },
];

const VORMEN = [
  { id: 'rond', naam: 'Rond', pad: 'M12 92V46C12 20 22 8 35 8s23 12 23 38v46c0 12-10 18-23 18S12 104 12 92Z' },
  { id: 'vierkant', naam: 'Vierkant', pad: 'M12 92V14c0-4 2-6 6-6h34c4 0 6 2 6 6v78c0 12-10 18-23 18S12 104 12 92Z' },
  { id: 'amandel', naam: 'Amandel', pad: 'M12 92V56C12 30 28 4 35 4s23 26 23 52v36c0 12-10 18-23 18S12 104 12 92Z' },
  { id: 'coffin', naam: 'Coffin', pad: 'M12 92V54L22 8c.6-3 2-4 5-4h16c3 0 4.4 1 5 4l10 46v38c0 12-10 18-23 18S12 104 12 92Z' },
];

const FILTERS = [['alles', 'Alles'], ['french', 'French'], ['rood', 'Rood'], ['art', 'Nail art'], ['naturel', 'Naturel'], ['glans', 'Glans en glitter']];
// [fotonummer, beschrijving, stijlen]
const WERK = [
  [1, 'Bordeauxrode set met sterren en steentjes', 'rood art'],
  [33, 'Parelmoer nagels bij een roos', 'glans naturel'],
  [44, 'Amandelvorm met witte French en glitterlijn', 'french'],
  [20, 'Dieprode coffin nagels', 'rood'],
  [12, 'Zachte French met parelglans', 'french glans'],
  [36, 'Rode cat-eye nagels met pareltjes', 'rood glans'],
  [7, 'Zwarte French met groene steentjes', 'french art'],
  [30, 'Melkwitte nagels met glitter bij een tulp', 'glans naturel'],
  [23, 'Bloesemtakjes op een amandelvorm', 'art'],
  [47, 'Rode wintermanicure met sneeuwvlokken', 'rood art'],
  [26, 'Lila parelglans op amandelvorm', 'glans naturel'],
  [38, 'Rood met French in rode glitter', 'rood french'],
  [14, 'Zomerset met blauwe bloemen en schelpen', 'art'],
  [24, 'Zachtroze nagels met foliedetail', 'naturel art'],
  [49, 'Klassiek rode amandelnagels', 'rood'],
  [32, 'Fijne witte French op lange amandelnagels', 'french'],
  [45, 'Babyboom met glitter en steentjes', 'glans naturel'],
  [34, 'French in rood met een hartje', 'french art'],
  [46, 'Naturel roze amandelnagels', 'naturel'],
  [35, 'Grijze cat-eye met strikjes', 'art glans'],
  [13, 'Korte melkroze nagels', 'naturel'],
  [28, 'French in groen met bloemen en goud', 'french art'],
  [50, 'Witte chromenagels', 'glans naturel'],
  [11, 'Roze nagels met rode bloemblaadjes', 'art'],
  [25, 'Strakke witte French, vierkant', 'french'],
  [48, 'Goudfolie en oranje French', 'art french'],
  [18, 'Glitterroze met witte French', 'french glans'],
  [27, 'Wit marmer met zilveren aders', 'art'],
  [22, 'Helderrode amandelnagels', 'rood'],
  [9, 'Witte French met goudlijn en steentjes', 'french art'],
  [42, 'Korte roze nagels met sneeuwvlokje', 'naturel art'],
  [17, 'Vrolijke visjes in vier kleuren', 'art'],
  [52, 'Perzikroze met glitter bij de nagelriem', 'glans'],
  [39, 'Wit en zwart met zilveren reliëf', 'art'],
  [31, 'Korte French in roze en wit', 'french'],
  [15, 'Fuchsia ombre met bloemen', 'art'],
  [4, 'Nude nagels met satijnglans', 'naturel glans'],
  [43, 'French in koper met sneeuwvlok', 'french art'],
  [51, 'Melkwit met bladgoud', 'naturel art'],
  [19, 'French in spiegelchrome met zon', 'french art'],
  [29, 'Naturel met kleurige bloemetjes', 'naturel art'],
  [37, 'Golven in zachte beigetinten', 'naturel art'],
  [21, 'Wit met gouden bloem en bladgoud', 'art'],
  [2, 'Kort en klassiek rood', 'rood'],
  [40, 'Kleurstalen met cat-eye glitter', 'glans'],
];

const nagel = v => `<svg viewBox="0 0 70 114" aria-hidden="true"><path d="${v.pad}"/></svg>`;

const BLOG = [
  { id: 'verschil', titel: 'Gellak, BIAB, gel of acryl: wat is het verschil?', foto: 40, tijd: 3,
    intro: 'Vier namen die vaak door elkaar worden gebruikt. Zo weet je wat je kiest.',
    tekst: `
<p>Alle vier zijn ze steviger dan gewone nagellak, omdat ze niet aan de lucht drogen maar uitharden. Het verschil zit in de dikte en in wat je ermee kunt.</p>
<h2>Gellak (semi-permanente nagellak)</h2>
<p>Een dunne basislaag, een kleurlaag en een toplaag, elk uitgehard onder een UV- of ledlamp. Gellak blijft meestal zo’n twee weken mooi. Goede keuze als je tevreden bent met je eigen lengte en vooral kleur wilt.</p>
<h2>BIAB</h2>
<p>De afkorting staat voor <i lang="en">builder in a bottle</i>. Het lijkt op gellak, maar de laag is dikker en dus steviger. Dat BIAB je nagels gezonder maakt, spreken dermatologen tegen: het is dezelfde soort stof.</p>
<h2>Gelnagels</h2>
<p>Een opgebouwde laag gel over je eigen nagel, met of zonder verlenging. Je kiest de vorm en de lengte. Na drie tot vier weken laat je ze opvullen.</p>
<h2>Acryl</h2>
<p>Een mengsel van vloeistof en poeder dat zonder lamp uithardt tot een harde laag. Stevig, maar het vraagt net als gel om regelmatig onderhoud.</p>
<h2>Wat kies je?</h2>
<ul><li>Alleen kleur op je eigen nagels: semi-permanente nagellak.</li><li>Extra lengte of een andere vorm: gelnagels met verlenging.</li><li>Je twijfelt: stuur een foto van je nagels mee, dan kijken we samen.</li></ul>
<p>BIAB en acryl staan niet op de prijslijst van Allure Studio. Je leest er meer over in de artikelen over <a href="#blog-biab">BIAB</a> en <a href="#blog-acryl">acryl</a>.</p>
<p class="bron">Bron: <a href="https://radar.avrotros.nl/artikel/acryl-biab-of-gellak-hoe-schadelijk-is-langhoudende-nagellak-voor-je-nagels-61874" target="_blank" rel="noopener">Radar, 21 september 2025</a></p>` },
  { id: 'vormen', titel: 'Welke nagelvorm past bij jou?', foto: 32, tijd: 2,
    intro: 'Rond, vierkant, amandel of coffin. De vorm bepaalt de helft van je look.',
    tekst: `
<p>Bij een nieuwe set kies je eerst de vorm en pas daarna de kleur. Kijk naar je handen, maar ook naar wat je de hele dag doet.</p>
<div class="vormen-uitleg">${VORMEN.map((v, i) => `<div>${nagel(v)}<h2>${v.naam}</h2><p>${[
      'De meest praktische vorm. Geen hoeken die blijven haken, dus fijn bij korte nagels en veel werken met je handen.',
      'Strak en grafisch, mooi met een witte French. Op korte, brede nagels kan vierkant de vinger korter laten lijken.',
      'Smal toelopend met een zachte punt. Maakt vingers optisch langer en heeft wat lengte nodig.',
      'Loopt smal toe en eindigt recht. Een opvallende vorm voor langere nagels, met veel ruimte voor nail art.'][i]}</p></div>`).join('')}</div>
<h2>Vuistregel</h2>
<p>Hoe langer en smaller de punt, hoe sneller een nagel breekt. Heb je een beroep waarbij je veel tilt, wast of typt, begin dan kort en rond. Langer kan altijd nog.</p>` },
  { id: 'verzorging', titel: 'Zo blijft je set langer mooi', foto: 4, tijd: 2,
    intro: 'Zes gewoontes die het verschil maken tussen twee en vier weken plezier.',
    tekst: `
<ul class="tips">
<li><b>Vet je nagelriemen in.</b> Elke avond een druppel nagelriemolie houdt de huid soepel en voorkomt velletjes.</li>
<li><b>Draag handschoenen bij schoonmaken.</b> Lang in heet water en schoonmaakmiddel is slecht voor de hechting.</li>
<li><b>Gebruik je nagels niet als gereedschap.</b> Blikjes en stickers open je met iets anders.</li>
<li><b>Vijl, knip niet.</b> Met een kniptang kan er een scheurtje in de gel ontstaan.</li>
<li><b>Pulk nooit.</b> Als je gel of lak lostrekt, neem je een laagje van je eigen nagel mee.</li>
<li><b>Plan je opvulafspraak op tijd.</b> Na drie tot vier weken verschuift het gewicht naar de punt en breekt een nagel sneller.</li>
</ul>
<h2>Toch een nagel gebroken?</h2>
<p>Plak hem niet vast met secondelijm. Vijl scherpe randjes glad en stuur een bericht. Een reparatie duurt ongeveer tien minuten.</p>` },
  { id: 'stijlen', titel: 'French, babyboom of cat-eye: stijlen uit de studio', foto: 9, tijd: 2,
    intro: 'Weet je wel wat je mooi vindt, maar niet hoe het heet? Dit zijn de namen.',
    tekst: `
<h2>French</h2><figure><img src="img/w25.webp" alt="Strakke witte French, vierkant" loading="lazy"></figure>
<p>Een zachtroze basis met een strak wit randje. Kan ook in kleur: zwart, rood of koper.</p>
<h2>Babyboom</h2><figure><img src="img/w45.webp" alt="Babyboom met glitter en steentjes" loading="lazy"></figure>
<p>De zachte variant van French. Roze loopt geleidelijk over in wit, zonder harde lijn. Uitgroei valt hierbij minder op.</p>
<h2>Cat-eye</h2><figure><img src="img/w36.webp" alt="Rode cat-eye nagels met pareltjes" loading="lazy"></figure>
<p>In de lak zitten magnetische deeltjes. Met een magneet ontstaat een lichtbaan die meebeweegt als je je hand draait.</p>
<h2>Chrome en parelglans</h2><figure><img src="img/w33.webp" alt="Parelmoer nagels bij een roos" loading="lazy"></figure>
<p>Een heel fijn poeder wordt over de toplaag gewreven. Het geeft een spiegel- of parelmoereffect.</p>` },
  { id: 'veilig', titel: 'Allergie voor gellak: waar let je op?', foto: 42, tijd: 3,
    intro: 'Niet iedereen krijgt er last van, maar het is goed om de signalen te kennen.',
    tekst: `
<p>Gellak, gel, BIAB en acryl bevatten acrylaten. De bekendste is HEMA. Komt onuitgeharde lak vaak op je huid, dan kun je een contactallergie ontwikkelen.</p>
<h2>Signalen</h2>
<p>Roodheid, zwelling, pijn of eczeem rond de nagels. Soms ook eczeem in het gezicht, of een nagel die loslaat. Laat je set dan verwijderen en ga naar je huisarts.</p>
<h2>Waarom het ertoe doet</h2>
<p>Acrylaten zitten ook in vullingen, kunstgebitten en protheses. Wie allergisch is, kan daar later op reageren.</p>
<h2>Zo verklein je de kans</h2>
<ul><li>Lak hoort op de nagel, niet op de nagelriem of de huid.</li><li>De lamp moet passen bij het product, zodat alles goed uithardt.</li><li>Gebruik producten uit Nederlandse of Europese winkels. De stof TPO is sinds 1 september 2025 verboden in de EU.</li><li>Zelf thuis lakken geeft meer kans op huidcontact.</li></ul>
<p><b>Heb je eerder gereageerd op gellak, een vulling of lijm?</b> Zet het in je bericht, dan bespreken we vooraf wat verstandig is.</p>
<p class="bron">Dit is geen medisch advies. Bronnen: <a href="https://radar.avrotros.nl/artikel/geen-kunstheup-door-gelnagels-zo-voorkom-je-de-kans-op-een-allergie-60910" target="_blank" rel="noopener">Radar, 1 oktober 2024</a> en <a href="https://radar.avrotros.nl/artikel/acryl-biab-of-gellak-hoe-schadelijk-is-langhoudende-nagellak-voor-je-nagels-61874" target="_blank" rel="noopener">Radar, 21 september 2025</a></p>` },
];

// Eén blok per dienst op de pagina Diensten. Klik opent #dienst-<id>.
// items: welke prijzen uit DIENSTEN erbij horen, fotos: nummers uit WERK (de eerste is de foto op het blok)
const SOORTEN = [
  { id: 'gelnagels', naam: 'Gelnagels', items: ['set-kort'], fotos: [46, 42, 30, 12, 13, 4, 50, 31],
    intro: 'Een stevige laag gel op je eigen nagels, in de vorm en kleur die jij kiest.',
    wat: ['Gelnagels zijn een opgebouwde laag gel over je eigen nagel. De gel wordt hard onder een lamp en maakt de nagel sterker. Je houdt je eigen lengte.', 'Daarna kies je de afwerking: een rustige kleur, French, babyboom, glitter of nail art.'],
    stappen: [['Overleg', 'Vorm, kleur en afwerking kiezen.'], ['Voorbereiden', 'Oude lak eraf, nagelriemen verzorgen, nagels in vorm vijlen, licht opruwen en ontvetten.'], ['Opbouwen', 'De gel gaat er in lagen op. Elke laag hardt uit onder de lamp.'], ['Vormen', 'De nagels gelijk en glad vijlen.'], ['Afwerken', 'Kleur of design, glanslaag en olie op de nagelriem.']],
    weten: 'Na drie tot vier weken laat je de set opvullen.' },
  { id: 'verlenging', naam: 'Gelnagels met verlenging', items: ['set-lang'], fotos: [44, 20, 32, 7, 26, 22, 27, 25],
    intro: 'Extra lengte in amandel, vierkant, coffin of rond.',
    wat: ['Bij een verlenging bouwt Loredana de nagel met gel verder op, voorbij je eigen nagelrand. Zo krijg je lengte die je eigen nagel nog niet heeft.', 'Hoe langer de nagel, hoe meer ruimte voor een design, en hoe voorzichtiger je ermee moet zijn.'],
    stappen: [['Overleg', 'Lengte en vorm kiezen die bij je handen en je werk passen.'], ['Voorbereiden', 'Nagelriemen verzorgen, nagels licht opruwen en ontvetten.'], ['Verlengen', 'De extra lengte wordt aangebracht en in vorm gezet.'], ['Opbouwen', 'Gel geeft de nagel stevigheid. Elke laag hardt uit onder de lamp.'], ['Afwerken', 'In vorm vijlen, kleur of design, glanslaag en nagelriemolie.']],
    weten: 'Eerste keer verlenging? Begin met een korte tot middellange nagel, dan wen je er sneller aan.' },
  { id: 'opvullen', naam: 'Opvullen', items: ['opvullen-kort', 'opvullen-lang'], fotos: [24, 38, 18, 33, 51, 9],
    intro: 'Je nagels groeien, je set groeit mee. Met opvullen is hij weer als nieuw.',
    wat: ['Na een paar weken zie je bij de nagelriem een strook eigen nagel. Bij het opvullen wordt die uitgroei bijgewerkt met nieuwe gel, zonder dat de hele set eraf hoeft.', 'Het is ook het moment om een andere kleur, vorm of nail art te kiezen.'],
    stappen: [['Controleren', 'Kijken of er gel loslaat of een nagel beschadigd is.'], ['Vijlen', 'De oude kleur eraf en de gel dunner maken bij de uitgroei.'], ['Voorbereiden', 'Nagelriemen verzorgen, nieuwe nagel licht opruwen en ontvetten.'], ['Opvullen', 'Nieuwe gel op de uitgroei, daarna uitharden en in vorm vijlen.'], ['Afwerken', 'Nieuwe kleur of design, glanslaag en nagelriemolie.']],
    weten: 'Plan het na drie tot vier weken. Wacht je langer, dan breekt een nagel sneller.' },
  { id: 'lak', naam: 'Semi-permanente nagellak', items: ['lak'], fotos: [49, 2, 47, 52, 11, 43],
    intro: 'Kleur die blijft glanzen, op je eigen nagels.',
    wat: ['Semi-permanente lak, ook wel gellak, is dunner dan gel. Hij hardt uit onder een lamp, dus je nagels zijn meteen droog.', 'De lak blijft meestal ongeveer twee weken mooi. Een goede keuze als je tevreden bent met je eigen lengte en vooral kleur wilt.'],
    stappen: [['Voorbereiden', 'Nagels in vorm vijlen, nagelriemen verzorgen en ontvetten.'], ['Basislaag', 'Een dunne laag voor de hechting, daarna uitharden onder de lamp.'], ['Kleur', 'Meestal twee dunne lagen, elk apart uitgehard.'], ['Afwerken', 'Glanslaag, uitharden en olie op de nagelriem.']],
    weten: 'Trek de lak er nooit zelf af. Er komt dan een laagje van je eigen nagel mee.' },
  { id: 'nailart', naam: 'Nail art', items: ['nailart'], fotos: [1, 14, 23, 28, 39, 15, 21, 17],
    intro: 'Van één klein steentje tot tien nagels met een eigen verhaal.',
    wat: ['Nail art is de versiering boven op je set of lak: bloemen, French in kleur, steentjes, folie, glitter of een patroon.', 'Je kunt het op één nagel laten doen of op allemaal. De prijs hangt af van het ontwerp en het aantal nagels.'],
    stappen: [['Inspiratie', 'Stuur een foto of kies iets uit de galerij.'], ['Ontwerp', 'Samen bepalen welke nagels een design krijgen en in welke kleuren.'], ['Aanbrengen', 'Tekenen, plakken of poederen op de uitgeharde kleur.'], ['Verzegelen', 'Een glanslaag beschermt het ontwerp.']],
    weten: 'Stuur je voorbeeld vooraf mee, dan is er genoeg tijd voor je ontwerp.' },
  { id: 'reparatie', naam: 'Reparatie', items: ['reparatie'], fotos: [29, 48, 34, 45], kop: 'Zo kan je set er weer uitzien',
    intro: 'Eén nagel gebroken? Dan hoeft niet de hele set opnieuw.',
    wat: ['Een gescheurde of gebroken gelnagel wordt los hersteld, in dezelfde vorm en lengte als de rest.', 'Laat er snel naar kijken. Onder losse gel kan vocht komen en een scheur wordt vaak groter.'],
    stappen: [['Bekijken', 'Is alleen de gel stuk of ook je eigen nagel?'], ['Weghalen', 'Losse gel wegvijlen en de nagel ontvetten.'], ['Opbouwen', 'Nieuwe gel aanbrengen en uitharden.'], ['Bijwerken', 'Vorm en kleur gelijk maken aan de andere nagels.']],
    weten: 'Is je eigen nagel diep gescheurd, pijnlijk of ontstoken? Laat dan eerst je huisarts kijken.' },
  { id: 'verwijderen', naam: 'Gelnagels verwijderen', items: ['verwijderen'], fotos: [13, 42, 4, 31], kop: 'Of kies daarna iets rustigs',
    intro: 'Toe aan een pauze? Laat de gel er netjes afhalen.',
    wat: ['De gel wordt voorzichtig dunner gemaakt en verwijderd, zodat je eigen nagel zo heel mogelijk blijft.', 'Zelf lostrekken of afpeuteren beschadigt de nagel. Er komt dan een laagje van je eigen nagel mee.'],
    stappen: [['Inkorten', 'Extra lengte gaat er eerst af.'], ['Verwijderen', 'De gel laag voor laag weghalen, zonder te trekken.'], ['Verzorgen', 'Je eigen nagels in vorm vijlen en glad maken.'], ['Voeden', 'Olie op de nagels en nagelriemen.']],
    weten: 'Je nagels kunnen daarna dunner aanvoelen. Smeer elke dag nagelriemolie en houd ze een tijdje kort.' },
];
