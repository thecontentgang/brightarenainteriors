/** Previous / next pair for a row of cards. `items` names what they move through, for screen readers. */
export default function ArrowButtons({ items, onMove, className = "" }: { items: string; onMove: (step: 1 | -1) => void; className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {([-1, 1] as const).map((step) => (
        <button
          key={step}
          type="button"
          aria-label={`${step < 0 ? "Previous" : "Next"} ${items}`}
          onClick={() => onMove(step)}
          className="grid h-11 w-12 sm:w-14 cursor-pointer place-items-center rounded-full border border-current/30 transition-colors hover:border-[#ff7043] hover:bg-[#ff7043] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
        >
          <svg viewBox="0 0 28 12" className={`h-3 w-6 ${step < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h26M22 1l5 5-5 5" /></svg>
        </button>
      ))}
    </div>
  );
}
