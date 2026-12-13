import Link from 'next/link';

const TEXT = {
  pl: ['Napełniasz butle z gazem?', 'Kurs na gazy sprężone i skroplone – 2 razy w miesiącu, egzamin UDT.', 'Zobacz kurs'],
  en: ['Do you fill gas cylinders?', 'Compressed and liquefied gases, twice a month, UDT exam.', 'See the course'],
  ua: ['Наповнюєте газові балони?', 'Стиснені та зріджені гази, двічі на місяць, іспит UDT.', 'Дивитися курс'],
};

export default function CylinderPromo({ lang }) {
  const [title, line, action] = TEXT[lang] || TEXT.pl;
  return (
    <section className="bg-blue-600 text-white py-8">
      <div className="container max-w-4xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div><h2 className="text-xl font-black">{title}</h2><p className="font-bold text-white/90">{line}</p></div>
        <Link href={`/${lang}/kurs-napelniania-butli/`} className="inline-flex min-h-11 items-center rounded-full bg-white px-6 font-black text-slate-900">{action}</Link>
      </div>
    </section>
  );
}
