const photo = (name) => `/obrazy/landing/${name}.jpg`;

// Zdjęcia w obrazy/landing wygenerowane AI: ilustracja, nie prawdziwi kursanci.
export const MACHINES = [
  { id: 'wozek', name: 'Wózek widłowy I i II WJO', photo: photo('wozek'), benefit: 'II WJO to zwykły widlak, I WJO także specjalizowane, np. z wysięgnikiem.' },
  { id: 'podest', name: 'Podest ruchomy', photo: photo('podest'), benefit: 'Montaże, dachy, elewacje. Pracujesz na wysokości.' },
  { id: 'zuraw', name: 'HDS', photo: photo('hds'), benefit: 'Przywozisz i sam rozładowujesz.' },
  { id: 'suwnica', name: 'Suwnica', photo: photo('suwnica'), benefit: 'Przenosisz ciężkie ładunki, sterując pilotem.' },
  { id: 'gazy', name: 'Gazy', photo: photo('gazy'), benefit: 'Uprawnienie, które ma niewiele osób.' },
  { id: 'nie-wiem', name: 'Nie wiem, doradźcie', photo: photo('instruktor'), benefit: 'Powiesz, co robisz, a my dobierzemy kurs.' },
];

export const STEPS = [
  { title: 'Dzwonisz', text: 'Mówimy, kiedy start i ile to kosztuje.' },
  { title: 'Ćwiczysz', text: 'Instruktor jest obok i wszystko pokazuje.' },
  { title: 'Zdajesz', text: 'Egzamin UDT i kwalifikacje są Twoje.' },
];

export const FEARS = [
  ['Nigdy tym nie jeździłem', 'Spokojnie. Zaczynamy od zera i pokazujemy wszystko po kolei.'],
  ['A jeśli nie zdam?', 'Pytania przerobisz wcześniej w telefonie. A egzamin można powtórzyć.'],
  ['Pracuję na zmiany', 'Dopasujemy termin. Zajęcia są też wieczorami i w weekendy.'],
  ['Ile to kosztuje?', 'Zależy od kursu. Zadzwoń, a cenę poznasz przed zapisem.'],
];

// Prawdziwe opinie Google z tabeli website_reviews; `end` ucina automatyczne tłumaczenie doklejone przez Google.
export const PICKED_REVIEWS = [
  { id: 'ec353ea9-2195-408e-8834-af7d3ae3e6f6', end: 'wszystko jest ok.' },
  { id: '587d7c5e-9129-44be-a635-a96891f5062e', end: 'Zdecydowanie polecam!' },
  { id: '424eb454-2b33-4bdc-93e6-6b4bc867434f', end: 'Polecam.' },
  { id: '2d8c5411-da8f-4b4a-af08-97aba22faa1f', end: 'prowadzącemu kurs' },
  { id: '6afc913d-b1f6-44b3-84cd-d994c54245a3', end: 'z prowadzącym.' },
  { id: '2f6bb816-6b9d-4d36-a353-0833bbfbc316', end: 'pana Marka' },
];
