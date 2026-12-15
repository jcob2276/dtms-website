'use client';
import { Phone } from 'lucide-react';
import { trackPhoneClick } from '@/lib/analytics';
import { CONTACT_INFO } from '@/lib/constants/contact';

export default function CallButton({ place, label }) {
  return (
    <a
      href={`tel:${CONTACT_INFO.phoneFull}`}
      onClick={() => trackPhoneClick(place)}
      className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-blue-600 px-7 py-3 text-lg font-black text-white shadow-xl hover:bg-blue-500"
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span>{label ? `${label} ` : ''}{CONTACT_INFO.phone}</span>
    </a>
  );
}
