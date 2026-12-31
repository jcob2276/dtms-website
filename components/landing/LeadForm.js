'use client';
import { useState } from 'react';
import Link from 'next/link';
import CallLink from '@/components/landing/CallLink';

const field = 'w-full min-w-0 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:outline-none';

function reportLead() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_submit' });
  let consent = null;
  try { consent = localStorage.getItem('dtms_cookie_consent'); } catch { /* brak dostępu = brak zgody */ }
  if (consent !== 'granted') return;
  window.gtag?.('event', 'generate_lead');
  // Pixel ładuje GTM; tutaj tylko zdarzenie konwersji.
  window.fbq?.('track', 'Lead');
  // Kampania optymalizuje na Contact, więc formularz liczy się tak samo jak kliknięcie numeru.
  window.fbq?.('track', 'Contact');
}

export default function LeadForm({ machine = 'nie-wiem' }) {
  const [status, setStatus] = useState('idle');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const reklama = new URLSearchParams(window.location.search).get('utm_content') || '';
    try {
      const response = await fetch('/lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sprzet: machine, ...data, reklama }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('lead rejected');
      reportLead();
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return <p role="status" className="rounded-xl bg-green-50 p-4 text-lg font-black text-green-800">Mamy Twój numer. Oddzwonimy.</p>;
  }

  return (
    <form onSubmit={submit} className="space-y-2 text-left text-slate-900">
      <input name="imie" required maxLength={60} autoComplete="given-name" placeholder="Imię" aria-label="Imię" className={field} />
      <input name="telefon" type="tel" required minLength={9} maxLength={20} autoComplete="tel" placeholder="Numer telefonu" aria-label="Numer telefonu" className={field} />
      {/* Pole-pułapka na boty; człowiek go nie widzi. */}
      <input name="www" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex gap-2 text-xs text-slate-500">
        <input type="checkbox" name="pelnoletni" value="tak" required className="mt-0.5" />
        <span>Mam 18 lat i proszę o telefon. Dane: Marek Soboń, <Link href="/pl/polityka-prywatnosci/" className="underline">prywatność</Link>.</span>
      </label>
      <button disabled={status === 'sending'} className="w-full rounded-xl bg-blue-600 py-3 text-lg font-black text-white hover:bg-blue-500 disabled:opacity-60">
        {status === 'sending' ? 'Wysyłam…' : 'Oddzwońcie do mnie'}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-sm font-bold text-red-700">Nie udało się wysłać. Zadzwoń: <CallLink className="underline">667 677 912</CallLink></p>
      )}
    </form>
  );
}
