import Image from 'next/image';
import ContactButtons from '@/components/sections/ContactButtons';
import { DETAILED_SERVICES } from '@/lib/data';

export const CYLINDER_SLUG = 'kurs-napelniania-butli';
const BASE_URL = 'https://szkoleniadtms.pl';
const OPEN_GRAPH_LOCALES = { pl: 'pl_PL', en: 'en_US', ua: 'uk_UA' };
const COURSE_IDS = ['napelnianie-sprezone', 'napelnianie-skroplone', 'wymiana-butli'];
const path = (lang) => `/${lang}/${CYLINDER_SLUG}/`;

const TEXT = {
  pl: {
    title: 'Kurs napełniania butli gazowych – Krosno | DTMS',
    description: 'Kurs napełniania butli i zbiorników ciśnieniowych gazami sprężonymi i skroplonymi (LPG, klimatyzacja, butle do oddychania). Egzamin UDT, terminy 2 razy w miesiącu. Tel. 667 677 912.',
    h1: 'Kurs napełniania butli i zbiorników gazami',
    lead: 'Gazy sprężone i skroplone. Egzamin przed komisją Urzędu Dozoru Technicznego. Terminy 2 razy w miesiącu.',
    choose: 'Wybierz kurs',
    steps: 'Jak zacząć',
    stepList: ['Zadzwoń i powiedz, jakie gazy i butle napełniasz – dobierzemy kurs.', 'Przyjdź na szkolenie w Krośnie, ul. Łukasiewicza 63. Firmy szkolimy też na miejscu.', 'Zdaj egzamin i odbierz uprawnienia.'],
    faqTitle: 'Częste pytania',
    faq: [
      ['Kto potrzebuje tego kursu?', 'Osoby, które napełniają butle i zbiorniki ciśnieniowe, m.in. butle do nurkowania i dla straży pożarnej, butle LPG oraz butle do odzysku i napełniania klimatyzacji.'],
      ['Czym różni się kurs na gazy sprężone od skroplonych?', 'Kurs na gazy sprężone obejmuje także butle do oddychania. Kurs na gazy skroplone uczy napełniania metodą przelewowo-wagową, np. LPG i czynników do klimatyzacji.'],
      ['Jakie są wymagania?', 'Ukończone 18 lat, wykształcenie co najmniej podstawowe i brak przeciwwskazań zdrowotnych.'],
      ['Kiedy są terminy?', 'Kursy napełniania ruszają 2 razy w miesiącu. Najbliższą datę podamy przez telefon.'],
      ['Czy szkolicie pracowników firm na miejscu?', 'Tak, szkolimy też w firmach. Zadzwoń, żeby ustalić miejsce i termin.'],
      ['A sama wymiana butli w wózku widłowym?', 'To osobny, krótszy temat: kurs bezpiecznej eksploatacji i wymiany butli gazowych z zaświadczeniem zgodnym ze wzorem MEN.'],
    ],
  },
  en: {
    title: 'Gas cylinder filling course – Krosno, Poland | DTMS',
    description: 'Training for filling pressure cylinders with compressed and liquefied gases (LPG, air conditioning, breathing cylinders). UDT exam, twice a month. Call +48 667 677 912.',
    h1: 'Gas cylinder filling course',
    lead: 'Compressed and liquefied gases. State exam before the Office of Technical Inspection (UDT). Courses twice a month.',
    choose: 'Choose your course',
    steps: 'How to start',
    stepList: ['Call us and tell us which gases and cylinders you fill.', 'Attend the training in Krosno, Łukasiewicza 63. We also train on company premises.', 'Pass the exam and receive your qualification.'],
    faqTitle: 'Questions',
    faq: [
      ['Who needs this course?', 'People who fill pressure cylinders: diving and fire service breathing cylinders, LPG, and air conditioning recovery and filling cylinders.'],
      ['What are the requirements?', 'Age 18 or over, at least primary education and no health contraindications.'],
      ['When are the courses?', 'Twice a month. Call us for the next date.'],
    ],
  },
  ua: {
    title: 'Курс наповнення газових балонів – Кросно | DTMS',
    description: 'Навчання наповненню балонів стисненими та зрідженими газами (LPG, кондиціонери, дихальні балони). Іспит UDT, двічі на місяць. Тел. +48 667 677 912.',
    h1: 'Курс наповнення газових балонів',
    lead: 'Стиснені та зріджені гази. Державний іспит UDT. Курси двічі на місяць.',
    choose: 'Оберіть курс',
    steps: 'Як почати',
    stepList: ['Зателефонуйте та скажіть, які гази й балони ви наповнюєте.', 'Прийдіть на навчання: Кросно, вул. Лукасевича 63. Навчаємо також у фірмах.', 'Складіть іспит і отримайте кваліфікацію.'],
    faqTitle: 'Часті питання',
    faq: [
      ['Кому потрібен цей курс?', 'Тим, хто наповнює балони: дихальні (водолазні, пожежні), LPG, балони для кондиціонування.'],
      ['Які вимоги?', 'Вік від 18 років, щонайменше початкова освіта та відсутність медичних протипоказань.'],
      ['Коли курси?', 'Двічі на місяць. Найближчу дату скажемо по телефону.'],
    ],
  },
};

export function getCylinderMetadata(lang) {
  const text = TEXT[lang] || TEXT.pl;
  return {
    title: text.title,
    description: text.description,
    alternates: { canonical: path(lang), languages: { 'pl-PL': path('pl'), 'en-US': path('en'), 'uk-UA': path('ua') } },
    openGraph: { title: text.title, description: text.description, url: `${BASE_URL}${path(lang)}`, locale: OPEN_GRAPH_LOCALES[lang] || OPEN_GRAPH_LOCALES.pl, type: 'website', images: ['/obrazy/butlesprez.webp'] },
  };
}

export function CylinderPageContent({ lang }) {
  const text = TEXT[lang] || TEXT.pl;
  const courses = COURSE_IDS.map((id) => DETAILED_SERVICES.find((service) => service.id === id)).filter(Boolean);
  const pick = (value) => value[lang] || value.pl;
  const provider = { '@type': 'EducationalOrganization', name: 'DTMS Szkolenia Techniczne', url: BASE_URL, telephone: '+48667677912' };
  const schema = [
    ...courses.map((course) => ({
      '@context': 'https://schema.org', '@type': 'Course', name: pick(course.title).replace('\n', ' '), description: pick(course.desc), provider,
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
          <ContactButtons lang={lang} place="butle_gora" />
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="container max-w-5xl px-6">
          <h2 className="text-2xl font-black text-slate-900 mb-8 text-center">{text.choose}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {courses.map((course) => (
              <article key={course.id} className="rounded-3xl border border-slate-200 overflow-hidden bg-slate-50">
                <div className="relative aspect-[4/3]">
                  <Image src={course.img} alt={pick(course.title).replace('\n', ' ')} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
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
          <h2 className="text-2xl font-black text-slate-900 mb-6 text-center">{text.steps}</h2>
          <ol className="space-y-3">
            {text.stepList.map((step, index) => (
              <li key={step} className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-4">
                <span className="font-black text-blue-600">{index + 1}</span><span className="text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
          <h2 className="text-2xl font-black text-slate-900 mt-12 mb-6 text-center">{text.faqTitle}</h2>
          <div className="space-y-3">
            {text.faq.map(([question, answer]) => (
              <details key={question} className="bg-white rounded-2xl border border-slate-200 px-5 py-4">
                <summary className="cursor-pointer font-bold text-slate-900">{question}</summary>
                <p className="mt-3 text-slate-600 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-slate-900 p-6 text-center"><ContactButtons lang={lang} place="butle_dol" center /></div>
        </div>
      </section>
    </>
  );
}
