import { useDesign, type Option } from "../lib/design";

const OPTIONS: { id: Option; num: string; label: string; hint: string }[] = [
  { id: "a", num: "01", label: "Clean", hint: "Neutral paper, blue accent" },
  { id: "b", num: "02", label: "Monograph", hint: "Serif, index tables, sidebar" },
];

/** Floating edition picker — the same control lives in both designs. */
export function DesignSwitch() {
  const { option, setOption } = useDesign();

  return (
    <div
      role="radiogroup"
      aria-label="Design edition"
      className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-line bg-card/90 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md">
        <span className="mono-label hidden px-3 text-muted sm:inline">Edition</span>
        {OPTIONS.map((o) => {
          const active = option === o.id;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={active}
              aria-label={`Edition ${o.num} — ${o.label}: ${o.hint}`}
              title={o.hint}
              onClick={() => setOption(o.id)}
              className={`mono-label rounded-full px-4 py-2.5 transition-colors duration-300 ${
                active ? "bg-ink text-paper" : "text-muted hover:text-ink"
              }`}
            >
              <span className={active ? "" : "opacity-60"}>{o.num}</span> {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
