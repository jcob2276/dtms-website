'use client';
import { trackPhoneClick } from '@/lib/analytics';
import { CONTACT_INFO } from '@/lib/constants/contact';

// Kliknięcie numeru to główna konwersja: Meta dostaje zdarzenie Contact, ale tylko za zgodą.
function reportCall() {
  trackPhoneClick('landing_zapis');
  try {
    if (localStorage.getItem('dtms_cookie_consent') === 'granted') window.fbq?.('track', 'Contact');
  } catch { /* brak dostępu = brak zgody */ }
}

export default function CallLink({ className, children }) {
  return (
    <a href={`tel:${CONTACT_INFO.phoneFull}`} className={className} onClick={reportCall}>
      {children}
    </a>
  );
}
