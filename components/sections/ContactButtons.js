'use client';
import { Phone, Mail } from 'lucide-react';
import { trackPhoneClick, trackEmailClick } from '@/lib/analytics';
import { CONTACT_INFO } from '@/lib/constants/contact';

const LABEL = { pl: ['Zadzwoń', 'Napisz e-mail'], en: ['Call', 'E-mail us'], ua: ['Подзвонити', 'Написати'] };

export default function ContactButtons({ lang, place, center = false }) {
  const [call, write] = LABEL[lang] || LABEL.pl;
  return (
    <div className={`mt-6 flex flex-wrap gap-3 ${center ? 'justify-center !mt-0' : ''}`}>
      <a href={`tel:${CONTACT_INFO.phoneFull}`} onClick={() => trackPhoneClick(place)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-black text-slate-900">
        <Phone size={18} aria-hidden="true" /> {call} {CONTACT_INFO.phone}
      </a>
      <a href={`mailto:${CONTACT_INFO.email}?subject=Kurs%20nape%C5%82niania%20butli`} onClick={() => trackEmailClick(place)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 font-black text-white">
        <Mail size={18} aria-hidden="true" /> {write}
      </a>
    </div>
  );
}
