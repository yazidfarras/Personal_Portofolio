import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../lib/auth";
import { useProjects } from "../../lib/projects";
import { navigate } from "../../lib/router";
import { GitHubIcon } from "../../components/Icons";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const FILTERS = ["All", "Web app", "Landing page", "Tool", "Experiment", "Site"] as const;

/** Edition 02 — the portfolio as a printed index, not a card grid. */
export function PortfolioB() {
  const { projects } = useProjects();
  const { isAdmin } = useAuth();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.kind === filter)),
    [filter, projects],
  );

  const open = projects.find((p) => p.id === openId) ?? null;
  const openIndex = open ? projects.findIndex((p) => p.id === open.id) : -1;
  const totalPad = String(projects.length).padStart(2, "0");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
      if (!open || projects.length === 0) return;
      if (e.key === "ArrowRight") setOpenId(projects[(openIndex + 1) % projects.length].id);
      if (e.key === "ArrowLeft")
        setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openIndex, projects]);

  return (
    <div className="px-5 pt-28 sm:px-8 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-ink pb-8">
        <div className="flex items-center gap-4">
          <span className="mono-label text-violet">§ 03 — Portfolio</span>
          <span className="h-px flex-1 bg-ink/40" />
          <span className="mono-label tnum text-muted">{projects.length} entries</span>
          {isAdmin && (
            <button
              onClick={() => navigate("/cms")}
              className="mono-label inline-flex items-center gap-1 border border-violet px-3 py-1 text-violet transition-colors hover:bg-violet hover:text-paper"
            >
              <Plus size={12} /> CMS
            </button>
          )}
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <h1 className="riso text-[clamp(3rem,11vw,8rem)] leading-[0.92] lg:col-span-7" data-text="Index.">
            Index.
          </h1>
          <div className="lg:col-span-5 lg:pt-3">
            <p className="max-w-md leading-relaxed text-muted">
              Side projects, experiments and tools — each one built to scratch an actual itch.
              Open any line for the problem, the approach and the stack.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              {FILTERS.map((f) => {
                const active = filter === f;
                const count = f === "All" ? projects.length : projects.filter((p) => p.kind === f).length;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={`mono-label link-underline pb-1 transition-colors ${
                      active ? "text-violet" : "text-muted hover:text-ink"
                    }`}
                  >
                    {f} <span className="tnum opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------ index table */}
      <div className="mt-10 hidden grid-cols-[3rem_1fr_7rem_4rem_2rem] gap-6 border-b border-ink pb-3 sm:grid">
        <span className="mono-label text-muted">№</span>
        <span className="mono-label text-muted">Project</span>
        <span className="mono-label text-muted">Type</span>
        <span className="mono-label text-muted">Year</span>
        <span />
      </div>

      <motion.div layout>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.button
              key={p.id}
              layout
              initial={{ opacity: 0, y: reduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -10 }}
              transition={{ duration: 0.45, delay: reduced ? 0 : i * 0.04, ease: EASE }}
              onClick={() => setOpenId(p.id)}
              data-cursor
              className="group grid w-full grid-cols-[56px_1fr_auto] items-center gap-4 border-b border-line py-5 text-left transition-colors duration-300 hover:bg-ink sm:grid-cols-[3rem_1fr_7rem_4rem_2rem] sm:gap-6"
            >
              <span className="mono-label tnum hidden text-violet group-hover:text-paper/60 sm:block">
                {p.num}
              </span>

              <span className="flex min-w-0 items-center gap-4">
                <img
                  src={p.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-14 w-14 shrink-0 object-cover sm:h-16 sm:w-16"
                />
                <span className="min-w-0">
                  <span className="flex items-baseline gap-3">
                    <span className="truncate font-display text-[clamp(1.5rem,3.5vw,2.5rem)] leading-none transition-colors group-hover:text-paper">
                      {p.title}
                    </span>
                    <span className="mono-label tnum text-muted group-hover:text-paper/60 sm:hidden">
                      {p.year}
                    </span>
                  </span>
                  <span className="mt-1.5 block truncate text-sm text-muted transition-colors group-hover:text-paper/70">
                    {p.tagline}
                  </span>
                  <span className="mt-2 hidden flex-wrap gap-1.5 sm:flex">
                    {p.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="border border-line px-2 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-paper/40 group-hover:text-paper/80"
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
              </span>

              <span className="mono-label hidden text-muted transition-colors group-hover:text-paper/70 sm:block">
                {p.kind}
              </span>
              <span className="mono-label tnum hidden text-muted transition-colors group-hover:text-paper/70 sm:block">
                {p.year}
              </span>

              <ArrowUpRight
                size={18}
                className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper"
              />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-14 border border-dashed border-line px-6 py-20 text-center">
          <p className="font-display text-2xl">Nothing filed under that heading yet.</p>
          <p className="mt-2 text-sm text-muted">Try another filter.</p>
        </div>
      )}

      {/* ------------------------------------------------ dossier */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="dossier-b"
            role="dialog"
            aria-modal="true"
            aria-label={`${open.title} project details`}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
            className="fixed inset-0 z-[85] overflow-y-auto bg-paper"
          >
            <div className="mx-auto max-w-4xl px-5 pb-24 pt-6 sm:px-8">
              <div className="sticky top-0 z-10 -mx-5 mb-8 flex items-center justify-between gap-4 border-b border-ink bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
                <span className="mono-label text-muted">
                  Entry <span className="text-violet">{open.num}</span> / {totalPad}
                </span>
                <button
                  onClick={() => setOpenId(null)}
                  autoFocus
                  className="flex items-center gap-2 border border-ink/40 px-4 py-2 transition-colors hover:border-ink"
                >
                  <span className="mono-label">Close</span>
                  <X size={14} />
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: reduced ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: reduced ? 0 : 0.3, ease: EASE }}
              >
                <span className="mono-label text-violet">
                  {open.kind} · {open.year}
                </span>
                <h2 className="riso mt-4 text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95]" data-text={open.title}>
                  {open.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                  {open.tagline}
                </p>

                <div className="mt-8 border border-ink">
                  <img
                    src={open.image}
                    alt={`Illustration for ${open.title}`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                  <dl className="border-t border-ink pt-4">
                    {[
                      ["Role", "Design & build — solo"],
                      ["Type", open.kind],
                      ["Year", open.year],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-3 border-b border-line py-3">
                        <dt className="mono-label text-muted">{k}</dt>
                        <dd className="text-right text-sm">{v}</dd>
                      </div>
                    ))}
                    <div className="pt-4">
                      <dt className="mono-label text-muted">Stack</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {open.stack.map((s) => (
                          <span
                            key={s}
                            className="border border-line px-2 py-1 font-mono text-[11px] text-muted"
                          >
                            {s}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-7 border-t border-ink pt-4">
                    <div>
                      <h3 className="mono-label text-violet">The problem</h3>
                      <p className="mt-3 leading-relaxed">{open.problem}</p>
                    </div>
                    <div>
                      <h3 className="mono-label text-violet">The approach</h3>
                      <p className="mt-3 leading-relaxed">{open.approach}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {open.github && (
                        <a
                          href={open.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center gap-2 border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:border-violet hover:bg-violet"
                        >
                          <GitHubIcon size={15} />
                          <span className="mono-label">View source</span>
                        </a>
                      )}
                      {open.live && (
                        <a
                          href={open.live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center gap-2 border border-ink/40 px-6 py-3.5 transition-colors hover:border-ink"
                        >
                          <span className="mono-label">Live demo</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <nav className="mt-16 flex items-center justify-between gap-4 border-t border-ink pt-6">
                  <button
                    onClick={() =>
                      setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id)
                    }
                    className="group flex items-center gap-3 text-left"
                  >
                    <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
                    <span>
                      <span className="mono-label block text-muted">Previous</span>
                      <span className="font-display text-xl">
                        {projects[(openIndex - 1 + projects.length) % projects.length].title}
                      </span>
                    </span>
                  </button>
                  <button
                    onClick={() => setOpenId(projects[(openIndex + 1) % projects.length].id)}
                    className="group flex items-center gap-3 text-right"
                  >
                    <span>
                      <span className="mono-label block text-muted">Next</span>
                      <span className="font-display text-xl">
                        {projects[(openIndex + 1) % projects.length].title}
                      </span>
                    </span>
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </nav>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
