import { PORTRAIT } from "../lib/content";

type Props = {
  /** plate = large editorial image · badge = small ID card · avatar = round chip */
  variant?: "plate" | "badge" | "avatar";
  caption?: string;
  className?: string;
};

/**
 * The one place your photo appears from. All three variants read the same
 * file — src/assets/portrait.jpg — so swapping it updates the whole site.
 *
 * The frame is printed, not boxed: a second ink pass sits behind the photo,
 * slightly out of register, and drifts further on hover.
 */
export function Portrait({ variant = "plate", caption, className = "" }: Props) {
  if (variant === "avatar") {
    return (
      <span
        className={`relative inline-block h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line bg-card ${className}`}
      >
        <img
          src={PORTRAIT.src}
          alt={PORTRAIT.alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </span>
    );
  }

  if (variant === "badge") {
    return (
      <div
        className={`group flex items-center gap-4 rounded-[18px] border border-line bg-card p-3 transition-colors duration-500 hover:border-violet ${className}`}
      >
        <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-[12px] border border-line sm:h-[70px] sm:w-[70px]">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-[3px] translate-y-[3px] bg-violet transition-transform duration-500 group-hover:translate-x-[6px] group-hover:translate-y-[6px]"
          />
          <img
            src={PORTRAIT.src}
            alt={PORTRAIT.alt}
            className="relative h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            loading="lazy"
          />
        </span>
        <span className="min-w-0">
          <span className="mono-label text-muted">Now printing</span>
          <span className="mt-1 block truncate font-display text-xl font-extrabold tracking-tight">
            Yazid Farras
          </span>
          <span className="mono-label mt-1 block truncate text-violet">Indonesia · ID</span>
        </span>
      </div>
    );
  }

  return (
    <figure className={`group ${className}`}>
      <div className="relative">
        {/* second ink pass, out of register behind the print */}
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-[7px] translate-y-[7px] bg-violet/25 transition-transform duration-700 ease-out group-hover:translate-x-[12px] group-hover:translate-y-[12px]"
        />
        <div className="relative overflow-hidden rounded-sm border border-line bg-card">
          <img
            src={PORTRAIT.src}
            alt={PORTRAIT.alt}
            className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>
        {/* corner registration ticks */}
        <span
          aria-hidden="true"
          className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-violet"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-violet"
        />
      </div>
      {caption && (
        <figcaption className="mono-label mt-4 flex items-center gap-3 text-muted">
          <span className="h-px w-6 bg-violet" />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
