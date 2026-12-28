import CallButton from '@/components/landing/CallButton';
import LeadForm from '@/components/landing/LeadForm';

// Dwie drogi obok siebie: telefon (większy, na górze) i zostawienie numeru.
export default function ContactBox({ machine, hideCallOnPhone = false }) {
  return (
    <div className="rounded-3xl bg-white p-4 text-center text-slate-900 shadow-2xl ring-1 ring-slate-200 md:p-6">
      {/* W hero na telefonie przycisk jest już wyżej, nad zdjęciem. */}
      <div className={hideCallOnPhone ? 'hidden md:block' : undefined}>
        <p className="mb-2 text-lg font-black">Najlepiej zadzwoń</p>
        <CallButton />
      </div>
      <p className="my-3 flex items-center gap-3 text-sm font-bold text-slate-500 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200">albo my zadzwonimy</p>
      <LeadForm machine={machine} />
    </div>
  );
}
