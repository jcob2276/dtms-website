// Gwiazdki rysowane (nie znaki „★”), żeby wyglądały tak samo na każdym telefonie.
export default function Stars({ className = 'h-5 w-5' }) {
  return (
    <span role="img" aria-label="5 na 5" className="inline-flex gap-0.5 align-[-0.15em] text-yellow-400">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`}><path d="M12 2l3 6.6 7 .7-5.3 4.8 1.5 7.1L12 17.6l-6.2 3.6 1.5-7.1L2 9.3l7-.7z" /></svg>
      ))}
    </span>
  );
}
