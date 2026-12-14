import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../lib/auth";
import { useProjects } from "../lib/projects";
import { navigate } from "../lib/router";
import { GitHubIcon } from "../components/Icons";
import { Magnetic } from "../components/Magnetic";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const FILTERS = ["All", "Web app", "Landing page", "Tool", "Experiment", "Site"] as const;

/* ---------- card that tilts toward the pointer like a lifted sheet ---- */
function TiltCard({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick: () => void;
}) {
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 8).toFixed(
      2,
    )}deg) translateY(-6px)`;
  };

  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      data-cursor
      className={`group relative cursor-pointer transition-transform duration-500 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] tracking-wide text-muted transition-colors group-hover:border-violet/50 group-hover:text-ink">
      {children}
    </span>
  );
}

export function Portfolio() {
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
    <div className="px-5 pt-28 sm:px-7 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-line pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-violet" />
            <span className="mono-label text-violet">03 — Portfolio</span>
          </div>
          {isAdmin && (
            <button
              onClick={() => navigate("/cms")}
              className="mono-label inline-flex items-center gap-1.5 rounded-full border border-violet bg-violet/10 px-4 py-2 text-violet transition-colors hover:bg-violet hover:text-paper"
            >
              <Plus size={13} /> Tambah / Kelola Karya
            </button>
          )}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <h1
            className="riso text-[clamp(3rem,11vw,8.5rem)] font-extrabold lg:col-span-7"
            data-text={`${projects.length} things.`}
          >
            {projects.length} things.
          </h1>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="max-w-md leading-relaxed text-muted">
              Side projects, experiments and tools — each one built to scratch an actual itch.
              Open any card for the problem, the approach and the stack.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={`mono-label rounded-full border px-4 py-2 transition-all duration-300 ${
                      active
                        ? "border-violet bg-violet text-paper"
                        : "border-line text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {f}
                    <span className="ml-1.5 opacity-60">
                      {f === "All"
                        ? projects.length
                        : projects.filter((p) => p.kind === f).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------ project grid */}
      <motion.div layout className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const featured = p.featured && filter === "All";
            return (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: reduced ? 0 : 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -14 }}
                transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.05, ease: EASE }}
                className={featured ? "lg:col-span-2" : i % 2 === 1 ? "lg:mt-14" : ""}
              >
                <TiltCard
                  onClick={() => setOpenId(p.id)}
                  className="h-full rounded-[22px] border border-line bg-card p-3 sm:p-4"
                >
                  <div
                    className={`relative overflow-hidden rounded-[14px] border border-line ${
                      featured ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={`Risograph illustration for ${p.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 font-mono text-[11px] tracking-wide text-ink backdrop-blur">
                      {p.num} · {p.kind}
                    </span>
                    <span className="absolute inset-0 bg-violet/0 transition-colors duration-500 group-hover:bg-violet/12" />
                  </div>

                  <div className="px-1 pb-1 pt-4 sm:px-2">
                    <div className="flex items-start justify-between gap-3">
                      <h2
                        className={`font-display font-extrabold tracking-tight ${
                          featured ? "text-[clamp(1.75rem,4vw,3rem)]" : "text-2xl sm:text-3xl"
                        }`}
                      >
                        {p.title}
                      </h2>
                      <span className="mono-label tnum shrink-0 pt-2 text-muted">{p.year}</span>
                    </div>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {featured ? p.description : p.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {p.stack.slice(0, featured ? 5 : 3).map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                      <span className="ml-auto flex items-center gap-3">
                        <span className="mono-label text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          Open
                        </span>
                        <ArrowUpRight
                          size={18}
                          className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet"
                        />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-16 rounded-[22px] border border-dashed border-line px-6 py-20 text-center">
          <p className="font-display text-2xl font-extrabold">Nothing printed in that ink yet.</p>
          <p className="mt-2 text-sm text-muted">Try another filter — or check back soon.</p>
        </div>
      )}

      {/* ------------------------------------------------ dossier overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="dossier"
            role="dialog"
            aria-modal="true"
            aria-label={`${open.title} project details`}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
            className="fixed inset-0 z-[85] overflow-y-auto bg-paper"
          >
            <div className="mx-auto max-w-5xl px-5 pb-24 pt-6 sm:px-8">
              <div className="sticky top-0 z-10 -mx-5 mb-6 flex items-center justify-between gap-4 border-b border-line bg-paper/90 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
                <span className="mono-label text-muted">
                  Project dossier <span className="text-violet">{open.num}</span> / {totalPad}
                </span>
                <button
                  onClick={() => setOpenId(null)}
                  className="flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-violet hover:text-violet"
                  autoFocus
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
                <span className="mono-label text-violet">{open.kind} · {open.year}</span>
                <h2 className="riso mt-4 text-[clamp(2.5rem,9vw,6rem)] font-extrabold" data-text={open.title}>
                  {open.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85 sm:text-xl">
                  {open.tagline}
                </p>

                <div className="mt-8 overflow-hidden rounded-[18px] border border-line">
                  <img
                    src={open.image}
                    alt={`Risograph illustration for ${open.title}`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                  <dl className="space-y-4 border-t border-line pt-5">
                    <div>
                      <dt className="mono-label text-muted">Role</dt>
                      <dd className="mt-1 text-sm">Design & build — solo</dd>
                    </div>
                    <div>
                      <dt className="mono-label text-muted">Type</dt>
                      <dd className="mt-1 text-sm">{open.kind}</dd>
                    </div>
                    <div>
                      <dt className="mono-label text-muted">Year</dt>
                      <dd className="tnum mt-1 text-sm">{open.year}</dd>
                    </div>
                    <div>
                      <dt className="mono-label text-muted">Stack</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {open.stack.map((s) => (
                          <Chip key={s}>{s}</Chip>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-7 border-t border-line pt-5">
                    <div>
                      <h3 className="mono-label text-violet">The problem</h3>
                      <p className="mt-3 leading-relaxed text-ink/85">{open.problem}</p>
                    </div>
                    <div>
                      <h3 className="mono-label text-violet">The approach</h3>
                      <p className="mt-3 leading-relaxed text-ink/85">{open.approach}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {open.github && (
                        <Magnetic
                          href={open.github}
                          strength={0.16}
                          className="flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-paper hover:bg-violet"
                        >
                          <GitHubIcon size={15} />
                          <span className="mono-label">View source</span>
                        </Magnetic>
                      )}
                      {open.live && (
                        <Magnetic
                          href={open.live}
                          strength={0.16}
                          className="flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3.5 hover:border-violet hover:text-violet"
                        >
                          <span className="mono-label">Live demo</span>
                          <ArrowUpRight size={15} />
                        </Magnetic>
                      )}
                    </div>
                  </div>
                </div>

                <nav className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6">
                  <button
                    onClick={() =>
                      setOpenId(projects[(openIndex - 1 + projects.length) % projects.length].id)
                    }
                    className="group flex items-center gap-3 text-left"
                  >
                    <ArrowLeft size={18} className="text-muted transition-transform group-hover:-translate-x-1" />
                    <span>
                      <span className="mono-label block text-muted">Previous</span>
                      <span className="font-display text-lg font-extrabold tracking-tight">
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
                      <span className="font-display text-lg font-extrabold tracking-tight">
                        {projects[(openIndex + 1) % projects.length].title}
                      </span>
                    </span>
                    <ArrowRight size={18} className="text-muted transition-transform group-hover:translate-x-1" />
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
