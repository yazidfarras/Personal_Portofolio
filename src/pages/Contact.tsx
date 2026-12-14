import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE, SOCIALS } from "../lib/content";
import { GitHubIcon } from "../components/Icons";
import { Portrait } from "../components/Portrait";
import { DrawRule, Reveal } from "../components/Reveal";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const SUBJECTS = ["A project", "A collaboration", "An internship", "Just saying hi"] as const;

type Errors = Partial<Record<"name" | "email" | "message" | "subject", string>>;

function validate(v: {
  name: string;
  email: string;
  message: string;
  subject: string;
}): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please give me at least two characters to go on.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "That address doesn't look complete — check the @ and the domain.";
  if (!v.subject) e.subject = "Pick one so I know what this is about.";
  if (v.message.trim().length < 12)
    e.message = `A little more detail, please — ${Math.max(0, 12 - v.message.trim().length)} characters to go.`;
  return e;
}

export function Contact() {
  const reduced = useReducedMotion();
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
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

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((s) => ({ ...s, [k]: ev.target.value }));

  const blur = (k: keyof typeof values) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!valid || status !== "idle") return;
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 950);
  };

  const field =
    "w-full rounded-[14px] border bg-card px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted/70 outline-none transition-all duration-300 focus:border-violet";

  const err = (k: keyof Errors) =>
    touched[k] && errors[k]
      ? "border-pink"
      : touched[k]
        ? "border-line"
        : "border-line";

  return (
    <div className="px-5 pt-28 sm:px-7 lg:pt-32">
      {/* ------------------------------------------------ masthead */}
      <header className="border-b border-line pb-10">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-violet" />
          <span className="mono-label text-violet">04 — Contact</span>
        </div>
        <h1 className="riso mt-6 text-[clamp(3rem,12vw,9rem)] font-extrabold" data-text="Say hi.">
          Say hi.
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted">
          No contact form black hole. Tell me what you're building, or what you're stuck on —
          I read everything and reply within a couple of days.
        </p>
      </header>

      <div className="grid gap-14 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* ------------------------------------------------ left: details */}
        <div>
          <Reveal>
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-[1.15] tracking-tight">
              The fastest route is email. The interesting route is telling me about a weird idea.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-8">
            <div className="flex items-center gap-4">
              <Portrait variant="avatar" />
              <div className="min-w-0">
                <span className="block truncate font-display text-lg font-extrabold tracking-tight">
                  {PROFILE.name}
                </span>
                <span className="mono-label text-muted">{PROFILE.role}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center justify-between gap-4 border-y border-line py-5"
              data-cursor
            >
              <span className="flex min-w-0 items-center gap-3">
                <Mail size={16} className="shrink-0 text-violet" />
                <span className="truncate font-mono text-sm sm:text-base">{PROFILE.email}</span>
              </span>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet"
              />
            </a>
          </Reveal>

          <ul className="mt-2">
            {SOCIALS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={0.1 + i * 0.06}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:bg-card"
                  data-cursor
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
              </Reveal>
            ))}
          </ul>

          {/* local time card */}
          <Reveal delay={0.3} className="mt-8">
            <div className="relative overflow-hidden rounded-[18px] border border-line bg-card p-6">
              <span className="halftone absolute inset-0 text-violet opacity-20" />
              <div className="relative flex items-end justify-between gap-4">
                <div>
                  <span className="mono-label text-muted">Local time — Asia/Jakarta</span>
                  <div className="tnum mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {clock || "--:--:--"}
                  </div>
                </div>
                <div className="text-right">
                  <span className="mono-label text-muted">Weather in my head</span>
                  <div className="mt-2 font-mono text-sm text-aqua">clear · shipping</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ------------------------------------------------ right: form */}
        <div>
          <div className="flex items-center gap-3">
            <span className="mono-label text-violet">Write a note</span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">All fields required</span>
          </div>

          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="receipt"
                initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative mt-6 overflow-hidden rounded-[18px] border border-aqua bg-card p-7"
                role="status"
              >
                <motion.span
                  initial={{ scale: reduced ? 1 : 1.6, opacity: 0, rotate: reduced ? -8 : -18 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  transition={{ delay: reduced ? 0 : 0.25, type: "spring", stiffness: 220, damping: 14 }}
                  className="absolute right-5 top-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-aqua text-aqua"
                >
                  <Check size={30} strokeWidth={3} />
                </motion.span>

                <span className="mono-label text-aqua">Message queued</span>
                <h2 className="mt-4 max-w-xs text-3xl font-extrabold leading-none">
                  Got it, {values.name.split(" ")[0] || "friend"}.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Your note is in the outbox. In this demo nothing actually leaves the browser —
                  for a real reply, send it straight to{" "}
                  <a href={`mailto:${PROFILE.email}`} className="text-violet underline underline-offset-4">
                    {PROFILE.email}
                  </a>
                  .
                </p>

                <div className="mt-6 border-t border-dashed border-line pt-4 font-mono text-xs text-muted">
                  <div className="flex justify-between">
                    <span>FROM</span>
                    <span className="text-ink">{values.email}</span>
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span>SUBJECT</span>
                    <span className="text-ink">{values.subject}</span>
                  </div>
                  <div className="mt-1 flex justify-between">
                    <span>LENGTH</span>
                    <span className="tnum text-ink">{values.message.trim().length} chars</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setValues({ name: "", email: "", subject: "", message: "" });
                    setTouched({});
                    setStatus("idle");
                  }}
                  className="mono-label mt-7 rounded-full border border-ink/30 px-6 py-3 transition-colors hover:border-violet hover:text-violet"
                >
                  Write another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-6 space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mono-label text-muted">
                      Your name
                    </label>
                    <input
                      id="name"
                      value={values.name}
                      onChange={set("name")}
                      onBlur={blur("name")}
                      placeholder="Yazid Farras"
                      aria-invalid={Boolean(showError("name"))}
                      aria-describedby={showError("name") ? "name-err" : undefined}
                      className={`mt-2 ${field} ${err("name")}`}
                    />
                    {showError("name") && (
                      <p id="name-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mono-label text-muted">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      onBlur={blur("email")}
                      placeholder="yazid@studio.id"
                      aria-invalid={Boolean(showError("email"))}
                      aria-describedby={showError("email") ? "email-err" : undefined}
                      className={`mt-2 ${field} ${err("email")}`}
                    />
                    {showError("email") && (
                      <p id="email-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mono-label text-muted">
                    What's this about?
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="subject"
                      value={values.subject}
                      onChange={set("subject")}
                      onBlur={blur("subject")}
                      aria-invalid={Boolean(showError("subject"))}
                      className={`w-full appearance-none rounded-[14px] border bg-card px-4 py-3.5 text-[0.95rem] outline-none transition-all duration-300 focus:border-violet ${err(
                        "subject",
                      )} ${values.subject ? "text-ink" : "text-muted"}`}
                    >
                      <option value="">Choose a subject…</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                      ▾
                    </span>
                  </div>
                  {showError("subject") && (
                    <p role="alert" className="mt-2 font-mono text-xs text-pink">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="message" className="mono-label text-muted">
                      Message
                    </label>
                    <span className="tnum font-mono text-xs text-muted">
                      {values.message.length} chars
                    </span>
                  </div>
                  <textarea
                    id="message"
                    rows={6}
                    value={values.message}
                    onChange={set("message")}
                    onBlur={blur("message")}
                    placeholder="I'm building a thing that…"
                    aria-invalid={Boolean(showError("message"))}
                    aria-describedby={showError("message") ? "message-err" : undefined}
                    className={`mt-2 resize-none ${field} ${err("message")}`}
                  />
                  {showError("message") && (
                    <p id="message-err" role="alert" className="mt-2 font-mono text-xs text-pink">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex items-center gap-3 rounded-full bg-violet px-7 py-4 text-paper transition-colors hover:bg-ink disabled:opacity-60"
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
      </div>

      <DrawRule className="mt-24 bg-ink/40" />
      <Reveal className="py-10">
        <p className="max-w-4xl text-[clamp(1.5rem,4vw,3rem)] font-display font-extrabold leading-[1.1] tracking-tight">
          Indonesia-based, timezone <span className="tnum text-violet">WIB</span>, awake for most of
          it.
        </p>
      </Reveal>
    </div>
  );
}
