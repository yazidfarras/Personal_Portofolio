import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { GitHubIcon } from "../../components/Icons";
import { PROFILE, SOCIALS } from "../../lib/content";
import { Reveal } from "../../components/Reveal";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const SUBJECTS = ["A project", "A collaboration", "An internship", "Just saying hi"] as const;

type Errors = Partial<Record<"name" | "email" | "message" | "subject", string>>;

function validate(v: { name: string; email: string; message: string; subject: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please give me at least two characters to go on.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "That address doesn't look complete — check the @ and the domain.";
  if (!v.subject) e.subject = "Pick one so I know what this is about.";
  if (v.message.trim().length < 12)
    e.message = `A little more detail — ${Math.max(0, 12 - v.message.trim().length)} characters to go.`;
  return e;
}

/** Edition 02 — a centred, printed-form contact page. */
export function ContactB() {
  const reduced = useReducedMotion();
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Jakarta",
        }).format(new Date()),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const errors = validate(values);
  const showError = (k: keyof Errors) => (touched[k] ? errors[k] : undefined);
  const valid = Object.keys(errors).length === 0;

  const set =
    (k: keyof typeof values) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((s) => ({ ...s, [k]: ev.target.value }));

  const blur = (k: keyof typeof values) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!valid || status !== "idle") return;
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 950);
  };

  const line = (k: keyof Errors) =>
    `w-full border-b bg-transparent px-0 py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-violet ${
      touched[k] && errors[k] ? "border-pink" : "border-ink/35"
    }`;

  const label = "mono-label text-muted";

  return (
    <div className="px-5 pt-28 sm:px-8 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-ink pb-8">
        <div className="flex items-center gap-4">
          <span className="mono-label text-violet">§ 04 — Contact</span>
          <span className="h-px flex-1 bg-ink/40" />
          <span className="mono-label tnum text-muted">{clock || "--:--"} WIB</span>
        </div>
        <h1 className="riso mt-7 text-[clamp(3rem,12vw,8.5rem)] leading-[0.92]" data-text="Say hi.">
          Say hi.
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted">
          No contact-form black hole. Tell me what you're building, or what you're stuck on — I
          read everything and reply within a couple of days.
        </p>
      </header>

      <div className="mx-auto mt-14 max-w-3xl">
        {/* ------------------------------------------------ statement */}
        <Reveal>
          <p className="text-center font-display text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.2]">
            The fastest route is email. The interesting route is telling me about a{" "}
            <span className="italic text-violet">weird idea</span>.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor
            className="group flex items-center justify-between gap-4 border-y border-ink py-5"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail size={16} className="shrink-0 text-violet" />
              <span className="truncate font-mono text-sm sm:text-base">{PROFILE.email}</span>
            </span>
            <ArrowUpRight
              size={18}
              className="shrink-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet"
            />
          </a>
        </Reveal>

        {/* ------------------------------------------------ form card */}
        <Reveal delay={0.1} className="mt-10">
          <div className="border border-ink p-6 sm:p-9">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span className="mono-label text-violet">Message form</span>
              <span className="h-px flex-1 bg-line" />
              <span className="mono-label text-muted">All fields required</span>
            </div>

            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="filed"
                  initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="pt-8"
                  role="status"
                >
                  <div className="flex items-start gap-4">
                    <motion.span
                      initial={{ scale: reduced ? 1 : 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1, rotate: -6 }}
                      transition={{
                        delay: reduced ? 0 : 0.2,
                        type: "spring",
                        stiffness: 240,
                        damping: 15,
                      }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-aqua text-aqua"
                    >
                      <Check size={26} strokeWidth={3} />
                    </motion.span>
                    <div>
                      <span className="mono-label text-aqua">Filed</span>
                      <h2 className="mt-3 text-4xl leading-none">
                        Got it, {values.name.split(" ")[0] || "friend"}.
                      </h2>
                    </div>
                  </div>

                  <p className="mt-6 leading-relaxed text-muted">
                    Your note is in the outbox. In this demo nothing leaves the browser — for a
                    real reply, send it straight to{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-violet underline underline-offset-4"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>

                  <dl className="mt-7 border-t border-line pt-4 font-mono text-xs">
                    {[
                      ["From", values.email],
                      ["Subject", values.subject],
                      ["Length", `${values.message.trim().length} chars`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-line py-2">
                        <dt className="text-muted">{k.toUpperCase()}</dt>
                        <dd className="text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <button
                    onClick={() => {
                      setValues({ name: "", email: "", subject: "", message: "" });
                      setTouched({});
                      setStatus("idle");
                    }}
                    className="mono-label mt-7 border border-ink/40 px-6 py-3 transition-colors hover:border-ink"
                  >
                    Write another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form-b"
                  onSubmit={submit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-7 pt-7"
                >
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="b-name" className={label}>
                        Your name
                      </label>
                      <input
                        id="b-name"
                        value={values.name}
                        onChange={set("name")}
                        onBlur={blur("name")}
                        placeholder="Yazid Farras"
                        aria-invalid={Boolean(showError("name"))}
                        aria-describedby={showError("name") ? "b-name-err" : undefined}
                        className={`mt-1 ${line("name")}`}
                      />
                      {showError("name") && (
                        <p id="b-name-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="b-email" className={label}>
                        Email
                      </label>
                      <input
                        id="b-email"
                        type="email"
                        value={values.email}
                        onChange={set("email")}
                        onBlur={blur("email")}
                        placeholder="yazid@studio.id"
                        aria-invalid={Boolean(showError("email"))}
                        aria-describedby={showError("email") ? "b-email-err" : undefined}
                        className={`mt-1 ${line("email")}`}
                      />
                      {showError("email") && (
                        <p id="b-email-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="b-subject" className={label}>
                      What's this about?
                    </label>
                    <select
                      id="b-subject"
                      value={values.subject}
                      onChange={set("subject")}
                      onBlur={blur("subject")}
                      aria-invalid={Boolean(showError("subject"))}
                      className={`mt-1 appearance-none ${line("subject")} ${
                        values.subject ? "text-ink" : "text-muted"
                      }`}
                    >
                      <option value="">Choose a subject…</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {showError("subject") && (
                      <p role="alert" className="mt-2 font-mono text-xs text-pink">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="b-message" className={label}>
                        Message
                      </label>
                      <span className="tnum font-mono text-xs text-muted">
                        {values.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="b-message"
                      rows={5}
                      value={values.message}
                      onChange={set("message")}
                      onBlur={blur("message")}
                      placeholder="I'm building a thing that…"
                      aria-invalid={Boolean(showError("message"))}
                      aria-describedby={showError("message") ? "b-message-err" : undefined}
                      className={`mt-1 resize-none ${line("message")}`}
                    />
                    {showError("message") && (
                      <p id="b-message-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group flex items-center gap-3 border border-ink bg-ink px-7 py-4 text-paper transition-colors hover:border-violet hover:bg-violet disabled:opacity-60"
                    >
                      <span className="mono-label">
                        {status === "sending" ? "Sending…" : "Send the note"}
                      </span>
                      <Send
                        size={15}
                        className={`transition-transform duration-300 ${
                          status === "sending" ? "animate-ping" : "group-hover:translate-x-1"
                        }`}
                      />
                    </button>
                    <p className="font-mono text-xs text-muted" aria-live="polite">
                      {status === "sending"
                        ? "Ink is drying…"
                        : valid
                          ? "Ready to send."
                          : "Fix the marked fields to send."}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* ------------------------------------------------ socials table */}
        <Reveal delay={0.14} className="mt-12">
          <div className="flex items-center gap-4 border-b border-ink pb-3">
            <span className="mono-label text-violet">Elsewhere</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  data-cursor
                  className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:bg-card"
                >
                  <span className="flex items-center gap-3">
                    {s.label === "GitHub" && <GitHubIcon size={15} className="text-violet" />}
                    <span className="mono-label text-muted group-hover:text-ink">{s.label}</span>
                  </span>
                  <span className="flex items-center gap-3 font-mono text-sm">
                    {s.handle}
                    <ArrowUpRight
                      size={15}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mono-label mt-6 text-center text-muted">
            Indonesia — {clock || "--:--"} — replies within 48h
          </p>
        </Reveal>
      </div>
    </div>
  );
}
