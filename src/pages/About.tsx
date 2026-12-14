import { motion, useReducedMotion } from "framer-motion";
import { IMAGES, INTERESTS, PORTRAIT, PROFILE, SKILLS, TIMELINE } from "../lib/content";
import { DrawRule, Reveal } from "../components/Reveal";
import { Portrait } from "../components/Portrait";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function About() {
  const reduced = useReducedMotion();

  return (
    <div className="px-5 pt-28 sm:px-7 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-line pb-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-violet" />
          <span className="mono-label text-violet">02 — About</span>
        </div>
        <h1 className="riso mt-6 text-[clamp(3rem,12vw,9rem)] font-extrabold" data-text="Learning in public.">
          Learning in public.
        </h1>
        <div className="mt-7 grid gap-6 sm:grid-cols-3">
          <p className="text-sm leading-relaxed text-muted sm:col-span-2 sm:text-base">
            Semua bukan hanya tentang belajar tetapi tentang bagaimana cara kita mengambil pengalaman dari pembelajaran tersebut, dan juga jika yang telah di pelajari sudah lupa tetapi untuk membantu nanti nya mengingat kembali apa yang di pelajari
          </p>
          <dl className="space-y-2 font-mono text-xs sm:text-right">
            <div className="flex justify-between gap-4 sm:justify-end">
              <dt className="text-muted">Based</dt>
              <dd>{PROFILE.city}</dd>
            </div>
            <div className="flex justify-between gap-4 sm:justify-end">
              <dt className="text-muted">Writing code since</dt>
              <dd className="tnum">2026</dd>
            </div>
            <div className="flex justify-between gap-4 sm:justify-end">
              <dt className="text-muted">Languages</dt>
              <dd>ID · EN</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ------------------------------------------------ timeline + prose */}
      <section className="grid gap-12 pt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* sticky field notes */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="mono-label text-muted">Education notes — my journey</span>
          <ol className="mt-5 border-l border-line">
            {TIMELINE.map((t, i) => (
              <Reveal
                as="li"
                key={t.year}
                delay={i * 0.06}
                amount={0.4}
                className="group relative pb-7 pl-6"
              >
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-violet bg-paper transition-colors duration-300 group-hover:bg-violet" />
                <div className="flex items-baseline gap-3">
                  <span className="tnum font-mono text-sm font-medium text-violet">{t.year}</span>
                  <span className="h-px flex-1 bg-line" />
                </div>
                <h3 className="mt-2 font-display text-lg font-extrabold tracking-tight">
                  {t.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.body}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-8 overflow-hidden rounded-sm border border-line">
            <img
              src={IMAGES.desk}
              alt="Risograph illustration of a desk with mechanical keyboard, lamp and notebooks"
              className="h-40 w-full object-cover"
              loading="lazy"
            />
            <div className="border-t border-line bg-card px-4 py-3">
              <span className="mono-label text-muted">fig. 03 — the workstation, Indonesia</span>
            </div>
          </div>
        </div>

        {/* prose */}
        <div className="max-w-[62ch]">
          <p className="text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.4] tracking-tight">
            I got into programming for the same reason most people do: I wanted something to
            exist that didn't exist yet, and it turned out I could make it before lunch.
          </p>
          <div className="mt-6 space-y-5 leading-relaxed text-ink/80">
            <p>
              The first thing I ever shipped was a script that renamed 400 holiday photos in one
              run. It took twenty minutes to write and saved an afternoon. That ratio — a little
              effort multiplied by a machine — is still the whole drug for me.
            </p>
            <p>
              Two years later I built my first real interface: a hiking site for a friend's
              group, in plain HTML, with a hand-rolled slideshow that broke in Safari. I fixed
              it, then spent the next month reading other people's CSS trying to understand why
              their versions were shorter than mine. That's when React and TypeScript clicked —
              not because they're clever, but because they make other people's thinking readable.
            </p>
            <p>
              These days I care less about which library is fashionable and more about the parts
              nobody demos: focus rings that make sense, motion that explains a state change,
              a loading skeleton that doesn't jump. I keep a list of interfaces that wasted my
              time and try not to build any of them.
            </p>
            <p>
              I'm currently teaching myself WebGL and shader maths, contributing small fixes to
              open source, and looking for a team where code review is a conversation rather
              than a verdict.
            </p>
          </div>

          <Portrait variant="plate" caption={PORTRAIT.caption} className="mt-10 max-w-sm" />
        </div>
      </section>

      {/* ------------------------------------------------ skills board */}
      <section className="pt-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mono-label text-violet">Skills — measured honestly</span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)]">What's on the bench</h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Percentages are self-assessed against what I could ship unsupervised today — not a
            certification, just an honest estimate.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {SKILLS.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.08}>
              <div className="flex items-center gap-3">
                <span className="mono-label tnum text-violet">0{gi + 1}</span>
                <h3 className="font-display text-xl font-extrabold tracking-tight">
                  {group.label}
                </h3>
                <span className="h-px flex-1 bg-line" />
              </div>

              <ul className="mt-5 space-y-4">
                {group.items.map((item, i) => (
                  <li key={item.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className="tnum font-mono text-xs text-muted">{item.level}%</span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-paper-2">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            i % 3 === 0
                              ? "var(--c-violet)"
                              : i % 3 === 1
                                ? "var(--c-pink)"
                                : "var(--c-aqua)",
                        }}
                        initial={{ width: reduced ? `${item.level}%` : 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: reduced ? 0 : 1,
                          delay: reduced ? 0 : 0.1 + i * 0.09,
                          ease: EASE,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ interests */}
      <section className="pt-24">
        <Reveal>
          <span className="mono-label text-violet">Off the clock</span>
          <h2 className="mt-3 max-w-2xl text-[clamp(2rem,5vw,3.5rem)]">
            The other half of the head.
          </h2>
        </Reveal>
        <DrawRule className="mt-8 bg-ink/40" />
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {INTERESTS.map((it, i) => (
            <Reveal
              as="li"
              key={it.title}
              delay={i * 0.07}
              className="group h-full border-b border-line py-7 lg:transition-colors lg:hover:bg-card"
            >
              <span className="mono-label tnum text-pink">0{i + 1}</span>
              <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight transition-transform duration-500 group-hover:-translate-y-0.5">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ closing */}
      <Reveal className="mt-24 border-t border-line pt-10">
        <p className="max-w-3xl text-[clamp(1.5rem,3.4vw,2.75rem)] font-display font-extrabold leading-[1.1] tracking-tight">
          Want the long version? There's a résumé, a GitHub full of half-finished ideas, and a
          inbox that's usually open.
        </p>
      </Reveal>
    </div>
  );
}
