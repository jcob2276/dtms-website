import Image from 'next/image';
import Link from 'next/link';
import CallButton from '@/components/sections/CallButton';
import { DETAILED_SERVICES } from '@/lib/data';

export const FORKLIFT_SLUG = 'kurs-wozki-widlowe';
const BASE_URL = 'https://szkoleniadtms.pl';
const OPEN_GRAPH_LOCALES = { pl: 'pl_PL', en: 'en_US', ua: 'uk_UA' };
const COURSE_IDS = ['wozki-ii-wjo', 'wozki-i-wjo', 'wozki-unoszace', 'wozki-platformowe'];
const CITIES = [
  { id: 'krosno', name: { pl: 'Krosno', en: 'Krosno', ua: 'Кросно' } },
  { id: 'jaslo', name: { pl: 'Jasło', en: 'Jasło', ua: 'Ясло' } },
  { id: 'sanok', name: { pl: 'Sanok', en: 'Sanok', ua: 'Санок' } },
  { id: 'rzeszow', name: { pl: 'Rzeszów', en: 'Rzeszów', ua: 'Жешув' } },
  { id: 'gorlice', name: { pl: 'Gorlice', en: 'Gorlice', ua: 'Горлиці' } },
  { id: 'brzozow', name: { pl: 'Brzozów', en: 'Brzozów', ua: 'Бжозув' } },
];
const path = (lang) => `/${lang}/${FORKLIFT_SLUG}/`;

// Every statement below comes from the site's own course data and contact details; prices and durations are left out on purpose.
const TEXT = {
  pl: {
    title: 'Kurs na wózki widłowe – uprawnienia UDT | DTMS Krosno',
    description: 'Kurs na wózki widłowe w Krośnie i na Podkarpaciu: kat. I i II WJO, unoszące, platformowe. Szkolenie i egzamin UDT, dojazd do klienta. Tel. 667 677 912.',
    h1: 'Kurs na wózki widłowe – uprawnienia UDT w Krośnie',
    lead: 'Wózki widłowe kat. I i II WJO, unoszące i platformowe. Szkolenie, egzamin i dojazd do klienta.',
    call: 'Zadzwoń:',
    choose: 'Wybierz kurs na wózek',
    who: 'Kto może zostać operatorem wózka widłowego?',
    whoText: 'Aby przystąpić do szkolenia i egzaminu UDT, trzeba spełnić trzy proste wymagania: mieć ukończone 18 lat, posiadać wykształcenie co najmniej podstawowe oraz nie mieć przeciwwskazań zdrowotnych do obsługi urządzeń technicznych.',
    how: 'Jak wygląda kurs na wózki widłowe?',
    steps: [
      'Zadzwoń i powiedz, jakim wózkiem chcesz pracować – dobierzemy kurs.',
      'Odbądź szkolenie. Na wózkach kat. I i II WJO każdy kursant dostaje też zaświadczenie z bezpiecznej eksploatacji, użytkowania i wymiany butli gazowej.',
      'Zdaj egzamin. Na wózkach kat. I i II WJO odbywa się przed państwową komisją Urzędu Dozoru Technicznego, a kursy na wózki unoszące i platformowe kończą się egzaminem i zaświadczeniem zgodnym ze wzorem MEN.',
    ],
    where: 'Gdzie szkolimy?',
    whereText: 'Siedziba: Krosno, ul. Łukasiewicza 63. Szkolenia UDT prowadzimy też w innych miastach regionu, a do klienta dojeżdżamy.',
    faqTitle: 'Kurs na wózki widłowe – najczęstsze pytania',
    faq: [
      ['Kto może zostać operatorem wózka widłowego?', 'Osoba, która ukończyła 18 lat, ma wykształcenie co najmniej podstawowe i nie ma przeciwwskazań zdrowotnych do obsługi urządzeń technicznych.'],
      ['Czym różni się kurs na wózki kat. II WJO od kat. I WJO?', 'Kat. II WJO to wózki jezdniowe widłowe z napędem spalinowym i akumulatorowym. Kat. I WJO to wózki specjalizowane: ze zmiennym wysięgiem oraz z operatorem podnoszonym do góry wraz z ładunkiem.'],
      ['Czy w kursie jest szkolenie z butli gazowej?', 'Tak. Na wózkach kat. I i II WJO każdy kursant jest przeszkolony i dostaje zaświadczenie z bezpiecznej eksploatacji, użytkowania i wymiany butli gazowej.'],
      ['Jak kończy się kurs?', 'Kursy na wózki kat. I i II WJO kończą się egzaminem przed państwową komisją Urzędu Dozoru Technicznego. Kursy na wózki unoszące i platformowe kończą się egzaminem i zaświadczeniem zgodnym ze wzorem MEN.'],
      ['Ile kosztuje kurs i kiedy jest najbliższy termin?', 'Cena i termin zależą od wybranego kursu. Zadzwoń pod numer 667 677 912, a podamy je od ręki.'],
    ],
  },
  en: {
    title: 'Forklift course – UDT licence | DTMS Krosno, Poland',
    description: 'Forklift courses in Krosno and Podkarpacie: category I and II WJO, pallet and platform trucks. Training and UDT exam, we travel to clients. Call +48 667 677 912.',
    h1: 'Forklift course – UDT licence in Krosno',
    lead: 'Forklifts category I and II WJO, pallet trucks and platform trucks. Training, exam and travel to the client.',
    call: 'Call:',
    choose: 'Choose your forklift course',
    who: 'Who can become a forklift operator?',
    whoText: 'To start the training and the UDT exam you must be at least 18 years old, have at least primary education and have no health contraindications to operating technical equipment.',
    how: 'How does the course work?',
    steps: [
      'Call us and tell us which truck you will work with – we will pick the course.',
      'Attend the training. On category I and II WJO forklifts every participant also receives a certificate in safe use and replacement of gas cylinders.',
      'Pass the exam. For category I and II WJO it is held before the state commission of the Office of Technical Inspection (UDT); pallet and platform truck courses end with an exam and a certificate in the MEN format.',
    ],
    where: 'Where do we train?',
    whereText: 'Office: Krosno, ul. Łukasiewicza 63. We also train in other towns of the region and travel to the client.',
    faqTitle: 'Forklift course – questions',
    faq: [
      ['Who can become a forklift operator?', 'Anyone aged 18 or over with at least primary education and no health contraindications.'],
      ['What is the difference between category II and I WJO?', 'Category II WJO covers forklifts with combustion and battery drive. Category I WJO covers specialised trucks: variable reach and trucks lifting the operator with the load.'],
      ['How much does it cost and when is the next date?', 'The price and date depend on the course. Call +48 667 677 912.'],
    ],
  },
  ua: {
    title: 'Курс навантажувачів – права UDT | DTMS Кросно',
    description: 'Курси навантажувачів у Кросно та на Підкарпатті: категорії I і II WJO, підйомні та платформні візки. Навчання й іспит UDT, виїзд до клієнта. Тел. +48 667 677 912.',
    h1: 'Курс навантажувачів – права UDT у Кросно',
    lead: 'Навантажувачі категорій I та II WJO, підйомні й платформні візки. Навчання, іспит і виїзд до клієнта.',
    call: 'Телефонуйте:',
    choose: 'Оберіть курс',
    who: 'Хто може стати оператором навантажувача?',
    whoText: 'Щоб розпочати навчання та іспит UDT, потрібно мати 18+ років, щонайменше початкову освіту та не мати медичних протипоказань до роботи з технічними пристроями.',
    how: 'Як проходить курс?',
    steps: [
      'Зателефонуйте та скажіть, з яким візком ви працюватимете – ми підберемо курс.',
      'Пройдіть навчання. На навантажувачах категорій I та II WJO кожен учасник отримує також сертифікат із безпечної експлуатації та заміни газових балонів.',
      'Складіть іспит. Для категорій I та II WJO – перед державною комісією UDT; курси на підйомні та платформні візки завершуються іспитом і сертифікатом за зразком MEN.',
    ],
    where: 'Де навчаємо?',
    whereText: 'Офіс: Кросно, вул. Лукасевича 63. Навчаємо також в інших містах регіону та виїжджаємо до клієнта.',
    faqTitle: 'Часті питання',
    faq: [
      ['Хто може стати оператором навантажувача?', 'Особа віком від 18 років, щонайменше з початковою освітою та без медичних протипоказань.'],
      ['Скільки коштує курс і коли найближча дата?', 'Ціна й дата залежать від курсу. Телефонуйте +48 667 677 912.'],
    ],
  },
};

export function getForkliftMetadata(lang) {
  const text = TEXT[lang] || TEXT.pl;
  return {
    title: text.title,
    description: text.description,
    alternates: { canonical: path(lang), languages: { 'pl-PL': path('pl'), 'en-US': path('en'), 'uk-UA': path('ua') } },
    openGraph: { title: text.title, description: text.description, url: `${BASE_URL}${path(lang)}`, locale: OPEN_GRAPH_LOCALES[lang] || OPEN_GRAPH_LOCALES.pl, type: 'website', images: ['/obrazy/wozek2-900.webp'] },
  };
}

export function ForkliftPageContent({ lang }) {
  const text = TEXT[lang] || TEXT.pl;
  const courses = COURSE_IDS.map((id) => DETAILED_SERVICES.find((service) => service.id === id)).filter(Boolean);
  const pick = (value) => value[lang] || value.pl;
  const provider = { '@type': 'EducationalOrganization', name: 'DTMS Szkolenia Techniczne', url: BASE_URL, telephone: '+48667677912' };
  const schema = [
    ...courses.map((course) => ({
      '@context': 'https://schema.org', '@type': 'Course', name: pick(course.title).replace(/\n/g, ' '), description: pick(course.desc), provider,
    })),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: text.faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-slate-900 text-white py-12 md:py-20">
        <div className="container max-w-4xl px-6">
          <h1 className="text-3xl md:text-5xl font-black leading-tight">{text.h1}</h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg font-bold text-white/90">{text.lead}</p>
          <CallButton place="wozki_gora" label={text.call} />
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="container max-w-5xl px-6">
          <h2 className="text-2xl font-black text-slate-900 mb-8 text-center">{text.choose}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <article key={course.id} className="rounded-3xl border border-slate-200 overflow-hidden bg-slate-50">
                <div className="relative aspect-[4/3]">
                  <Image src={course.img} alt={pick(course.title).replace(/\n/g, ' ')} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <div className="p-5">
                  <h3 className="font-black text-slate-900 whitespace-pre-line">{pick(course.title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{pick(course.desc)}</p>
                  <p className="mt-3 text-sm font-bold text-slate-900">{pick(course.exam)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 bg-slate-50">
        <div className="container max-w-3xl px-6">
          <h2 className="text-2xl font-black text-slate-900 mb-4">{text.who}</h2>
          <p className="text-slate-700 leading-relaxed">{text.whoText}</p>
          <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6">{text.how}</h2>
          <ol className="space-y-3">
            {text.steps.map((step, index) => (
              <li key={step} className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-4">
                <span className="font-black text-blue-600">{index + 1}</span><span className="text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
          <h2 className="text-2xl font-black text-slate-900 mt-12 mb-4">{text.where}</h2>
          <p className="text-slate-700 leading-relaxed">{text.whereText}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <li key={city.id}>
                <Link href={`/${lang}/kursy-udt-${city.id}/`} className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-4 font-bold text-slate-800 hover:border-blue-600">{pick(city.name)}</Link>
              </li>
            ))}
          </ul>
          <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6">{text.faqTitle}</h2>
          <div className="space-y-3">
            {text.faq.map(([question, answer]) => (
              <details key={question} className="bg-white rounded-2xl border border-slate-200 px-5 py-4">
                <summary className="cursor-pointer font-bold text-slate-900">{question}</summary>
                <p className="mt-3 text-slate-600 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-slate-900 p-6 text-center"><CallButton place="wozki_dol" label={text.call} /></div>
        </div>
      </section>
    </>
  );
}
