import CylinderPromo from '@/components/sections/CylinderPromo';
import { getDictionary } from '@/app/i18n';
import Hero from '@/components/sections/Hero';
import UpcomingCourses from '@/components/sections/UpcomingCourses';
import Services from '@/components/sections/Services';
import FireBrigade from '@/components/sections/FireBrigade';
import HowWeWork from '@/components/sections/HowWeWork';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import { validateLocale } from '@/lib/localeLayout';

const HOME_METADATA = {
  en: {
    title: 'DTMS - Professional UDT Training Krosno | Forklifts, Platforms, Cranes',
    description: 'Professional UDT operator certification courses in Krosno, Poland. Get certified for forklifts, mobile platforms, overhead cranes and HDS. High pass rate, experienced instructors.',
  },
  ua: {
    title: 'DTMS - Професійне навчання UDT Кросно | Навантажувачі, Підйомники, Крани',
    description: 'Професійні курси сертифікації оператора UDT у Кросно, Польща. Отримайте сертифікат на навантажувачі, підйомні платформи, мостові крани та HDS.',
  },
};

export function getHomeMetadata(lang) {
  validateLocale(lang);
  return HOME_METADATA[lang] ?? {};
}

export async function HomePageContent({ lang }) {
  validateLocale(lang);
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero dict={dict} lang={lang} />
      <UpcomingCourses dict={dict} lang={lang} />
      <CylinderPromo lang={lang} />
      <Services dict={dict} lang={lang} />
      <FireBrigade dict={dict} lang={lang} />
      <HowWeWork dict={dict} lang={lang} />
      <Faq lang={lang} />
      <Reviews dict={dict} lang={lang} />
    </>
  );
}
