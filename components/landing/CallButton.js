import CallLink from '@/components/landing/CallLink';

// Główna akcja strony: telefon. Numer jest widoczny także na komputerze, gdzie nie da się kliknąć i zadzwonić.
export default function CallButton({ className = '' }) {
  return (
    <CallLink className={`inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-green-600 px-6 py-3 text-white shadow-lg shadow-green-900/20 transition hover:bg-green-500 motion-safe:hover:scale-[1.03] ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
      <span className="text-left leading-tight">
        <span className="block text-sm font-bold text-white/90">Dzwoń śmiało</span>
        <span className="block whitespace-nowrap text-2xl font-black">667 677 912</span>
      </span>
    </CallLink>
  );
}
