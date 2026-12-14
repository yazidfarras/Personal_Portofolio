import { useEffect, useRef } from "react";

/**
 * Custom cursor: a printed dot with a trailing registration ring that
 * swells over anything interactive. Fine pointers only — hidden on touch.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let seen = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        document.querySelector(".cursor-layer")?.classList.remove("opacity-0");
      }
      const interactive = (e.target as HTMLElement | null)?.closest?.(
        "a, button, input, textarea, select, [data-cursor]",
      );
      targetScale = interactive ? 2.1 : 1;
      ringRef.current?.classList.toggle("is-active", Boolean(interactive));
    };

    const onDown = () => (targetScale = 0.72);
    const onUp = () => (targetScale = 1);

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      scale += (targetScale - scale) * 0.14;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[95] opacity-0 transition-opacity duration-300">
      <div
        ref={dotRef}
        className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-violet"
      />
      <div
        ref={ringRef}
        className="absolute -left-[18px] -top-[18px] h-9 w-9 rounded-full border border-violet/70 transition-[background-color,border-color] duration-300"
      />
    </div>
  );
}
