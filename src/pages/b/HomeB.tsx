import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FOCUS, IMAGES, PROFILE } from "../../lib/content";
import { useProjects } from "../../lib/projects";
import { navigate } from "../../lib/router";
import { HeroScene } from "../../components/HeroScene";
import { Reveal } from "../../components/Reveal";
import { useTypewriter } from "../../lib/useTypewriter";

const EASE = [0.2, 0.8, 0.2, 1] as const;

const PROMPTS = [
  "const yazid = { curious: true, shipped: 14 }",
  "npm run build && pray",
  "// TODO: learn WebGL properly this time",
];

/** Edition 02 — a centred, serif, gallery-catalogue home page. */
export function HomeB() {
  const { projects } = useProjects();
  const reduced = useReducedMotion();
  const typed = useTypewriter(PROMPTS, !reduced);

  return (
    <div>
      {/* ------------------------------------------------ HERO */}
      <section className="relative flex min-h-[94svh] flex-col overflow-hidden border-b border-ink">
        <img
          src={IMAGES.heroPlate}
          alt=""
          aria-hidden="true"
          className="plate pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-paper/80" />
        <div className="halftone pointer-events-none absolute inset-0 text-violet opacity-40" />

        <HeroScene className="pointer-events-none absolute -right-16 -bottom-16 hidden h-[360px] w-[360px] opacity-70 lg:block" />

        {/* running head */}
        <div className="relative flex items-center gap-4 px-5 pt-28 sm:px-8">
          <span className="mono-label text-violet">Edition 02 — Monograph</span>
          <span className="h-px flex-1 bg-ink/40" />
          <span className="mono-label text-muted">{PROFILE.city}</span>
        </div>

        {/* centred title block */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-14 text-center sm:px-8">
          <motion.h1
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="riso text-[clamp(3.5rem,14vw,10rem)] leading-[0.9]"
            data-text="Yazid Farras"
          >
            Yazid <span className="italic text-violet">Farras</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 flex w-full max-w-3xl items-center gap-4"
          >
            <span className="h-px flex-1 bg-ink/40" />
            <span className="mono-label whitespace-nowrap text-ink">{PROFILE.role}</span>
            <span className="h-px flex-1 bg-ink/40" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-6 max-w-xl text-center leading-relaxed text-muted"
          >
            {PROFILE.blurb}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={() => navigate("/portfolio")}
              className="group flex items-center gap-3 border border-ink bg-ink px-7 py-4 text-paper transition-colors hover:bg-violet hover:border-violet"
            >
              <span className="mono-label">Explore the work</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1.5" />
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="border border-ink/40 px-7 py-4 transition-colors hover:border-ink hover:bg-paper"
            >
              <span className="mono-label">Start a conversation</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex h-6 max-w-full items-center gap-2 overflow-hidden font-mono text-xs text-muted sm:text-sm"
          >
            <span className="text-violet">›</span>
            <span className="truncate">{typed}</span>
            <span className="inline-block h-4 w-2 shrink-0 animate-pulse bg-violet" />
          </motion.div>
        </div>

        {/* colophon */}
        <div className="relative grid grid-cols-2 border-t border-ink sm:grid-cols-4">
          {[
            { k: "Status", v: "Open to internships" },
            { k: "Focus", v: "web developer" },
            { k: "Stack", v: "React · TS · Vite" },
            { k: "Since", v: "2026" },
          ].map((s, i) => (
            <div
              key={s.k}
              className={`border-ink/40 px-5 py-4 sm:px-8 sm:border-b-0 ${i % 2 === 0 ? "border-r" : ""
                } ${i < 2 ? "border-b" : ""} ${i === 1 ? "sm:border-r" : ""}`}
            >
              <div className="mono-label text-muted">{s.k}</div>
              <div className="mt-1.5 font-mono text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ NOW BAND */}
      <div className="overflow-hidden border-b border-ink bg-ink py-3.5 text-paper">
        <p className="mono-label px-5 text-center sm:px-8">
          Now — {FOCUS.join(" · ")}
        </p>
      </div>

      {/* ------------------------------------------------ INDEX OF WORK */}
      <section className="px-5 pt-16 sm:px-8 lg:pt-24">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <div>
            <span className="mono-label text-violet">§ 01</span>
            <h2 className="mt-3 max-w-2xl text-[clamp(2.25rem,6vw,4.5rem)]">
              Selected work, in order of making.
            </h2>
          </div>
          <button
            onClick={() => navigate("/portfolio")}
            className="link-underline mono-label text-muted hover:text-ink"
          >
            Full index — {projects.length} entries
          </button>
        </Reveal>

        <div className="mt-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04} amount={0.3}>
              <button
                onClick={() => navigate("/portfolio")}
                data-cursor
                className="group grid w-full grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-line py-5 text-left transition-colors duration-300 hover:bg-ink sm:grid-cols-[96px_1fr_auto] sm:gap-7 sm:py-7"
              >
                <img
                  src={p.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-16 w-16 object-cover sm:h-24 sm:w-24"
                />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <span className="mono-label tnum text-violet group-hover:text-paper/60">
                      {p.num}
                    </span>
                    <h3 className="truncate font-display text-[clamp(1.6rem,4vw,2.75rem)] leading-none transition-colors group-hover:text-paper">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-2 truncate text-sm text-muted transition-colors group-hover:text-paper/70">
                    {p.tagline}
                  </p>
                  <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
                    {p.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="border border-line px-2 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-paper/40 group-hover:text-paper/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className="mono-label tnum text-muted transition-colors group-hover:text-paper/70">
                    {p.year}
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ STATEMENT */}
      <section className="grid gap-10 px-5 pt-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:pt-28">
        <Reveal className="lg:col-span-7">
          <span className="mono-label text-violet">§ 02 — In short</span>
          <p className="mt-5 text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.25]">
            I taught myself to code the slow way — one broken build at a time. What began as a
            script to rename 400 photos became an obsession with{" "}
            <span className="italic text-violet">how interfaces feel</span>.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <dl className="border-t border-ink">
            {[
              ["Based", PROFILE.city],
              ["Writing code since", "2021"],
              ["Primary stack", "React · TypeScript · Vite"],
              ["Currently learning", "WebGL & shader maths"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                <dt className="mono-label text-muted">{k}</dt>
                <dd className="text-right text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <button
            onClick={() => navigate("/about")}
            className="group mt-6 flex items-center gap-3 border border-ink/40 px-6 py-3.5 transition-colors hover:border-ink"
          >
            <span className="mono-label">Read the longer story</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </section>

      {/* ------------------------------------------------ CTA */}
      <Reveal className="mt-24 px-5 sm:px-8">
        <button
          onClick={() => navigate("/contact")}
          data-cursor
          className="group relative block w-full overflow-hidden bg-ink px-6 py-16 text-left text-paper sm:px-12 sm:py-24"
        >
          <span className="halftone absolute inset-0 text-paper opacity-25" />
          <span className="relative block">
            <span className="mono-label text-paper/60">§ 03 — Contact</span>
            <span className="mt-4 block font-display text-[clamp(2.5rem,9vw,7rem)] leading-none">
              Say hi. <span className="italic text-paper/50">→</span>
            </span>
            <span className="mt-5 block max-w-md text-sm leading-relaxed text-paper/70">
              Freelance, internships, or a strange idea worth prototyping — the inbox is open and
              everything gets an answer.
            </span>
          </span>
        </button>
      </Reveal>
    </div>
  );
}
