'use client';
import { useRef, useState } from 'react';
import ContactBox from '@/components/landing/ContactBox';
import { MACHINES } from '@/components/landing/content';

// Jedna ścieżka: klik w zdjęcie otwiera okno, w którym jest już tylko ankieta.
export default function Chooser() {
  const dialog = useRef(null);
  const [picked, setPicked] = useState(null);

  const open = (item) => {
    setPicked(item);
    dialog.current.showModal();
  };

  return (
    <section id="maszyny" className="scroll-mt-0 border-t-8 border-blue-600 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-black md:text-4xl">Czym chcesz jeździć i kręcić?</h2>
        <p className="mt-2 text-center text-lg text-slate-600">Kliknij w zdjęcie.</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
          {MACHINES.map((item) => (
            <button key={item.id} type="button" onClick={() => open(item)} className="group overflow-hidden rounded-2xl bg-white text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <img src={item.photo} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <span className="flex min-h-16 items-center justify-between gap-2 px-3 py-3 font-black leading-tight md:px-5 md:text-xl">
                {item.name}<span aria-hidden="true" className="text-2xl text-blue-600">→</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dialog} onClose={() => setPicked(null)} aria-label="Sprawdź termin" className="m-auto w-[min(28rem,100%)] max-h-[100dvh] rounded-3xl bg-white p-0 outline-none backdrop:bg-slate-950/85">
        {picked && (
          <div className="p-4">
            <div className="mb-3 flex items-center gap-3">
              <img src={picked.photo} alt="" className="aspect-[4/5] w-20 shrink-0 rounded-xl object-cover" />
              <p className="flex-1 font-bold leading-snug text-slate-900"><span className="block text-xl font-black">{picked.name}</span>{picked.benefit}</p>
              <button type="button" onClick={() => dialog.current.close()} aria-label="Zamknij" className="h-10 w-10 shrink-0 self-start rounded-full bg-slate-100 text-xl font-black text-slate-900">✕</button>
            </div>
            <ContactBox key={picked.id} machine={picked.id} />
          </div>
        )}
      </dialog>
    </section>
  );
}
