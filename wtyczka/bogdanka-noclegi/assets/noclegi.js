
(function () {
  var C = window.BNR_CFG || {};
  var IMG = C.img || '';
  var DISC = C.weekDiscount == null ? 30 : C.weekDiscount;
  var DINNER = C.dinner == null ? 45 : C.dinner;   // obiad: zł. za osobę za dzień (opcjonalnie)
  var SINGLE = C.single == null ? 175 : C.single;  // 1 osoba w pokoju 2-osobowym: zł. za dobę ze śniadaniem
  var PKGS = [
    { id: 'bn', name: 'Boże Narodzenie', meta: 'Pakiet 5 dni (4 noce)', url: 'https://bogdankabieszczady.pl/o/boze-narodzenie-w-bieszczadach/', a: '2026-12-23', d: '2026-12-27', img: IMG + '/img-9f4eb90f.jpg' },
    { id: 'syl', name: 'Sylwester w Bieszczadach', meta: 'Pakiet 4 dni (3 noce)', from: 533, fromTxt: 'od 533 zł / doba', note: 'Dla grup powyżej 10 osób możliwa negocjacja', url: 'https://bogdankabieszczady.pl/o/sylwester-bieszczady/', a: '2026-12-31', d: '2027-01-03', img: IMG + '/img-540c9c90.jpg' },
    { id: 'ferie', name: 'Ferie w Bieszczadach 2027', meta: 'Pobyt 3, 5 lub 7 dni', from: 492, url: 'https://bogdankabieszczady.pl/o/ferie-w-bieszczadach-2027/', a: '2027-01-18', d: '2027-02-28', img: 'https://bogdankabieszczady.pl/wp-content/uploads/2023/09/ferie-zimowe-2022.jpg' }
  ];
  var PKG_BODY = {
    bn: '<p>Święta w Bieszczadach: 5 dni (4 noce), 23–27.12.2026.</p><h4>W pakiecie</h4><ul><li>noclegi w pokojach, studiach lub apartamentach z kominkiem,</li><li>4 śniadania i 3 obiadokolacje,</li><li>uroczysta kolacja wigilijna,</li><li>poczęstunek regionalnymi nalewkami,</li><li>słodki bufet z kawą i herbatą,</li><li>mini SPA: sauna, jacuzzi, taras do relaksu, sala do jogi,</li><li>kulig z ogniskiem i grzańcem, wspólne ubieranie choinki.</li></ul>',
    syl: '<p>Sylwester w Bieszczadach: 4 dni (3 noce).</p><h4>W pakiecie</h4><ul><li>noclegi w pokojach, studiach lub apartamentach z kominkiem,</li><li>śniadania w formie bufetu szwedzkiego i obiadokolacje,</li><li>uroczysta kolacja sylwestrowa z toastem i zabawą z DJ-em do białego rana,</li><li>spotkanie z Bardem Bieszczadzkim,</li><li>mini SPA: sauna, jacuzzi, taras do relaksu.</li></ul><p>Kulig z pochodniami – opcja dodatkowo płatna.</p>',
    ferie: '<p>Termin od 18 stycznia do 28 lutego 2027 r. – przyjazd w wybranym dniu, pobyt 3, 5 lub 7 dni. Wyciąg narciarski 300 m od obiektu.</p><h4>Pakiet obejmuje</h4><ul><li>nocleg w pokojach z łazienkami 2, 3, 4, 5-osobowymi,</li><li>śniadanie w formie bufetu szwedzkiego,</li><li>obiadokolację dwudaniową z napojem.</li></ul><h4>Na miejscu</h4><ul><li>sala zabaw i gier przy kawiarence, stół do ping-ponga, kącik zabaw dla dzieci,</li><li>plac na ognisko, kawiarenka z domowymi ciastami.</li></ul><p>Za dodatkową opłatą możliwość zorganizowania kuligu z ogniskiem.</p>'
  };
  /* Ceny pakietów (za osobę, za cały pakiet). Nadpisuje je konfiguracja z panelu WordPress. */
  var PKG_PRICES = {
    bn: { groups: [['Dorośli', 2199], ['Dzieci 10–18 lat', 1699], ['Dzieci 4–10 lat', 999], ['Dzieci do 4 lat', 0]] },
    syl: { groups: [['Dorośli', 1789], ['Dzieci 10–18 lat', 1289], ['Dzieci 4–10 lat', 990], ['Dzieci do 4 lat', 0]] },
    ferie: { variants: [
      { nights: 2, label: 'Pobyt 3-dniowy', groups: [['Dorośli', 753], ['Dzieci 11–16 lat', 654], ['Dzieci 5–10 lat', 492], ['Dzieci do 4 lat', 0]] },
      { nights: 4, label: 'Pobyt 5-dniowy', groups: [['Dorośli', 1095], ['Dzieci 11–16 lat', 945], ['Dzieci 5–10 lat', 695], ['Dzieci do 4 lat', 0]] },
      { nights: 6, label: 'Pobyt 7-dniowy', groups: [['Dorośli', 1351], ['Dzieci 11–16 lat', 1162], ['Dzieci 5–10 lat', 840], ['Dzieci do 4 lat', 0]] }
    ] }
  };
  if (C.pkgPrices) Object.keys(C.pkgPrices).forEach(function (k) { PKG_PRICES[k] = C.pkgPrices[k]; });
  if (PKG_PRICES.syl && PKG_PRICES.syl.groups) PKG_PRICES.syl.groups = PKG_PRICES.syl.groups.filter(function (g) { return !/^Dzieci/i.test(g[0]); });
  PKGS.forEach(function (p) { p.body = PKG_BODY[p.id] || ''; if (PKG_PRICES[p.id] && PKG_PRICES[p.id].variants) p.flex = true; });
  if (C.pkgDates) PKGS.forEach(function (p) { var x = C.pkgDates[p.id]; if (x) { p.a = x.a; p.d = x.d; } });
  PKGS = PKGS.filter(function (p) { return p.id !== 'bn'; });
  PKGS.push({ id: 'grupy', group: true, name: 'Dla grup', meta: 'Integracja · Zielona szkoła · Wyjazd firmowy · Konferencje', note: 'Grupy do 135 osób', url: 'https://bogdankabieszczady.pl/o/bogdanka-bieszczady-karczma-spa-noclegi-pakiet/', img: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-29-at-07.54.55-1.jpeg', body: '<p>Noclegi dla grup do 135 osób z wyżywieniem – wyjazdy integracyjne, zielone szkoły i wyjazdy zorganizowane. Podajesz liczbę osób i termin, a my dopasowujemy resztę.</p><h4>Na miejscu</h4><ul><li>135 miejsc noclegowych,</li><li>sala na spotkania i integracje do 200 osób,</li><li>wyżywienie z regionalnej karczmy: śniadanie, obiad i kolacja dopasowane do grupy i harmonogramu, także diety specjalne,</li><li>ognisko i grill.</li></ul><h4>Atrakcje (za dopłatą)</h4><ul><li>wycieczki górskie z przewodnikiem,</li><li>spływ pontonowy, paintball, gra terenowa, survival,</li><li>wycieczki autokarowe, Kolejka Leśna, Solina,</li><li>wieczór z Bardem Bieszczadzkim, pieczony prosiak.</li></ul><p>Ceny ustalamy indywidualnie. Minimalny pobyt dla grup: 3 noce.</p><p><a href="https://bogdankabieszczady.pl/noclegi-dla-grup/">Noclegi dla grup – pełna oferta</a></p>' });
  if (C.pkgFrom) PKGS.forEach(function (p) { if (C.pkgFrom[p.id]) p.fromTxt = C.pkgFrom[p.id]; });
  function fromHtml(p) { return p.fromTxt ? esc(p.fromTxt) : 'od ' + zl(p.from); }
  if (C.hide) PKGS = PKGS.filter(function (p) { return C.hide.indexOf(p.id) < 0; });
  var ROOM_IMG = { 808: 'room808-71adcac3.jpg', 809: 'room809-c4d23461.jpg', 810: 'room810-6d178b86.jpg', 811: 'room811-ed0f3a85.jpg', 812: 'room812-d39374e1.jpg', 814: 'room814-b97d45e5.jpg', 815: 'room815-8a3c3ac6.jpg' };
  var ROOM_PHOTO = { 809: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoj-dwojka2.jpeg', 810: 'https://bogdankabieszczady.pl/wp-content/uploads/2022/11/bogdanka-pokoje-04.jpg', 815: 'https://bogdankabieszczady.pl/wp-content/uploads/2023/04/WhatsApp-Image-2023-04-20-at-07.03.57.jpeg', 813: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/10/9ee329cf-d7d4-451e-9a6c-627d5459e224.jpeg' };
  function photoUrl(r) { return ROOM_PHOTO[r.id] || (ROOM_IMG[r.id] ? IMG + '/' + ROOM_IMG[r.id] : ''); }
  function photoAttr(r) { var u = photoUrl(r); return u ? ' has-img" style="background-image:url(\'' + u + '\')' : ''; }
  var ROOMS = [
    { id: 809, type: 'pokoj', name: 'Pokój 2-osobowy (z balkonem)', cap: 2, price: 350, count: 20, avail: 12 },
    { id: 810, type: 'pokoj', name: 'Pokój 3-osobowy (z balkonem)', cap: 3, price: 470, count: 14, avail: 8 },
    { id: 811, type: 'pokoj', name: 'Pokój 4-osobowy', cap: 4, price: 555, count: 10, avail: 6 },
    { id: 812, type: 'pokoj', name: 'Pokój 2-osobowy (z balkonem)', cap: 2, price: 350, count: 8, avail: 5 },
    { id: 813, type: 'studio', name: 'Pokój studio 4-osobowy', cap: 4, price: 590, count: 5, avail: 3 },
    { id: 814, type: 'studio', name: 'Pokój studio 5-osobowy', cap: 5, price: 685, count: 4, avail: 2 },
    { id: 815, type: 'apartament', name: 'Apartament (z kominkiem i balkonem)', cap: null, price: 600, count: 3, avail: 1 }
  ];
  ROOMS = ROOMS.filter(function (r) { return [809, 812, 810, 815].indexOf(r.id) >= 0; });
  var ROOM_GALLERY = {
    812: [
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/widok-na-balkon-wejscie-do-pokoju-scaled.jpg', alt: 'Pokój 2-osobowy z balkonem – dwa pojedyncze łóżka i wyjście na balkon' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/wejscie-do-pokoju--scaled.jpg', alt: 'Pokój 2-osobowy z balkonem – fotele, biurko z telewizorem i okno balkonowe' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/ppkoje-kalnica-nocleg-stolik-tv-scaled.jpg', alt: 'Pokój 2-osobowy z balkonem – biurko z telewizorem i dwa fotele' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoje-kalnica-lustro-scaled.jpg', alt: 'Pokój 2-osobowy z balkonem – biurko z lustrem i telewizorem' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/prysznikBez-nazwy.jpg', alt: 'Łazienka w pokoju – kabina prysznicowa i WC' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/umywalka-smietnik0Bez-nazwy.jpg', alt: 'Łazienka w pokoju – umywalka z lustrem i ręczniki' }
    ]
  };
  ROOM_GALLERY[810] = [
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoj-trojka-kalnicaBez-nazwy-scaled.jpg', alt: 'Pokój 3-osobowy z balkonem – trzy pojedyncze łóżka' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/wypoczynek-szafaBez-nazwy-scaled.jpg', alt: 'Pokój 3-osobowy z balkonem – łóżka, szafa i biurko z telewizorem' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoj-wypoczynek-scaled.jpg', alt: 'Pokój 3-osobowy z balkonem – łóżka, szafa i dwa fotele' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/lazienka-trojkaBez-nazwy.jpg', alt: 'Łazienka w pokoju – umywalka, lustro i WC' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/lazienka-inna.jpg', alt: 'Łazienka w pokoju – umywalka z lustrem' }
  ];
  ROOM_PHOTO[812] = ROOM_GALLERY[812][0].src;
  ROOM_PHOTO[810] = ROOM_GALLERY[810][0].src;
  ROOM_GALLERY[809] = [
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoj-dwa-lozkaBez-nazwy.jpg', alt: 'Pokój 2-osobowy z balkonem – dwa pojedyncze łóżka z szafkami nocnymi' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/pokoj-srtolik.jpg', alt: 'Pokój 2-osobowy z balkonem – fotele, biurko i wyjście na balkon' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/lazienka-trojkaBez-nazwy.jpg', alt: 'Łazienka w pokoju – umywalka, lustro i WC' }
  ];
  ROOM_GALLERY[809].unshift({ src: IMG + '/room809-balkon.jpg', alt: 'Pokój 2-osobowy z balkonem – dwa pojedyncze łóżka przy oknie' });
  ROOM_PHOTO[809] = ROOM_GALLERY[809][0].src;
  ROOM_GALLERY[815] = [
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/lozko-apartament.jpg', alt: 'Apartament z kominkiem – sypialnia z podwójnym łóżkiem' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/apartamentBez-nazwy.jpg', alt: 'Apartament z kominkiem – salon z sofą, fotelami i telewizorem' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/kominek-2.jpg', alt: 'Apartament – kominek w salonie' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/widok-na-drugi-ppkoj.jpg', alt: 'Apartament – salon z widokiem na sypialnię' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/lozko-2.jpg', alt: 'Apartament – podwójne łóżko w sypialni' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/apartament-lustro.jpg', alt: 'Apartament – sypialnia odbita w lustrze' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/apartament.jpg', alt: 'Apartament – kącik wypoczynkowy w salonie' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/balkon.jpg', alt: 'Apartament – fotel i wyjście na balkon z widokiem na góry' }
  ];
  ROOM_PHOTO[815] = ROOM_GALLERY[815][0].src;
  var ROOM_EXTRA = [
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/SNIADANIA.jpg', alt: 'Kącik kawowy w Bogdance' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/KARCZMA-SNIADANIA.jpg', alt: 'Śniadanie – bufet w karczmie Bogdanka' },
      { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/okolica4.jpg', alt: 'Okolica Bogdanki zimą' }
  ];
  [809, 812, 810, 815].forEach(function (id) { ROOM_GALLERY[id] = ROOM_GALLERY[id].concat(ROOM_EXTRA); });
  function galAttr(r) { var g = ROOM_GALLERY[r.id]; return g ? ' data-roomgal="' + r.id + '" role="button" tabindex="0" aria-label="Zobacz zdjęcia: ' + r.name + '" style="cursor:pointer"' : ''; }
  function galBadge(r) { var g = ROOM_GALLERY[r.id]; return g ? '<span class="gal-badge">' + g.length + ' zdjęć</span>' : ''; }
  var TEL = C.phone || '+48 797 797 097';
  var TODAY = (function () { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); })();
  var GALLERY = [
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/ZIMA.jpg', alt: 'Bogdanka zimą' },
    { src: IMG + '/img-5a80f586.jpg', alt: 'Taras i budynek' },
    { src: IMG + '/img-33766232.jpg', alt: 'Kawa z widokiem na budynek' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/KAERCZMA.jpg', alt: 'Śniadanie – bufet' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/KARCZMA-SNIADANIA.jpg', alt: 'Śniadanie – bufet' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/558298148_1639113640674428_4693028872214770334_nSNIANIA.jpg', alt: 'Śniadanie – bufet' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/09/asdadasdasdasdasdad550360616_1624674388785020_638587653668771013_n.jpg', alt: 'Śniadanie' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/09/aaaaaaa759699040_1908559403729849_4254534955777191408_n.jpg', alt: 'Pieczywo' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/07/Basasasasez-nazwy.jpg', alt: 'Pieczywo na śniadanie' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/SNIADANIA.jpg', alt: 'Kącik kawowy' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/SNIADANIA-WYBORNE.jpg', alt: 'Ciepłe śniadanie' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/11/PYSZNOSCI.jpg', alt: 'Desery i przekąski' },
    { src: IMG + '/img-57075c66.jpg', alt: 'Bufet w karczmie' },
    { src: IMG + '/img-13ff6640.jpg', alt: 'Śniadanie w formie bufetu' },
    { src: IMG + '/img-f4f70e0d.jpg', alt: 'Przekąski' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/watrobka.jpg', alt: 'Obiad' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/wyzywienie.jpg', alt: 'Obiad' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/jedzenie-scaled.jpg', alt: 'Obiad' },
    { src: IMG + '/img-a58a1c54.jpg', alt: 'Dania z karczmy' },
    { src: IMG + '/img-b4160eea.jpg', alt: 'Sauna' },
    { src: IMG + '/img-cad1fcb0.jpg', alt: 'Sala restauracyjna' },
    { src: IMG + '/img-cbd9be19.jpg', alt: 'Bar w karczmie' },
    { src: IMG + '/img-e48d2fc0.jpg', alt: 'Kominek' },
    { src: IMG + '/img-6a209675.jpg', alt: 'Kominek w karczmie' },
    { src: IMG + '/img-f2e0af82.jpg', alt: 'Sala przygotowana na przyjęcie' },
    { src: 'https://bogdankabieszczady.pl/wp-content/uploads/2026/12/okolica4.jpg', alt: 'Okolica zimą' }
  ];
  // Strzałka w kółku jak w przycisku „Sprawdź ofertę” na stronie
  var ARROW = '';
  var filters = [];
  // Wieloosobowe = pokoje dla 3 i więcej osób
  function matches(r) {
    if (!filters.length) return true;
    return filters.some(function (f) { return f === 'multi' ? (r.cap && r.cap >= 3) : r.type === f; });
  }
  // Wolne pokoje na górze, zajęte niżej (kolejność w grupach bez zmian)
  function freeFirst(list) {
    return list.filter(function (r) { return freeForStay(r.id); }).concat(list.filter(function (r) { return !freeForStay(r.id); }));
  }
  // Kolejność: wolne; najpierw pokoje mieszczące wszystkich (od najmniejszego pasującego), potem bez podanej liczby osób, na końcu za małe
  function fitRank(r) {
    var g = state.guests;
    if (!r.cap) return 1000;
    if (r.cap >= g) return r.cap - g;
    return 2000 + (g - r.cap);
  }
  function bestOrder(list) {
    return list.slice().sort(function (a, b) {
      var fa = freeForStay(a.id) ? 0 : 1, fb = freeForStay(b.id) ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return fitRank(a) - fitRank(b);
    });
  }
  // Gdy żaden wolny pokój nie mieści wszystkich gości: zestaw największych wolnych pokoi
  var lastCombo = null;
  function suggestCombo(list) {
    var g = state.guests;
    var free = list.filter(function (r) { return r.cap && freeForStay(r.id); });
    if (!free.length || free.some(function (r) { return r.cap >= g; })) return null;
    free.sort(function (a, b) { return b.cap - a.cap; });
    var pick = [], sum = 0;
    for (var i = 0; i < free.length && sum < g; i++) { pick.push(free[i]); sum += free[i].cap; }
    if (sum < g || pick.length < 2) return null;
    var priced = pick.every(function (r) { return r.price; });
    return { id: 'combo', type: 'combo', rooms: pick, cap: sum,
      name: pick.map(function (r) { return r.name; }).join(' + '),
      price: priced ? pick.reduce(function (t, r) { return t + r.price; }, 0) : null };
  }
  function comboCard(c, n) {
    return '<article class="room combo">' +
      '<div class="room-body"><span class="combo-tag">Proponowany zestaw dla ' + state.guests + ' ' + plural(state.guests, 'osoby', 'osób', 'osób') + '</span>' +
      '<h3>' + c.rooms.length + ' ' + plural(c.rooms.length, 'pokój', 'pokoje', 'pokoi') + '</h3>' +
      '<ul class="combo-list">' + c.rooms.map(function (r) { return '<li>' + r.name + ' <small>' + capTxt(r) + '</small></li>'; }).join('') + '</ul>' +
      '<div class="price"><div>' + (c.price ? '<b class="num">' + zl(c.price * n) + '</b><br><span class="num">' + zl(c.price) + ' / doba · ' + n + ' ' + plural(n, 'noc', 'noce', 'nocy') + '<br>' + boardNote() + '</span>'
        : '<b class="na">Cenę potwierdzi recepcja</b><br><span>' + boardNote() + '</span>') + '</div></div>' +
      '<div class="room-actions"><button type="button" class="btn accent" data-book="combo">Zarezerwuj zestaw' + ARROW + '</button></div></div></article>';
  }
  function emptyFilters() {
    return '<div class="room"><div class="room-body"><h3>Brak pokoi dla wybranych filtrów</h3>' +
      '<p>Zaznacz inny rodzaj albo wyczyść filtry.</p><button type="button" class="btn ghost" id="clearFilters">Wyczyść filtry</button></div></div>';
  }
  function capTxt(r) { return r.cap ? 'do ' + r.cap + ' ' + plural(r.cap, 'osoby', 'osób', 'osób') : 'liczba osób w formularzu'; }
  function feats(r) { return '<ul class="feats">' + (r.id === 815 ? '<li>Salon z kominkiem</li><li>Sypialnia</li><li>Balkon</li>' : '') + '<li>Prywatna łazienka</li><li>TV</li><li>Ręczniki</li><li>Kosmetyki jednorazowe</li><li>Lodówka</li><li>Możliwa dostawka</li></ul>'; }
  function guestsLabel() {
    var a = state.adults + ' ' + (state.adults === 1 ? 'dorosły' : 'dorosłych');
    if (!state.children) return a;
    return a + ', ' + state.children + ' ' + (state.children === 1 ? 'dziecko' : 'dzieci');
  }
  function setGuests(a, k) { state.adults = a; state.children = k; state.guests = a + k; }
  function selOpts(from, to, val) { var h = ''; for (var i = from; i <= to; i++) h += '<option value="' + i + '"' + (i === val ? ' selected' : '') + '>' + i + '</option>'; return h; }
  function small(r) { return r.cap && r.cap < state.guests ? '<p class="note soft">Dla ' + state.guests + ' ' + plural(state.guests, 'osoby', 'osób', 'osób') + ' dodasz w formularzu kolejny pokój.</p>' : ''; }
  var state = { arrival: '', departure: '', adults: 2, children: 0, guests: 2, board: 'BB', pkg: null, open: {}, calMonth: {} };

  var $ = function (id) { return document.getElementById(id); };
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function weekNights(a, d) { var c = 0; if (!DISC || !a || !d) return 0; for (var x = parse(a); x < parse(d); x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1)) { var g = x.getDay(); if (g >= 1 && g <= 3) c++; } return c; }
  function rp(r) { return r && r.price ? (state.guests === 1 && r.cap === 2 ? SINGLE : r.price) : null; }
  function stayPrice(price, board) { var n = nights(), w = weekNights(state.arrival, state.departure); var full = price * n, save = Math.round(price * w * DISC / 100), dinner = (board || state.board) === 'HB' ? DINNER * state.guests * n : 0; return { full: full + dinner, save: save, total: full - save + dinner, dinner: dinner, w: w }; }
  function priceHtml(price, n) {
    var p = stayPrice(price);
    return '<b class="num">' + zl(p.total) + '</b><br><span class="num">' + n + ' ' + plural(n, 'noc', 'noce', 'nocy') + ' · ' + (state.board === 'HB' ? 'śniadanie + obiad' : 'śniadanie wliczone w cenę') +
      (p.save ? '<br>w tym rabat −' + zl(p.save) + ' (pon–czw)' : '') + '</span>';
  }
  function nights() { if (!state.arrival || !state.departure) return 0; return Math.round((parse(state.departure) - parse(state.arrival)) / 864e5); }
  function fmt(s) { return parse(s).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }); }
  function zl(n) { return n.toLocaleString('pl-PL') + ' zł.'; }
  function plural(n, one, few, many) { if (n === 1) return one; var t = n % 10, h = n % 100; return (t >= 2 && t <= 4 && (h < 12 || h > 14)) ? few : many; }
  // Deterministyczne „zajęte” dni na potrzeby prototypu
  function within(d, a, b) { return d >= parse(a) && d < parse(b); }
  function busy(roomId, d) {
    if (within(d, '2026-11-27', '2026-11-30')) return roomId === 810;
    if (within(d, '2026-12-23', '2026-12-28')) return false;
    if (within(d, '2026-12-30', '2027-01-03')) return roomId === 808;
    return ((d.getDate() * 3 + d.getMonth() * 5 + roomId) % 10) < 2;
  }
  // Oferta testowa: 70 pokoi w obiekcie, 40 wolnych w wybranym terminie
  function roomById(id) { return ROOMS.filter(function (r) { return r.id === id; })[0]; }
  function freeCount(r) { return state.arrival && state.departure ? r.avail : r.count; }
  function roomsSummary() {
    return '<p class="rooms-sum">Pokoje możemy dopasować do Twoich potrzeb – <a href="tel:+48797797097">zadzwoń</a> lub <a href="mailto:rezerwacje@bogdankabieszczady.pl">napisz</a>.</p>';
    var all = 0, free = 0;
    ROOMS.forEach(function (r) { all += r.count; free += r.avail; });
    return '<p class="rooms-sum"><b class="num">' + all + '</b> pokoi w obiekcie' + (state.arrival && state.departure ? ' · <b class="num">' + free + '</b> dostępnych w tym terminie' : '') + '</p>';
  }
  function freeForStay(roomId) {
    return true;
    if (roomId === 'combo') return true;
    if (roomById(roomId)) return freeCount(roomById(roomId)) > 0;
    if (!state.arrival || !state.departure) return true;
    for (var d = parse(state.arrival); d < parse(state.departure); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
      if (busy(roomId, d)) return false;
    }
    return true;
  }

  function renderPkgs() {
    $('pkgRail').innerHTML = PKGS.map(function (p) {
      return '<article class="pkg">' +
        '<img src="' + p.img + '" alt="" loading="lazy">' +
        '<div><h3>' + p.name + '</h3><span class="meta num">' + (p.group ? p.meta : fmt(p.a) + ' – ' + fmt(p.d) + ' · ' + p.meta) + '</span>' +
        (p.from || p.fromTxt ? '<span class="pkg-from num">' + fromHtml(p) + '</span>' : '') + (p.note ? '<span class="pkg-note">' + p.note + '</span>' : '') +
        '<div class="pkg-actions"><button type="button" class="btn accent" data-book-pkg="' + p.id + '">' + (p.group ? 'Wyślij zapytanie' : 'Zarezerwuj') + ARROW + '</button>' +
        '<button type="button" class="link-btn" data-details="' + p.id + '">Szczegóły</button></div></div></article>';
    }).join('');
  }

  function renderSearch() {
    $('resetSearch').hidden = !(state.arrival || state.departure || state.adults !== 2 || state.children || state.board !== 'BB' || filters.length);
    setDateBtn($('arrival'), state.arrival);
    setDateBtn($('departure'), state.departure);
    $('adultsSel').value = state.adults; $('kidsSel').value = state.children;
    var n = nights();
    $('dockDates').textContent = n > 0 ? fmt(state.arrival) + ' – ' + fmt(state.departure) : 'Wybierz termin';
    $('dockGuests').textContent = n > 0 ? n + ' ' + plural(n, 'noc', 'noce', 'nocy') + ' · ' + guestsLabel() : '';
  }

  function validate() {
    var hint = $('searchHint'); hint.className = 'hint';
    var n = nights();
    if (!state.arrival || !state.departure) { hint.textContent = 'Wybierz datę przyjazdu i wyjazdu.'; hint.className = 'hint err'; return false; }
    if (n < 1) { hint.textContent = 'Data wyjazdu musi być po dacie przyjazdu.'; hint.className = 'hint err'; return false; }
    if (n > 18) { hint.textContent = 'Online można zarezerwować do 18 nocy. Na dłuższy pobyt zadzwoń do recepcji.'; hint.className = 'hint err'; return false; }
    hint.textContent = '';
    return true;
  }

  function calHtml(r) {
    var base = state.calMonth[r.id] || (state.arrival ? parse(state.arrival) : TODAY);
    var y = base.getFullYear(), m = base.getMonth();
    var first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    var a = state.arrival ? parse(state.arrival) : null, dd = state.departure ? parse(state.departure) : null;
    var cells = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(function (x) { return '<span class="dow">' + x + '</span>'; });
    for (var i = 0; i < lead; i++) cells.push('<span></span>');
    for (var day = 1; day <= days; day++) {
      var d = new Date(y, m, day), cls = 'day num';
      if (d < TODAY) cls += ' past'; else cls += busy(r.id, d) ? ' busy' : ' free';
      if (a && dd && d >= a && d < dd) cls += ' sel';
      cells.push('<span class="' + cls + '">' + day + '</span>');
    }
    var title = first.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });
    return '<div class="cal" data-plugin="[ra-calendar-single rid=&quot;' + r.id + '&quot;]">' +
      '<div class="cal-head"><button type="button" data-cal="' + r.id + '" data-step="-1" aria-label="Poprzedni miesiąc"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>' +
      '<span>' + title.charAt(0).toUpperCase() + title.slice(1) + '</span>' +
      '<button type="button" data-cal="' + r.id + '" data-step="1" aria-label="Następny miesiąc"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div>' +
      '<div class="grid7">' + cells.join('') + '</div>' +
      '<div class="legend"><span><i style="background:var(--free-bg);outline:1px solid var(--free)"></i>wolne</span><span><i style="background:var(--busy-bg);outline:1px solid var(--busy)"></i>zajęte</span><span><i style="outline:2px solid var(--forest)"></i>Twój pobyt</span></div></div>';
  }

  function renderRooms() {
    var n = nights();
    var fit = ROOMS.filter(matches).filter(function (r) { return state.guests === 1 ? r.cap === 2 : (!r.cap || r.cap >= state.guests); }); // 1 osoba: dwójka; więcej osób: pokoje od tej liczby osób
    if (!state.arrival || !state.departure) { renderRoomsNoDates(fit); return; }
    fit = bestOrder(fit);
    if (!fit.length) { $('rooms').innerHTML = emptyFilters(); return; }
    lastCombo = suggestCombo(fit);
    $('rooms').innerHTML = roomsSummary() + (lastCombo ? comboCard(lastCombo, n) : '') + fit.map(function (r) {
      var ok = freeForStay(r.id);
      return '<article class="room' + (ok ? '' : ' off') + '">' +
        '<div class="photo' + photoAttr(r) + '"' + galAttr(r) + '>' + galBadge(r) + (DISC ? '<span class="promo-tag">−' + DISC + '% pon–czw</span>' : '') + (photoUrl(r) ? '' : 'Zdjęcie pokoju') + '</div>' +
        '<div class="room-body"><h3>' + r.name + '</h3>' +
        feats(r) +
        '<div class="price"><div>' + (rp(r) ? priceHtml(rp(r), n)
          : '<b class="na">Cenę potwierdzi recepcja</b><br><span>' + boardNote() + '</span>') + '</div></div>' + small(r) +
        (ok ? '' : '<p class="note">Brak wolnych pokoi tego typu w tym terminie. Wybierz inne daty.</p>') +
        '<div class="room-actions">' +
        '<button type="button" class="btn accent" data-book="' + r.id + '"' + (ok ? '' : ' disabled style="opacity:.5;cursor:not-allowed"') + ' data-plugin="#ra-reservation-form&amp;roomId=' + r.id + '">Zarezerwuj' + ARROW + '</button></div></div>' +
        '</article>';
    }).join('');
  }

  function renderRoomsNoDates(fit) {
    fit = bestOrder(fit);
    if (!fit.length) { $('rooms').innerHTML = emptyFilters(); return; }
    $('rooms').innerHTML = roomsSummary() + fit.map(function (r) {
      return '<article class="room">' +
        '<div class="photo' + photoAttr(r) + '"' + galAttr(r) + '>' + galBadge(r) + (DISC ? '<span class="promo-tag">−' + DISC + '% pon–czw</span>' : '') + (photoUrl(r) ? '' : 'Zdjęcie pokoju') + '</div>' +
        '<div class="room-body"><h3>' + r.name + '</h3>' +
        feats(r) +
        '<div class="price"><div>' + (rp(r) ? '<b class="num">' + zl(rp(r) + (state.board === 'HB' ? DINNER * state.guests : 0)) + ' <span class="per">/ doba</span></b><br><span>' + boardNote() + '</span>' : '<b>Cenę potwierdzi recepcja</b><br><span>zależy od terminu<br>' + boardNote() + '</span>') + '</div></div>' +
        '<div class="room-actions">' +
        '<button type="button" class="btn accent" data-pickdates="' + r.id + '">Rezerwuj' + ARROW + '</button></div></div>' +
        '</article>';
    }).join('');
  }
  function setBoard(v) {
    state.board = v;
    document.querySelectorAll('input[name=boardSel]').forEach(function (r) { r.checked = r.value === v; });
  }
  document.querySelectorAll('input[name=boardSel]').forEach(function (r) { r.onchange = function () { setBoard(r.value); refresh(); }; });
  function boardNote() { return '<small class="board-note">' + (state.board === 'HB' ? 'śniadanie + obiad (obiad ' + DINNER + ' zł. / os. / dzień)' : 'śniadanie wliczone w cenę') + '</small>'; }
  function resetSearch() {
    closeDp();
    state.arrival = ''; state.departure = ''; setGuests(2, 0); setBoard('BB'); state.pkg = null; state.open = {}; state.calMonth = {};
    refresh();
    showTab('Pakiety');
    $('searchForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function pickDates() {
    $('searchForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    openDp('a');
  }

  // Okno rezerwacji
  var lastFocus = null, sheetState = null, pendingBook = null;
  function openSheet(roomId) {
    $('sheet').classList.remove('has-bar');
    if (!state.arrival || !state.departure) { pendingBook = { id: roomId }; pickDates(); return; }
    pendingBook = null;
    if (!validate()) { $('searchForm').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    var room = roomId === 'combo' ? lastCombo : ROOMS.filter(function (r) { return r.id === roomId; })[0];
    if (!room) room = suggestCombo(ROOMS) || bestOrder(ROOMS).filter(function (r) { return freeForStay(r.id); })[0];
    lastFocus = document.activeElement;
    sheetState = { room: room, step: 1, variant: 'std', board: state.board };
    $('scrim').hidden = false; $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    renderSheet();
    $('closeSheet').focus();
  }
  function openDetails(p) {
    lastFocus = document.activeElement;
    sheetState = { details: p };
    $('scrim').hidden = false; $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    renderSheet();
    $('sheet').scrollTop = 0;
    $('closeSheet').focus();
  }
  function pkgDesc(p) { var t = document.getElementById('bnr-desc-' + p.id); return t && t.innerHTML.trim() ? t.innerHTML : (p.body || ''); }
  function renderDetails(p) {
    var n = p.group ? 0 : Math.round((parse(p.d) - parse(p.a)) / 864e5);
    $('sheet').classList.add('wide');
    $('sheetTitle').textContent = p.name;
    $('sheetSub').textContent = p.meta;
    $('steps').hidden = true;
    $('sheetBody').innerHTML =
      '<div class="det-layout"><div class="det-main">' +
      '<div class="det-head">' +
        '<img class="det-hero" src="' + p.img + '" alt="' + p.name + '">' +
        '<div class="det-info">' +
          '<p class="det-dates num">' + (p.group ? 'Wycena indywidualna · minimalny pobyt 3 noce' : p.flex ? 'Przyjazd od ' + fmt(p.a) + ' do ' + longFmt(p.d) : fmt(p.a) + ' – ' + longFmt(p.d) + ' · ' + n + ' ' + plural(n, 'noc', 'noce', 'nocy')) + '</p>' +
          (p.from || p.fromTxt ? '<p class="det-from num">' + fromHtml(p) + '</p>' : '') +
          (p.note ? '<p class="det-note">' + p.note + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<div class="det-desc">' + pkgDesc(p) + '</div></div>' +
      '<aside class="det-aside"><div class="det-bar"><button class="btn accent" type="button" id="detBook">' + (p.group ? 'Wyślij zapytanie' : 'Zarezerwuj') + '</button><a class="btn ghost" href="tel:' + TEL.replace(/\s/g, '') + '">Zadzwoń</a></div></aside></div>';
    $('sheet').classList.add('has-bar');
    $('detBook').onclick = function () { openPkg(p); };
  }
  function openPkg(p) {
    $('sheet').classList.remove('has-bar');
    if (p.group) { openGroup(p); return; }
    if (p.flex) { state.arrival = ''; state.departure = ''; } else { state.arrival = p.a; state.departure = p.d; }
    state.pkg = p.id; state.calMonth = {};
    refresh();
    lastFocus = document.activeElement;
    var firstFree = suggestCombo(ROOMS) || bestOrder(ROOMS).filter(function (r) { return freeForStay(r.id); })[0];
    sheetState = { pkg: p, room: firstFree || null, step: 1, variant: 'std', pv: 0, arr: '' };
    $('scrim').hidden = false; $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    renderSheet();
    $('closeSheet').focus();
  }
  var GTYPES = ['Integracja', 'Zielona szkoła', 'Wyjazd firmowy', 'Konferencja'];
  function openGroup(p) {
    lastFocus = document.activeElement;
    sheetState = { group: p, step: 1, g: { type: '', org: '', n: '', a: '', name: '', mail: '', tel: '', notes: '' } };
    $('scrim').hidden = false; $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    renderSheet();
    $('closeSheet').focus();
  }
  function keepGroup(s) {
    if (!$('qOrg')) return;
    s.g = { type: $('qType').value, org: $('qOrg').value, n: $('qN').value, a: $('qA').value, name: $('gName').value, mail: $('gMail').value, tel: $('gTel').value, notes: $('gNotes').value };
  }
  function groupText(g) {
    var L = ['GRUPA: ' + g.type];
    L.push('Firma / szkoła / organizacja: ' + g.org.trim());
    L.push('Liczba osób: ' + g.n.trim());
    L.push('Planowany przyjazd: ' + g.a.trim());
    if (g.notes && g.notes.trim()) L.push('Uwagi: ' + g.notes.trim());
    return L.join('\n');
  }
  function renderGroup(s) {
    var g = s.g;
    $('sheet').classList.remove('wide');
    $('sheetTitle').textContent = 'Zapytanie dla grup';
    $('sheetSub').textContent = 'Podaj liczbę osób i termin – resztę dopasujemy';
    $('steps').hidden = true;
    if (s.step === 3) {
      $('sheetBody').innerHTML = '<div class="done"><h3>Zapytanie wysłane</h3>' +
        '<div class="confirm-note"><b>Zapytanie dla grupy</b><span>Przygotujemy ofertę dla Twojej grupy, skontaktujemy się z Tobą i potwierdzimy rezerwację. Kopię zapytania wysłaliśmy na <b>' + esc(g.mail) + '</b>. Pytania: <a href="tel:' + TEL.replace(/\s/g, '') + '">' + TEL + '</a></span></div>' +
        '<div class="stay num"><b>' + esc(g.type) + ' · ' + esc(g.n) + ' os.</b><span>' + esc(g.a) + '</span></div>' +
        '<p class="done-social-h">Zobacz, co u nas słychać</p><div class="done-social"><a class="btn ghost" href="https://www.facebook.com/share/15dA2xHWpB/" target="_blank" rel="noopener">Facebook</a><a class="btn ghost" href="https://www.instagram.com/bogdanka.kalnica/" target="_blank" rel="noopener">Instagram</a></div></div>';
      return;
    }
    $('sheetBody').innerHTML =
      '<form class="form" id="groupForm" novalidate>' +
      '<div class="field sel-field"><label for="qType">Rodzaj wyjazdu</label><select id="qType" required><option value="">Wybierz</option>' +
      GTYPES.map(function (t) { return '<option' + (g.type === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="qOrg">Firma / szkoła / organizacja</label><input id="qOrg" autocomplete="organization" required value="' + esc(g.org) + '"></div>' +
      '<div class="field"><label for="qN">Liczba osób</label><input id="qN" type="text" inputmode="numeric" autocomplete="off" required value="' + esc(g.n) + '"></div>' +
      '<div class="field"><label for="qA">Planowany przyjazd</label><input id="qA" type="text" autocomplete="off" placeholder="np. 10–13 maja 2027 albo maj 2027" required value="' + esc(g.a) + '"></div>' +
      '<div class="field"><label for="gName">Osoba kontaktowa</label><input id="gName" autocomplete="name" required value="' + esc(g.name) + '"></div>' +
      '<div class="field"><label for="gMail">E-mail</label><input id="gMail" type="email" inputmode="email" autocomplete="email" required value="' + esc(g.mail) + '"></div>' +
      '<div class="field"><label for="gTel">Telefon</label><input id="gTel" type="tel" inputmode="tel" autocomplete="tel" required value="' + esc(g.tel) + '"></div>' +
      '<div class="field"><label for="gNotes">Uwagi (opcjonalnie)</label><textarea id="gNotes" rows="3" placeholder="np. sala, wyżywienie, atrakcje">' + esc(g.notes) + '</textarea></div>' +
      '<input type="text" id="gWeb" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
      '<label class="check"><input type="checkbox" id="gRules" required><span>Wyrażam zgodę na przetwarzanie podanych danych w celu obsługi zapytania.' + (C.privacy ? ' <a href="' + C.privacy + '" target="_blank" rel="noopener">Polityka prywatności</a>' : '') + '</span></label>' +
      '<p class="hint" id="formHint" aria-live="polite"></p>' +
      '<button class="btn accent block" type="submit">Wyślij zapytanie</button></form>';
    $('groupForm').onsubmit = function (e) {
      e.preventDefault();
      keepGroup(s);
      var h = $('formHint'), g2 = s.g, err = '';
      if (!g2.type) err = 'Wybierz rodzaj wyjazdu.';
      else if (!g2.org.trim()) err = 'Wpisz nazwę firmy, szkoły lub organizacji.';
      else if (!g2.n.trim()) err = 'Podaj liczbę osób.';
      else if (!g2.a.trim()) err = 'Podaj planowany przyjazd.';
      else if (!g2.name.trim() || !/^\S+@\S+\.\S+$/.test(g2.mail) || g2.tel.replace(/\D/g, '').length < 9) err = 'Uzupełnij osobę kontaktową, poprawny e-mail i telefon.';
      else if (!$('gRules').checked) err = 'Zaznacz zgodę na przetwarzanie danych.';
      if (err) { h.textContent = err; h.className = 'hint err'; return; }
      var btn = this.querySelector('button[type=submit]'), fd = new FormData();
      fd.append('action', 'bnr_send'); fd.append('nonce', C.nonce || '');
      fd.append('type', 'grupa'); fd.append('term', g2.a);
      fd.append('name', g2.name); fd.append('email', g2.mail); fd.append('phone', g2.tel);
      fd.append('consent', '1'); fd.append('website', $('gWeb').value);
      fd.append('summary', groupText(g2));
      btn.disabled = true; btn.textContent = 'Wysyłanie…'; h.textContent = ''; h.className = 'hint';
      var fail = function (m) { h.textContent = m; h.className = 'hint err'; btn.disabled = false; btn.textContent = 'Wyślij zapytanie'; };
      fetch(C.ajax || '', { method: 'POST', body: fd, credentials: 'same-origin' })
        .then(function (r) { return r.json().catch(function () { return { success: false }; }); })
        .then(function (res) { if (res && res.success) { s.step = 3; renderSheet(); return; } fail((res && res.data && res.data.msg) || 'Nie udało się wysłać. Zadzwoń: ' + TEL); })
        .catch(function () { fail('Brak połączenia. Spróbuj ponownie albo zadzwoń: ' + TEL); });
    };
  }
  function closeSheet() {
    $('sheet').classList.remove('has-bar');
    $('scrim').hidden = true; $('sheet').hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function pkgConf(p, s) { var pr = PKG_PRICES[p.id] || {}; return pr.variants ? pr.variants[s.pv || 0] : pr; }
  function pkgTotal(groups, cnt) { var t = 0, u = false; groups.forEach(function (g, i) { if (!cnt[i]) return; if (g[1] == null) u = true; else t += cnt[i] * g[1]; }); return { total: t, unknown: u }; }
  function renderPkgStep(s) {
    var p = s.pkg, conf = pkgConf(p, s) || {}, groups = conf.groups || [['Dorośli', null], ['Dzieci', null]];
    if (!s.cnt || s.cnt.length !== groups.length) s.cnt = groups.map(function (g, i) { return i === 0 ? Math.max(1, state.adults) : 0; });
    var g = s.cnt.reduce(function (t, x) { return t + x; }, 0);
    setGuests(s.cnt[0], g - s.cnt[0]);
    if (p.flex) {
      var last = addDays(p.d, -conf.nights);
      if (s.arr && (s.arr < p.a || s.arr > last)) s.arr = '';
      if (s.arr) { state.arrival = s.arr; state.departure = addDays(s.arr, conf.nights); } else { state.arrival = ''; state.departure = ''; }
    }
    var n = nights(), has = !!(state.arrival && state.departure), tot = pkgTotal(groups, s.cnt);
    $('sheetSub').textContent = p.name;
    var fit = bestOrder(ROOMS);
    if (s.room && (s.room.id === 'combo' || !roomById(s.room.id))) s.room = null;
    if (!s.room) s.room = fit[0] || null;
    var list = fit.map(function (r) {
      return '<label class="pkg-room"><input type="radio" name="pkgRoom" value="' + r.id + '"' + (s.room && s.room.id === r.id ? ' checked' : '') + '><div><b>' + r.name + '</b><small>' + capTxt(r) + '</small></div></label>';
    }).join('');
    var todayIso = iso(TODAY), minA = p.a > todayIso ? p.a : todayIso;
    var flex = '';
    if (p.flex) {
      var vs = PKG_PRICES[p.id].variants;
      flex = '<div class="g-sel-row">' +
        '<label class="field"><span class="lbl">Długość pobytu</span><span class="sel"><select id="pVar">' + vs.map(function (v, i) { return '<option value="' + i + '"' + (i === (s.pv || 0) ? ' selected' : '') + '>' + v.label + ' (' + v.nights + ' ' + plural(v.nights, 'noc', 'noce', 'nocy') + ')</option>'; }).join('') + '</select></span></label>' +
        '<label class="field"><span class="lbl">Przyjazd</span><input id="pArr" type="date" min="' + minA + '" max="' + addDays(p.d, -conf.nights) + '" value="' + (s.arr || '') + '"></label></div>';
    }
    var grp = '<div class="pk-groups">' + groups.map(function (x, i) {
      return '<label class="field"><span class="lbl">' + x[0] + '</span><span class="gp-price">' + (x[1] == null ? 'cena do potwierdzenia' : x[1] > 0 ? zl(x[1]) : 'bezpłatnie') + '</span><span class="sel"><select data-g="' + i + '">' + selOpts(i === 0 ? 1 : 0, 30, s.cnt[i]) + '</select></span></label>';
    }).join('') + '</div>';
    var ok = s.room && (!p.flex || has);
    $('sheetBody').innerHTML =
      '<div class="stay num"><b>' + (has ? fmt(state.arrival) + ' – ' + longFmt(state.departure) + ' · ' + n + ' ' + plural(n, 'noc', 'noce', 'nocy') : 'Wybierz datę przyjazdu') + '</b><span>' + p.meta + (p.flex ? '' : ' · termin pakietu jest stały') + '</span></div>' +
      flex + '<h3 class="sub">Uczestnicy</h3>' + grp +
      '<div class="pk-total"><span class="note soft" style="margin:0">' + g + ' ' + plural(g, 'osoba', 'osoby', 'osób') + '</span><b class="num">' + (g > 10 ? 'Wycena indywidualna' : zl(tot.total) + (tot.unknown ? ' +' : '')) + '</b><small>' +
        (g > 10 ? 'Grupy powyżej 10 osób – ceny i warunki ustalamy indywidualnie.' : 'Cena za cały pakiet.' + (tot.unknown ? ' Cenę dla części uczestników potwierdzi recepcja.' : '') + ' Rezerwację potwierdzi recepcja.') + '</small></div>' +
      '<h3 class="sub">Preferowany pokój</h3>' + list +
      '<button class="btn block" type="button" id="pkgNext"' + (ok ? '' : ' disabled style="opacity:.5;cursor:not-allowed"') + '>Przejdź dalej</button>';
    s.total = g > 10 ? null : tot; s.groups = groups; s.guestsN = g;
    $('sheetBody').querySelectorAll('input[name=pkgRoom]').forEach(function (r) {
      r.onchange = function () { s.room = roomById(+r.value); renderPkgStep(s); };
    });
    $('sheetBody').querySelectorAll('select[data-g]').forEach(function (el) { el.onchange = function () { s.cnt[+el.dataset.g] = +el.value; renderPkgStep(s); }; });
    if ($('pVar')) $('pVar').onchange = function () { s.pv = +this.value; s.cnt = null; renderPkgStep(s); };
    if ($('pArr')) $('pArr').onchange = function () { s.arr = this.value; renderPkgStep(s); };
    $('pkgNext').onclick = function () { if (s.room && (!p.flex || (state.arrival && state.departure))) { s.step = 2; renderSheet(); } };
  }

  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function addDays(s2, k) { var d = parse(s2); d.setDate(d.getDate() + k); return iso(d); }
  function keepContact(s) { if (!$('gName')) return; s.c = { name: $('gName').value, mail: $('gMail').value, tel: $('gTel').value, notes: $('gNotes').value }; }
  function summaryText(s) {
    var n = nights(), L = [];
    L.push(s.pkg ? 'PAKIET: ' + s.pkg.name + (s.pkg.flex ? ' – ' + pkgConf(s.pkg, s).label : '') : 'POBYT');
    L.push('Termin: ' + longFmt(state.arrival) + ' – ' + longFmt(state.departure) + ' (' + n + ' ' + plural(n, 'noc', 'noce', 'nocy') + ')');
    if (s.pkg) {
      L.push('Uczestnicy: ' + s.groups.map(function (g, i) { return g[0] + ' ' + s.cnt[i]; }).join(', ') + ' (razem ' + s.guestsN + ')');
      L.push('Preferowany pokój: ' + (s.room ? s.room.name : '-'));
      L.push('Cena pakietu: ' + (s.total ? zl(s.total.total) + (s.total.unknown ? ' + część uczestników do wyceny' : '') : 'wycena indywidualna (grupa powyżej 10 osób)'));
    } else {
      L.push('Goście: ' + guestsLabel());
      L.push('Pokój: ' + s.room.name);
      L.push('Wyżywienie: ' + (s.board === 'HB' ? 'śniadanie + obiad (+' + DINNER + ' zł. / os. / dzień)' : 'ze śniadaniem'));
      var sp = rp(s.room) ? stayPrice(rp(s.room), s.board) : null, w = weekNights(state.arrival, state.departure);
      if (w) L.push('Taniej w tygodniu −' + DISC + '%: ' + w + ' ' + plural(w, 'noc', 'noce', 'nocy'));
      L.push('Cena orientacyjna: ' + (sp ? zl(sp.total) + (sp.save ? ' (rabat −' + zl(sp.save) + ')' : '') + (sp.dinner ? ', w tym obiad ' + zl(sp.dinner) : '') : 'do potwierdzenia przez recepcję'));
    }
    if (s.c.notes && s.c.notes.trim()) L.push('Uwagi: ' + s.c.notes.trim());
    return L.join('\n');
  }
  function sendRequest(s, form) {
    keepContact(s);
    var h = $('formHint'), btn = form.querySelector('button[type=submit]');
    var fd = new FormData();
    fd.append('action', 'bnr_send'); fd.append('nonce', C.nonce || '');
    fd.append('type', s.pkg ? 'pakiet' : 'pobyt');
    fd.append('arrival', state.arrival); fd.append('departure', state.departure);
    fd.append('name', s.c.name); fd.append('email', s.c.mail); fd.append('phone', s.c.tel);
    fd.append('consent', '1'); fd.append('website', $('gWeb').value);
    fd.append('summary', summaryText(s));
    btn.disabled = true; btn.textContent = 'Wysyłanie…'; h.textContent = ''; h.className = 'hint';
    fetch(C.ajax || '', { method: 'POST', body: fd, credentials: 'same-origin' })
      .then(function (r) { return r.json().catch(function () { return { success: false }; }); })
      .then(function (res) {
        if (res && res.success) { s.step = 3; renderSheet(); return; }
        h.textContent = (res && res.data && res.data.msg) || 'Nie udało się wysłać. Zadzwoń: +48 797 797 097'; h.className = 'hint err';
        btn.disabled = false; btn.textContent = 'Wyślij zapytanie';
      })
      .catch(function () { h.textContent = 'Brak połączenia. Spróbuj ponownie albo zadzwoń: +48 797 797 097'; h.className = 'hint err'; btn.disabled = false; btn.textContent = 'Wyślij zapytanie'; });
  }
  function renderSheet() {
    var s = sheetState, n = nights();
    if (s && !s.c) s.c = { name: '', mail: '', tel: '', notes: '' };
    if (s.details) { renderDetails(s.details); return; }
    $('sheet').classList.toggle('is-group', !!s.group);
    if (s.group) { renderGroup(s); return; }
    $('sheet').classList.remove('wide');
    $('sheetTitle').textContent = 'Rezerwacja';
    $('steps').hidden = false;
    $('steps').querySelectorAll('li').forEach(function (li, i) { li.className = i < s.step ? 'on' : ''; });
    $('steps').firstElementChild.textContent = s.pkg ? '1. Pakiet' : '1. Pobyt';
    if (s.pkg && s.step === 1) { renderPkgStep(s); return; }
    if (!s.room) {
      $('sheetSub').textContent = '';
      $('sheetBody').innerHTML = '<p>W tym terminie nie ma wolnego pokoju dla ' + state.guests + ' ' + plural(state.guests, 'osoby', 'osób', 'osób') + '. Zmień daty albo liczbę gości.</p><button class="btn block" type="button" id="backSearch">Zmień termin</button>';
      $('backSearch').onclick = function () { closeSheet(); $('arrival').focus(); };
      return;
    }
    var sp = !s.pkg && rp(s.room) ? stayPrice(rp(s.room), s.board) : null;
    var total = sp ? sp.total : null;
    var spB = !s.pkg && rp(s.room) ? stayPrice(rp(s.room), 'BB') : null, spH = !s.pkg && rp(s.room) ? stayPrice(rp(s.room), 'HB') : null;
    $('sheetSub').textContent = s.pkg ? s.pkg.name + ' · ' + s.room.name : s.room.name;
    var stay = '<div class="stay num"><b>' + (s.pkg ? s.pkg.name + ' · ' : '') + fmt(state.arrival) + ' – ' + fmt(state.departure) + ' · ' + n + ' ' + plural(n, 'noc', 'noce', 'nocy') + '</b><span>' + guestsLabel() + ' · ' + s.room.name + (s.pkg ? '' : ' · ' + (s.board === 'HB' ? 'śniadanie + obiad' : 'ze śniadaniem')) + (sp && sp.save ? ' · −' + DISC + '% w tygodniu: ' + sp.w + ' ' + plural(sp.w, 'noc', 'noce', 'nocy') : '') + '</span></div>';
    if (s.step === 1) {
      $('sheetBody').innerHTML = stay +
        '<label class="variant"><input type="radio" name="board" value="BB" hidden"' + (s.board !== 'HB' ? ' checked' : '') + '><div><b>Ze śniadaniem</b><small>śniadanie wliczone w cenę' + (spB ? ' · ' + zl(rp(s.room)) + ' / doba' + (spB.save ? ' · −' + DISC + '% w tygodniu' : '') : '') + '</small></div><b class="num">' + (spB ? zl(spB.total) : '') + '</b></label>' +
        '<button class="btn block" type="button" id="toStep2">Przejdź dalej</button>';
      $('sheetBody').querySelectorAll('input[name=board]').forEach(function (r) { r.onchange = function () { s.board = r.value; renderSheet(); }; });
      $('toStep2').onclick = function () { s.step = 2; renderSheet(); };
    } else if (s.step === 2) {
      $('sheetBody').innerHTML = stay +
        '<form class="form" id="guestForm" novalidate>' +
        '<div class="field"><label for="gName">Imię i nazwisko</label><input id="gName" autocomplete="name" required value="' + esc(s.c.name) + '"></div>' +
        '<div class="field"><label for="gMail">E-mail</label><input id="gMail" type="email" inputmode="email" autocomplete="email" required value="' + esc(s.c.mail) + '"></div>' +
        '<div class="field"><label for="gTel">Telefon</label><input id="gTel" type="tel" inputmode="tel" autocomplete="tel" required value="' + esc(s.c.tel) + '"></div>' +
        '<div class="field"><label for="gNotes">Uwagi (opcjonalnie)</label><textarea id="gNotes" rows="2" placeholder="np. godzina przyjazdu, łóżeczko dla dziecka">' + esc(s.c.notes) + '</textarea></div>' +
        '<input type="text" id="gWeb" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
        '<label class="check"><input type="checkbox" id="gRules" required><span>Wyrażam zgodę na przetwarzanie podanych danych w celu obsługi zapytania o rezerwację.' + (C.privacy ? ' <a href="' + C.privacy + '" target="_blank" rel="noopener">Polityka prywatności</a>' : '') + '</span></label>' +
        '<p class="hint" id="formHint" aria-live="polite"></p>' +
        '<div class="form-actions"><button class="btn ghost" type="button" id="back1">Wróć</button><button class="btn accent" type="submit">Wyślij zapytanie</button></div></form>';
      $('back1').onclick = function () { keepContact(s); s.step = 1; renderSheet(); };
      $('guestForm').onsubmit = function (e) {
        e.preventDefault();
        var h = $('formHint');
        if (!$('gName').value.trim() || !/^\S+@\S+\.\S+$/.test($('gMail').value) || $('gTel').value.replace(/\D/g, '').length < 9) { h.textContent = 'Uzupełnij imię, poprawny e-mail i telefon.'; h.className = 'hint err'; return; }
        if (!$('gRules').checked) { h.textContent = 'Zaznacz zgodę na przetwarzanie danych.'; h.className = 'hint err'; return; }
        sendRequest(s, this);
      };
    } else {
      $('sheetBody').innerHTML = '<div class="done"><h3>Zapytanie wysłane</h3>' +
        stay + '<div class="confirm-note"><b>Rezerwacja wstępna</b><span>Recepcja sprawdzi dostępność, skontaktuje się z Tobą i potwierdzi rezerwację. Wysłanie formularza to zapytanie, nie płatność. Kopię zapytania wysłaliśmy na <b>' + esc(s.c.mail) + '</b>. Pytania: <a href="tel:' + TEL.replace(/\s/g, '') + '">' + TEL + '</a></span></div>' +
        '<p class="done-social-h">Zobacz, co u nas słychać</p><div class="done-social"><a class="btn ghost" href="https://www.facebook.com/share/15dA2xHWpB/" target="_blank" rel="noopener">Facebook</a><a class="btn ghost" href="https://www.instagram.com/bogdanka.kalnica/" target="_blank" rel="noopener">Instagram</a></div></div>';
    }
  }

  // Terminy pakietów ze stałą datą (święta, Sylwester) są wyłączone z pobytów indywidualnych
  var CLOSED = C.closed || [{ a: '2026-12-23', d: '2026-12-27', name: 'Rezerwacje wyłączone', closed: true }]; // noce od „a” do dnia przed „d”
  function fixedPkgs() { return PKGS.filter(function (p) { return !p.flex && !p.group; }).concat(CLOSED); }
  function blkLabel(b) { return b.closed ? 'Rezerwacje wyłączone ' + fmt(b.a) + ' – ' + fmt(b.d) : 'Tylko pakiet: ' + b.name; }
  function blockedNight(v) { var f = fixedPkgs(); for (var i = 0; i < f.length; i++) if (v >= f[i].a && v < f[i].d) return f[i]; return null; }
  function nextBlock(a) { var r = null; fixedPkgs().forEach(function (p) { if (p.a > a && (!r || p.a < r)) r = p.a; }); return r; }
  function isWk(v) { var g = parse(v).getDay(); return g >= 1 && g <= 3; }
  function paintHover() {
    var on = dp.a && !dp.d && dp.end === 'd' && dp.hover;
    $('dpMonths').querySelectorAll('.dd').forEach(function (b) { b.classList.toggle('hov', !!(on && b.dataset.d > dp.a && b.dataset.d <= dp.hover && !b.disabled)); });
  }
  // Kalendarz wyboru dat (zakres: przyjazd → wyjazd)
  var MAXN = 18;
  var dp = { a: null, d: null, end: 'a', view: null, hover: null };
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  function longFmt(s) { return parse(s).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function setDateBtn(btn, val) { btn.textContent = val ? longFmt(val) : 'Dodaj datę'; btn.classList.toggle('empty', !val); }
  function monthsShown() { return window.matchMedia('(max-width: 767px)').matches ? 1 : 2; }
  function openDp(end) {
    dp.a = state.arrival || null; dp.d = state.departure || null; dp.hover = null;
    dp.end = (end === 'd' && dp.a) ? 'd' : 'a';
    var base = parse(dp.a || iso(TODAY));
    dp.view = new Date(base.getFullYear(), base.getMonth(), 1);
    $('dp').hidden = false; $('dpScrim').hidden = false; document.body.classList.add('dp-open');
    $('arrival').setAttribute('aria-expanded', 'true'); $('departure').setAttribute('aria-expanded', 'true');
    renderDp();
  }
  function closeDp() {
    if ($('dp').hidden) return;
    $('dp').hidden = true; $('dpScrim').hidden = true; document.body.classList.remove('dp-open');
    $('arrival').setAttribute('aria-expanded', 'false'); $('departure').setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.date-field[data-end]').forEach(function (f) { f.classList.remove('active'); });
  }
  function commitDp() {
    if (dp.a && dp.d) { state.arrival = dp.a; state.departure = dp.d; state.pkg = null; state.calMonth = {}; refresh(); showTab('Pokoje');
      if (pendingBook) { var pb = pendingBook; pendingBook = null; setTimeout(function () { openSheet(pb.id); }, 0); } }
  }
  function monthHtml(y, m) {
    var first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    var title = first.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });
    var todayIso = iso(TODAY), maxD = dp.a && dp.end === 'd' ? addDays(dp.a, MAXN) : null;
    var rangeEnd = dp.d || (dp.end === 'd' ? dp.hover : null);
    var h = '<div><div class="dp-title">' + title + '</div><div class="dp-grid">' +
      ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(function (x) { return '<span class="dp-dow">' + x + '</span>'; }).join('');
    for (var i = 0; i < lead; i++) h += '<span></span>';
    for (var day = 1; day <= days; day++) {
      var v = iso(new Date(y, m, day)), cls = 'dd';
      var blk = blockedNight(v), lim = dp.a && dp.end === 'd' ? nextBlock(dp.a) : null;
      var off = v < todayIso || (dp.end === 'd' && dp.a && v > dp.a ? !!((maxD && v > maxD) || (lim && v > lim)) : !!blk);
      if (blk) cls += blk.closed ? ' cl' : ' pk'; else if (DISC && isWk(v) && v >= todayIso) cls += ' wk';
      if (v === todayIso) cls += ' today';
      if (v === dp.a) cls += ' start';
      if (v === dp.d) cls += ' end';
      if (dp.a && rangeEnd && v > dp.a && v < rangeEnd) cls += dp.d ? ' range' : ' hov';
      if (!dp.d && dp.end === 'd' && v === dp.hover && v > dp.a) cls += ' hov';
      h += '<button type="button" class="' + cls + '" data-d="' + v + '"' + (off ? ' disabled' : '') + (blk ? ' title="' + blkLabel(blk) + '"' : '') +
        ' aria-label="' + parse(v).toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }) + '"' +
        (v === dp.a || v === dp.d ? ' aria-pressed="true"' : '') + '>' + day + '</button>';
    }
    return h + '</div></div>';
  }
  function renderDp() {
    var n = monthsShown(), html = '';
    for (var k = 0; k < n; k++) { var d = new Date(dp.view.getFullYear(), dp.view.getMonth() + k, 1); html += monthHtml(d.getFullYear(), d.getMonth()); }
    $('dpMonths').innerHTML = html;
    $('dpPrev').disabled = dp.view <= new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    document.querySelectorAll('.date-field[data-end]').forEach(function (f) { f.classList.toggle('active', f.dataset.end === dp.end); });
    var sum;
    if (dp.a && dp.d) {
      var nn = Math.round((parse(dp.d) - parse(dp.a)) / 864e5);
      sum = '<b>' + fmt(dp.a) + ' – ' + longFmt(dp.d) + '</b> · ' + nn + ' ' + plural(nn, 'noc', 'noce', 'nocy');
    } else if (dp.a) sum = '<b>Przyjazd ' + longFmt(dp.a) + '</b> · wybierz datę wyjazdu';
    else sum = 'Wybierz datę przyjazdu';
    $('dpSum').innerHTML = sum;
    var w = dp.a && dp.d ? weekNights(dp.a, dp.d) : 0;
    $('weekBox').innerHTML = w ? '<b>Taniej w tygodniu −' + DISC + '%</b> · rabat obejmuje ' + w + ' ' + plural(w, 'noc', 'noce', 'nocy') + ' w Twoim pobycie.' : '';
  }
  $('dpMonths').onclick = function (e) {
    var b = e.target.closest('[data-d]'); if (!b || b.disabled) return;
    var v = b.dataset.d;
    if (dp.end === 'a' || !dp.a || v <= dp.a) { dp.a = v; dp.d = null; dp.end = 'd'; }
    else { dp.d = v; dp.end = 'a'; renderDp(); finishDp(); return; }
    renderDp();
  };
  // Po wybraniu wyjazdu: zamknij kalendarz i pokaż listę pokoi
  function finishDp() {
    commitDp(); closeDp();
    setTimeout(function () { if (!$('sheet').hidden) return; document.querySelector('.pick').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
  }
  // Podgląd zakresu tylko dla myszy (na iPhonie podgląd przy dotknięciu blokował kliknięcie)
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  $('dpMonths').onmouseover = function (e) {
    if (!canHover) return;
    var b = e.target.closest('[data-d]'); if (!b || dp.end !== 'd' || dp.d) return;
    if (dp.hover !== b.dataset.d) { dp.hover = b.dataset.d; paintHover(); }
  };
  $('dpPrev').onclick = function () { dp.view = new Date(dp.view.getFullYear(), dp.view.getMonth() - 1, 1); renderDp(); };
  $('dpNext').onclick = function () { dp.view = new Date(dp.view.getFullYear(), dp.view.getMonth() + 1, 1); renderDp(); };
  // Przesunięcie palcem w lewo/prawo zmienia miesiąc
  (function () {
    var x0 = null, y0 = 0;
    $('dp').addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    $('dp').addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
      var btn = dx < 0 ? $('dpNext') : $('dpPrev');
      if (!btn.disabled) btn.click();
    });
  })();
  $('dpClear').onclick = function () { dp.a = null; dp.d = null; dp.end = 'a'; dp.hover = null; renderDp(); };
  $('dpDone').onclick = function () {
    if (dp.a && !dp.d) dp.d = addDays(dp.a, 1);
    if (dp.a && dp.d) { finishDp(); return; }
    closeDp();
  };
  $('dpScrim').onclick = closeDp;
  document.querySelectorAll('.date-field').forEach(function (f) {
    f.onclick = function () {
      if (!$('dp').hidden && dp.end === f.dataset.end) return;
      if ($('dp').hidden) openDp(f.dataset.end);
      else { dp.end = (f.dataset.end === 'd' && dp.a) ? 'd' : 'a'; renderDp(); }
    };
  });
  document.addEventListener('mousedown', function (e) {
    if ($('dp').hidden) return;
    if (e.target.closest('#dp') || e.target.closest('.date-field[data-end]')) return;
    closeDp();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDp(); });
  window.addEventListener('resize', function () { if (!$('dp').hidden) renderDp(); });

  // Galeria: 5 kafelków na stronie, wszystkie w powiększeniu
  function galTile(g, i, more) {
    var inner = g.src ? '<img src="' + g.src + '" alt="' + g.alt + '" loading="lazy">' : '<span class="gal-ph">' + g.alt + '</span>';
    return '<button type="button" class="gal-item' + (i === 0 ? ' gal-main' : '') + '" data-gal="' + i + '" aria-label="Otwórz zdjęcie ' + (i + 1) + ' z ' + GALLERY.length + '">' + inner +
      (more ? '<span class="gal-more">+' + more + ' zdjęć</span>' : '') + '</button>';
  }
  $('gal').innerHTML = GALLERY.slice(0, 5).map(function (g, i) { return galTile(g, i, i === 4 ? GALLERY.length - 5 : 0); }).join('');
  var lbIndex = 0, lbLast = null;
  var LBSET = GALLERY;
  function lbShow(i) {
    lbIndex = (i + LBSET.length) % LBSET.length;
    var g = LBSET[lbIndex];
    $('lbFig').innerHTML = g.src ? '<img src="' + g.src + '" alt="' + g.alt + '"><figcaption>' + g.alt + '</figcaption>' : '<div class="gal-ph big">' + g.alt + '</div>';
    $('lbCount').textContent = (lbIndex + 1) + ' / ' + LBSET.length;
  }
  function lbOpen(i, set) { LBSET = set || GALLERY; lbLast = document.activeElement; $('lb').hidden = false; document.body.style.overflow = 'hidden'; lbShow(i); $('lbClose').focus(); }
  function lbClose() { $('lb').hidden = true; document.body.style.overflow = ''; if (lbLast) lbLast.focus(); }
  $('gal').onclick = function (e) { var b = e.target.closest('[data-gal]'); if (b) lbOpen(+b.dataset.gal); };
  $('lbClose').onclick = lbClose;
  $('lbPrev').onclick = function () { lbShow(lbIndex - 1); };
  $('lbNext').onclick = function () { lbShow(lbIndex + 1); };
  $('lb').onclick = function (e) { if (e.target === this) lbClose(); };
  document.addEventListener('keydown', function (e) {
    if ($('lb').hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
  });
  var tx = null;
  $('lb').addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $('lb').addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) lbShow(lbIndex + (dx < 0 ? 1 : -1)); tx = null; });

  // Zdarzenia
  $('annotToggle').onclick = function () {
    var on = document.body.classList.toggle('annot');
    this.setAttribute('aria-pressed', on);
  };
  $('adultsSel').onchange = function () { setGuests(+this.value, state.children); refresh(); };
  $('kidsSel').onchange = function () { setGuests(state.adults, +this.value); refresh(); };
  $('searchForm').onsubmit = function (e) {
    e.preventDefault();
    if (validate()) { refresh(); showTab('Pokoje'); $('panelPokoje').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  };
  $('pkgRail').onclick = function (e) {
    var dt = e.target.closest('[data-details]');
    if (dt) { openDetails(PKGS.filter(function (x) { return x.id === dt.dataset.details; })[0]); return; }
    var b = e.target.closest('[data-book-pkg]'); if (!b) return;
    openPkg(PKGS.filter(function (x) { return x.id === b.dataset.bookPkg; })[0]);
  };
  $('rooms').addEventListener('keydown', function (e) { var g = e.target.closest('[data-roomgal]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lbOpen(0, ROOM_GALLERY[g.dataset.roomgal]); } });
  $('rooms').onclick = function (e) {
    var rg = e.target.closest('[data-roomgal]');
    if (rg) { lbOpen(0, ROOM_GALLERY[rg.dataset.roomgal]); return; }
    var t = e.target.closest('[data-toggle-cal]');
    if (t) { var id = +t.dataset.toggleCal; state.open[id] = !state.open[id]; renderRooms(); return; }
    var c = e.target.closest('[data-cal]');
    if (c) {
      var rid = +c.dataset.cal, base = state.calMonth[rid] || (state.arrival ? parse(state.arrival) : TODAY);
      state.calMonth[rid] = new Date(base.getFullYear(), base.getMonth() + (+c.dataset.step), 1);
      renderRooms(); return;
    }
    var pdb = e.target.closest('[data-pickdates]');
    if (pdb) { pendingBook = +pdb.dataset.pickdates ? { id: +pdb.dataset.pickdates } : null; pickDates(); return; }
    var b = e.target.closest('[data-book]');
    if (b && !b.disabled) openSheet(b.dataset.book === 'combo' ? 'combo' : +b.dataset.book);
  };
  $('dockBtn').onclick = function () { openSheet(null); };
  $('closeSheet').onclick = closeSheet;
  $('scrim').onclick = closeSheet;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); });

  function nextWeekStay() {
    for (var k = 0; k < 60; k++) {
      var d = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + k);
      if (d.getDay() !== 1) continue;
      var a = iso(d), dd = iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3));
      if (!blockedNight(a) && !blockedNight(iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1))) && !blockedNight(iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 2)))) return { a: a, d: dd };
    }
    return null;
  }
  if ($('promoCheck')) $('promoCheck').onclick = function () {
    var w = nextWeekStay(); if (!w) { pickDates(); return; }
    state.arrival = w.a; state.departure = w.d; state.pkg = null; state.calMonth = {};
    refresh(); showTab('Pokoje');
    $('panelPokoje').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  function showTab(name) {
    $('panelPokoje').hidden = name !== 'Pokoje';
    $('panelPakiety').hidden = name !== 'Pakiety';
    document.querySelectorAll('.pkg-tab').forEach(function (b) {
      var on = b.dataset.tab === name;
      b.classList.toggle('pkg-tab-active', on);
      b.setAttribute('aria-selected', on);
    });
  }
  $('desktopTabs').onclick = function (e) { var b = e.target.closest('[data-tab]'); if (b) showTab(b.dataset.tab); };

  function refresh() {
    renderSearch(); renderPkgs();
    if (!state.arrival && !state.departure) { $('searchHint').textContent = ''; $('searchHint').className = 'hint'; renderRooms(); }
    else if (validate()) renderRooms();
  }
  $('resetSearch').onclick = resetSearch;
  (function () {
    var q = new URLSearchParams(location.search), a = q.get('przyjazd') || '', d = q.get('wyjazd') || '';
    var ad = parseInt(q.get('dorosli'), 10), kd = parseInt(q.get('dzieci'), 10);
    if (ad >= 1 && ad <= 30) setGuests(ad, state.children);
    if (kd >= 0 && kd <= 10) setGuests(state.adults, kd);
    var re = /^\d{4}-\d{2}-\d{2}$/, ok = re.test(a) && re.test(d) && a >= iso(TODAY) && d > a;
    if (ok) {
      var n = Math.round((parse(d) - parse(a)) / 864e5);
      if (n > 18) ok = false;
      for (var x = parse(a); ok && x < parse(d); x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1)) if (blockedNight(iso(x))) ok = false;
    }
    if (ok) { state.arrival = a; state.departure = d; }
    refresh();
    if (ok) {
      showTab('Pokoje');
      setTimeout(function () { $('panelPokoje').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
    } else showTab('Pakiety');
  })();
})();
