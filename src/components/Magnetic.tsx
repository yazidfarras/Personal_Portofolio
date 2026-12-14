import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

/** Button that leans toward the pointer — the ink pulls slightly off-register. */
export function Magnetic({
  children,
  strength = 0.28,
  className = "",
  style,
  onClick,
  href,
  type = "button",
  disabled,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || reduced || disabled) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate3d(0,0,0)";
  };

  const cls = `inline-block transition-transform duration-300 ease-out will-change-transform disabled:opacity-45 disabled:pointer-events-none ${className}`;

  if (href) {
    return (
      <a
        ref={ref as never}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        onMouseMove={move}
        onMouseLeave={reset}
        className={cls}
        style={style}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as never}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={reset}
      className={cls}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}
