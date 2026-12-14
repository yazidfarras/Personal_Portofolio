import { INTERESTS, PORTRAIT, PROFILE, SKILLS, TIMELINE } from "../../lib/content";
import { Reveal } from "../../components/Reveal";

/** Edition 02 — a catalogue spread: image plate, tables, leader-dot rows. */
export function AboutB() {
  return (
    <div className="px-5 pt-28 sm:px-8 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-ink pb-8">
        <div className="flex items-center gap-4">
          <span className="mono-label text-violet">§ 02 — About</span>
          <span className="h-px flex-1 bg-ink/40" />
          <span className="mono-label text-muted">Plate 02</span>
        </div>
        <h1 className="riso mt-7 text-[clamp(3rem,11vw,8rem)] leading-[0.92]" data-text="Learning in public.">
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
              <dt className="text-muted">Since</dt>
              <dd className="tnum">2021</dd>
            </div>
            <div className="flex justify-between gap-4 sm:justify-end">
              <dt className="text-muted">Languages</dt>
              <dd>ID · EN</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ------------------------------------------------ bio spread */}
      <section className="grid gap-10 pt-14 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-[6px] translate-y-[6px] border border-violet"
              />
              <div className="relative overflow-hidden border border-ink">
                <img
                  src={PORTRAIT.src}
                  alt={PORTRAIT.alt}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <figcaption className="mono-label mt-3 text-muted">{PORTRAIT.caption}</figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <span className="mono-label text-violet">§ 01 — Bio</span>
          <p className="mt-5 text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.35]">
            I got into programming for the same reason most people do: I wanted something to exist
            that didn't exist yet, and it turned out I could make it before lunch.
          </p>
          <div className="mt-6 space-y-5 leading-relaxed text-muted">
            <p>
              The first thing I ever shipped was a script that renamed 400 holiday photos in one
              run. It took twenty minutes to write and saved an afternoon. That ratio — a little
              effort multiplied by a machine — is still the whole drug for me.
            </p>
            <p>
              Two years later I built my first real interface: a hiking site for a friend's group,
              in plain HTML, with a hand-rolled slideshow that broke in Safari. I fixed it, then
              spent the next month reading other people's CSS to understand why theirs were
              shorter than mine. That's when React and TypeScript clicked — not because they're
              clever, but because they make other people's thinking readable.
            </p>
            <p>
              These days I care less about which library is fashionable and more about the parts
              nobody demos: focus rings that make sense, motion that explains a state change, a
              loading skeleton that doesn't jump. I keep a list of interfaces that wasted my time
              and try not to build any of them.
            </p>
            <p>
              I'm currently teaching myself WebGL and shader maths, contributing small fixes to
              open source, and looking for a team where code review is a conversation rather than
              a verdict.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------ journey table */}
      <section className="pt-20">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <div>
            <span className="mono-label text-violet">§ 02 — Journey</span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)]">The route so far</h2>
          </div>
          <span className="mono-label text-muted">2021 → 2025</span>
        </Reveal>

        <div className="mt-2">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05} amount={0.3}>
              <article className="group grid gap-2 border-b border-line py-6 transition-colors hover:bg-card sm:grid-cols-[6rem_1fr] sm:gap-8">
                <div className="mono-label tnum text-violet">{t.year}</div>
                <div>
                  <h3 className="font-display text-2xl leading-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                    {t.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ skills, leader rows */}
      <section className="pt-20">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <div>
            <span className="mono-label text-violet">§ 03 — Craft</span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)]">What's on the bench</h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Percentages are self-assessed against what I could ship unsupervised today — an honest
            estimate, not a certification.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {SKILLS.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.07}>
              <div className="flex items-baseline gap-3 border-b border-line pb-3">
                <span className="mono-label tnum text-violet">0{gi + 1}</span>
                <h3 className="font-display text-xl">{group.label}</h3>
              </div>
              <ul className="mt-4 space-y-3.5">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-baseline">
                    <span className="text-sm">{item.name}</span>
                    <span className="leader" aria-hidden="true" />
                    <span className="tnum font-mono text-xs text-muted">{item.level}%</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ interests */}
      <section className="pt-20">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-4">
          <div>
            <span className="mono-label text-violet">§ 04 — Off the clock</span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)]">The other half of the head</h2>
          </div>
        </Reveal>

        <ul className="grid sm:grid-cols-2">
          {INTERESTS.map((it, i) => (
            <Reveal
              as="li"
              key={it.title}
              delay={i * 0.06}
              className="border-b border-line py-7 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
            >
              <span className="mono-label tnum text-violet">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl">{it.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{it.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ closing */}
      <Reveal className="mt-24 border-t border-ink pt-8">
        <p className="max-w-3xl text-[clamp(1.5rem,3.6vw,2.75rem)] leading-[1.15]">
          Want the long version? There's a résumé, a GitHub full of half-finished ideas, and an
          inbox that's usually open.
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="link-underline mono-label mt-6 inline-block text-violet"
        >
          {PROFILE.email}
        </a>
      </Reveal>
    </div>
  );
}
