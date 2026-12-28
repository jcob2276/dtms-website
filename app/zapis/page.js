import { Barlow_Condensed } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import Stars from '@/components/landing/Stars';
import Stripe from '@/components/landing/Stripe';
import CallButton from '@/components/landing/CallButton';
import Headline from '@/components/landing/Headline';
import CookieConsent from '@/components/CookieConsent';
import HtmlLang from '@/components/layout/HtmlLang';
import Chooser from '@/components/landing/Chooser';
import TrustWall from '@/components/landing/TrustWall';
import { FEARS, STEPS } from '@/components/landing/content';
import NextStart from '@/components/landing/NextStart';
import CallLink from '@/components/landing/CallLink';
import StickyCall from '@/components/landing/StickyCall';
import ContactBox from '@/components/landing/ContactBox';

// Ten sam krój co na grafikach reklamowych: wąski, gruby, wersaliki.
const display = Barlow_Condensed({ weight: ['800', '900'], subsets: ['latin', 'latin-ext'], display: 'swap', variable: '--font-landing' });

export const metadata = {
  title: 'Uprawnienia UDT w Krośnie | DTMS',
  description: 'Kurs i egzamin UDT w Krośnie. Wybierz maszynę i sprawdź termin.',
  metadataBase: new URL('https://szkoleniadtms.pl'),
  alternates: { canonical: '/zapis/' },
  // Strona pod reklamy: nie konkuruje w Google ze stronami oferty.
  robots: { index: false, follow: true },
  icons: { icon: '/obrazy/logo-biale.ico' },
};

export default function UprawnieniaPage() {
  return (
    <>
      <HtmlLang lang="pl" />
      <main className={`${display.variable} bg-white text-slate-900 [&_h1]:uppercase [&_h1]:[font-family:var(--font-landing)]! [&_h2]:uppercase [&_h2]:[font-family:var(--font-landing)]!`}>
        <header className="bg-[#0F172A] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
            <Image src="/obrazy/logo-biale.webp" alt="DTMS Szkolenia Techniczne" width={104} height={52} priority />
            <CallLink className="whitespace-nowrap rounded-full border border-white/30 px-4 py-2 font-black hover:bg-white/10">667 677 912</CallLink>
          </div>
        </header>

        <section className="bg-[#0F172A] text-white">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 pt-2 md:grid-cols-[1fr_400px] md:items-center md:gap-10 md:px-5 md:pb-14">
            <div>
              <Headline />
              <p className="mt-3 text-lg text-white/80">Uczymy od zera i po ludzku, aż do egzaminu UDT w Krośnie.</p>
              <p className="mt-3 font-bold"><Stars /> ponad 230 opinii w Google</p>
              <CallButton className="mt-4 md:hidden" />
              <NextStart />
              <img src="/obrazy/landing/hero.jpg" alt="" fetchPriority="high" className="mt-5 aspect-[3/2] w-full rounded-3xl object-cover md:max-w-xl" />
            </div>
            <div id="telefon"><ContactBox hideCallOnPhone /></div>
          </div>
        </section>

        <Stripe />
        <Chooser />
        <Stripe />

        <section className="bg-blue-600 py-12 text-white md:py-16">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="mb-6 text-center text-4xl font-black md:text-5xl">3 kroki do kwalifikacji</h2>
            <ol className="grid gap-3 md:grid-cols-3 md:gap-6">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900 md:block md:p-6 md:text-center">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-blue-600 text-2xl font-black text-white md:mx-auto md:mb-3">{index + 1}</span>
                  <p><span className="block text-xl font-black">{step.title}</span><span className="text-slate-600">{step.text}</span></p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Stripe />
        <TrustWall />

        <section className="mx-auto max-w-2xl px-5 py-14 md:py-20">
          <h2 className="mb-4 text-center text-4xl font-black md:text-5xl">Masz pietra?</h2>
          {FEARS.map(([question, answer]) => (
            <details key={question} className="border-b border-slate-200 py-4">
              <summary className="cursor-pointer text-lg font-bold">{question}</summary>
              <p className="mt-2 text-slate-600">{answer}</p>
            </details>
          ))}
        </section>

        <Stripe />
        <section className="bg-gradient-to-b from-blue-700 to-[#0F172A] px-4 py-14 md:py-20">
          <div className="mx-auto max-w-md">
            <h2 className="mb-6 text-center text-5xl font-black leading-none text-white md:text-6xl">Pogadajmy o terminie</h2>
            <ContactBox />
            <p className="mt-4 text-center text-sm text-white/60">Trafiłeś do nas z Facebooka? Wspomnij o tym.</p>
          </div>
        </section>

        <footer className="bg-[#020617] px-5 pb-28 pt-8 text-center text-sm text-white/60 md:pb-8">
          DTMS Marek Soboń · ul. Łukasiewicza 63, 38-400 Krosno ·{' '}
          <Link href="/pl/polityka-prywatnosci/" className="underline">Polityka prywatności</Link>
        </footer>

        <StickyCall watchId="telefon" />
      </main>
      <CookieConsent lang="pl" />
    </>
  );
}
