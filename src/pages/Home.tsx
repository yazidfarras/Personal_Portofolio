import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FOCUS, IMAGES, PROFILE } from "../lib/content";
import { useProjects } from "../lib/projects";
import { navigate } from "../lib/router";
import { HeroScene } from "../components/HeroScene";
import { Magnetic } from "../components/Magnetic";
import { DrawRule, Reveal } from "../components/Reveal";
import { Portrait } from "../components/Portrait";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const PROMPTS = [
  "const yazid = { curious: true, shipped: 14 }",
  "npm run build && pray",
  "// TODO: learn WebGL properly this time",
  "git commit -m \"fix: it works on my machine\"",
];

function useTypewriter(phrases: string[], active = true) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!active) {
      setText(phrases[0]);
      return;
    }
    let phrase = 0;
    let i = 0;
    let deleting = false;
    let timer = 0;
    const step = () => {
      const current = phrases[phrase];
      i = deleting ? i - 1 : i + 1;
      setText(current.slice(0, i));
      let delay = deleting ? 32 : 58;
      if (!deleting && i === current.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && i === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 320;
      }
      timer = window.setTimeout(step, delay);
    };
    timer = window.setTimeout(step, 500);
    return () => window.clearTimeout(timer);
  }, [phrases, active]);
  return text;
}

export function Home() {
  const { projects } = useProjects();
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<{ i: number; x: number; y: number } | null>(null);
  const typed = useTypewriter(PROMPTS, !reduced);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const plateY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);

  // misregistration drifts against the pointer
  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    heroRef.current.style.setProperty("--dx", `${(nx * 18).toFixed(1)}px`);
    heroRef.current.style.setProperty("--dy", `${(ny * 15).toFixed(1)}px`);
  };

  const preview =
    hover && window.matchMedia("(pointer: fine)").matches ? projects[hover.i] : null;

  return (
    <div>
      {/* ---------------------------------------------------- HERO */}
      <section
        ref={heroRef}
        onPointerMove={onPointerMove}
        className="relative overflow-hidden border-b border-line"
      >
        <motion.img
          src={IMAGES.heroPlate}
          alt=""
          aria-hidden="true"
          style={{ y: plateY }}
          className="plate pointer-events-none absolute inset-0 h-[115%] w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper via-paper/95 to-paper/45" />
        <div className="pointer-events-none absolute inset-0 bg-paper/65 lg:hidden" />
        <div className="halftone pointer-events-none absolute inset-0 text-violet/30 opacity-50" />

        <div className="relative grid min-h-[92svh] grid-cols-1 items-center gap-6 px-5 pb-16 pt-28 sm:px-7 lg:grid-cols-12 lg:gap-4 lg:pb-20 lg:pt-32">
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: reduced ? 0 : -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-10 bg-violet" />
              <span className="mono-label text-violet">{PROFILE.role}</span>
              <span className="mono-label text-muted">— {PROFILE.city}</span>
            </motion.div>

            <motion.div style={{ y: nameY }}>
              <motion.h1
                initial={{ opacity: 0, y: reduced ? 0 : 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                className="mt-6 font-display font-extrabold leading-[0.84] tracking-[-0.05em]"
              >
                <span
                  className="riso block text-[clamp(4rem,15vw,11.5rem)]"
                  data-text="Yazid"
                  style={{ "--gx": "5px", "--gy": "5px" } as React.CSSProperties}
                >
                  Yazid
                </span>
                <span
                  className="riso riso-pink block text-[clamp(4rem,15vw,11.5rem)]"
                  data-text="Farras"
                  style={{ "--gx": "-5px", "--gy": "6px" } as React.CSSProperties}
                >
                  Farras
                </span>
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-7 max-w-lg border-l-2 border-violet pl-4 text-[1.0625rem] leading-relaxed text-ink/85 sm:text-lg"
            >
              {PROFILE.blurb}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic
                onClick={() => navigate("/portfolio")}
                className="group flex items-center gap-3 rounded-full bg-violet px-7 py-4 text-paper hover:bg-ink"
              >
                <span className="mono-label">Explore the work</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Magnetic>
              <Magnetic
                strength={0.18}
                onClick={() => navigate("/contact")}
                className="rounded-full border border-ink/30 px-7 py-4 hover:border-violet hover:text-violet"
              >
                <span className="mono-label">Start a conversation</span>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-9 flex h-6 items-center gap-2 overflow-hidden font-mono text-xs text-muted sm:text-sm"
            >
              <span className="text-aqua">›</span>
              <span className="truncate">{typed}</span>
              <span className="inline-block h-4 w-2 shrink-0 animate-pulse bg-pink" />
            </motion.div>
          </div>

          {/* 3D ink object + ID badge */}
          <motion.div
            initial={{ opacity: 0, scale: reduced ? 1 : 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
            className="relative lg:col-span-5"
          >
            <div className="relative">
              <HeroScene className="h-[280px] w-full sm:h-[360px] lg:h-[440px]" />
              <div className="pointer-events-none absolute bottom-1 right-1 text-right">
                <span className="mono-label rounded-full bg-paper/85 px-3 py-1 text-muted backdrop-blur-sm">
                  fig. 01 — ink study
                </span>
              </div>
            </div>
            <Portrait variant="badge" className="mt-5 w-full max-w-sm" />
          </motion.div>
        </div>

        {/* status rail */}
        <div className="relative grid grid-cols-2 border-t border-line sm:grid-cols-4">
          {[
            { k: "Status", v: "Open to internships" },
            { k: "Focus", v: "Web developer" },
            { k: "Stack", v: "React · TS · Vite" },
            { k: "Since", v: "2026" },
          ].map((s) => (
            <div
              key={s.k}
              className="border-b border-line px-5 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 sm:py-5 sm:last:border-r-0"
            >
              <div className="mono-label text-muted">{s.k}</div>
              <div className="mt-1.5 font-mono text-sm text-ink">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- MARQUEE */}
      <div className="overflow-hidden border-b border-line bg-violet py-3 text-paper">
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-10">
              {FOCUS.map((f) => (
                <span key={f + dup} className="mono-label flex items-center gap-10">
                  {f}
                  <span className="text-paper/70">✳</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ---------------------------------------------------- SELECTED WORK */}
      <section className="px-5 pt-20 sm:px-7 lg:pt-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mono-label text-violet">03 — Selected work</span>
            <h2 className="mt-3 max-w-xl text-[clamp(2.25rem,6vw,4.5rem)]">
              Things I made because I wanted to use them.
            </h2>
          </div>
          <button
            onClick={() => navigate("/portfolio")}
            className="link-underline mono-label flex items-center gap-2 pb-2 text-muted hover:text-ink"
          >
            All projects <ArrowUpRight size={14} />
          </button>
        </Reveal>

        <div className="mt-10">
          <DrawRule className="bg-ink/40" />
          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <button
                onClick={() => navigate("/portfolio")}
                onMouseEnter={() => setHover({ i, x: 0, y: 0 })}
                onMouseMove={(e) => setHover({ i, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setHover(null)}
                className="group flex w-full items-center gap-4 border-b border-line py-6 text-left transition-colors hover:bg-card sm:gap-8 sm:py-8"
                data-cursor
              >
                <span className="mono-label tnum w-8 shrink-0 text-violet">{p.num}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-[clamp(1.75rem,5vw,3.25rem)] font-extrabold tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2">
                    {p.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-muted transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-base">
                    {p.tagline}
                  </p>
                </div>
                <span className="mono-label hidden shrink-0 text-muted sm:block">{p.kind}</span>
                <span className="mono-label tnum hidden shrink-0 text-muted sm:block">{p.year}</span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* floating preview (fine pointers only) */}
      {preview && (
        <div
          className="pointer-events-none fixed z-30 hidden lg:block"
          style={{
            left: hover?.x ?? 0,
            top: hover?.y ?? 0,
            transform: "translate(-50%, -50%)",
          }}
        >
          <motion.img
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.3, ease: EASE }}
            src={preview.image}
            alt=""
            className="h-56 w-56 rounded-sm border border-ink/20 object-cover shadow-2xl"
          />
        </div>
      )}

      {/* ---------------------------------------------------- INTRO + CTA */}
      <section className="grid gap-10 px-5 pt-24 sm:px-7 lg:grid-cols-12 lg:gap-8 lg:pt-32">
        <Reveal className="lg:col-span-5">
          <span className="mono-label text-violet">02 — The short version</span>
          <Portrait
            variant="plate"
            caption="Yazid Farras — Indonesia"
            className="mt-5 max-w-sm lg:max-w-none"
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pt-10">
          <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.35] tracking-tight">
            I taught myself to code the slow way: one broken build at a time. What started as a
            Python script to rename 400 photos became a genuine obsession with{" "}
            <em className="text-violet not-italic">how interfaces feel</em> — the easing, the
            timing, the tiny moments where software either respects your attention or wastes it.
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            {PROFILE.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic
              onClick={() => navigate("/about")}
              strength={0.2}
              className="group flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3.5 hover:border-violet"
            >
              <span className="mono-label">Read the longer story</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="mono-label link-underline flex items-center gap-2 px-2 py-3.5 text-muted hover:text-ink"
            >
              {PROFILE.githubHandle} <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---------------------------------------------------- CTA BAND */}
      <Reveal className="mt-24 px-5 sm:px-7">
        <button
          onClick={() => navigate("/contact")}
          className="group relative block w-full overflow-hidden rounded-[28px] border border-line bg-card px-6 py-14 text-left sm:px-12 sm:py-20"
          data-cursor
        >
          <span className="halftone absolute inset-0 text-violet opacity-25" />
          <span className="relative block">
            <span className="mono-label text-violet">04 — Contact</span>
            <span className="riso mt-4 block font-display text-[clamp(2.25rem,7vw,5.5rem)] font-extrabold tracking-tight" data-text="Say hi.">
              Say hi.
            </span>
            <span className="mt-4 block max-w-md text-muted">
              Freelance, internships, or a weird idea you want to prototype — my inbox is open and
              I answer everything.
            </span>
            <span className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper transition-colors group-hover:bg-violet">
              <span className="mono-label">Open the contact page</span>
              <ArrowUpRight size={15} />
            </span>
          </span>
        </button>
      </Reveal>
    </div>
  );
}
