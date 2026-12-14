import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Lock, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, PROFILE, SOCIALS, type Route } from "../lib/content";
import { navigate } from "../lib/router";
import { useTheme } from "../lib/theme";
import { Mark } from "./Mark";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/* ------------------------------------------------------------------ */
/*  The printed spine: fixed margin rail carrying the section marker   */
/* ------------------------------------------------------------------ */
export function MarginRail({ route }: { route: Route }) {
  const { theme, toggle } = useTheme();
  const active =
    route === "/cms"
      ? { id: "/cms" as Route, label: "CMS", num: "CMS" }
      : (NAV.find((n) => n.id === route) ?? NAV[0]);
  const indexNum =
    route === "/cms"
      ? "++"
      : String(NAV.findIndex((n) => n.id === route) + 1).padStart(2, "0");

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[76px] flex-col items-center justify-between border-r border-line bg-paper/85 py-6 backdrop-blur-sm lg:flex">
      <button
        onClick={() => navigate("/")}
        aria-label="Go to home"
        className="transition-transform duration-300 hover:scale-110"
      >
        <Mark size={30} />
      </button>

      <div className="flex flex-col items-center gap-5">
        <span className="h-16 w-px bg-line" />
        <span
          className="mono-label whitespace-nowrap text-muted"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {active.num} — {active.label}
        </span>
        <span className="h-16 w-px bg-line" />
        <span className="mono-label tnum text-violet" aria-hidden="true">
          {indexNum}
        </span>
      </div>

      <button
        onClick={toggle}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="group relative flex h-14 w-8 items-center justify-center rounded-full border border-line bg-card"
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute h-6 w-6 rounded-full bg-violet"
          style={{ top: theme === "dark" ? 4 : 30, left: 4 }}
        />
        <span className="relative z-10 flex h-6 w-6 items-center justify-center text-paper">
          {theme === "dark" ? <Moon size={13} /> : <Sun size={13} />}
        </span>
      </button>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */
export function TopNav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("");
  const { theme, toggle } = useTheme();
  const reduced = useReducedMotion();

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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: Route) => {
    setOpen(false);
    navigate(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 lg:pl-[76px]">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <div
            className={`hidden items-center gap-3 transition-opacity duration-300 sm:flex ${
              open ? "opacity-0" : ""
            }`}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-aqua" />
            <span className="mono-label text-muted">
              {PROFILE.city.split(",")[0]} <span className="tnum text-ink">{clock}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* desktop pill */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 rounded-full border border-line bg-card/75 p-1.5 backdrop-blur-md lg:flex"
            >
              {NAV.map((item) => {
                const isActive = item.id === route;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className="relative rounded-full px-4 py-2"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-ink"
                        className="absolute inset-0 rounded-full bg-violet"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span
                      className={`mono-label relative z-10 transition-colors duration-300 ${
                        isActive ? "text-paper" : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="mr-1.5 opacity-60">{item.num}</span>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            <button
              onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/75 text-ink backdrop-blur-md transition-colors hover:border-violet"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 items-center gap-2 rounded-full border border-line bg-card/75 px-4 backdrop-blur-md transition-colors hover:border-violet lg:hidden"
            >
              {open ? <X size={15} /> : <Menu size={15} />}
              <span className="mono-label">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-violet px-6 pb-10 pt-24 text-paper lg:hidden"
          >
            <nav aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
                  onClick={() => go(item.id)}
                  className="flex w-full items-baseline gap-4 border-b border-paper/25 py-5 text-left"
                >
                  <span className="mono-label opacity-70">{item.num}</span>
                  <span
                    className={`font-display text-5xl font-extrabold tracking-tight ${
                      item.id === route ? "underline decoration-[3px] underline-offset-8" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-1"
            >
              <span className="mono-label opacity-70">Say hello</span>
              <a href={`mailto:${PROFILE.email}`} className="font-mono text-lg underline underline-offset-4">
                {PROFILE.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer className="mt-28 border-t border-line px-5 pb-28 pt-10 sm:px-7">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <div className="flex items-center gap-3">
            <Mark size={26} />
            <span className="font-display text-lg font-extrabold tracking-tight">{PROFILE.name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Built with React, TypeScript and far too many easing curves. Set in Bricolage Grotesque
            &amp; Instrument Sans, printed in two inks.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => navigate(n.id)}
              className="link-underline w-fit text-left text-sm text-muted transition-colors hover:text-ink"
            >
              <span className="mono-label mr-2 text-violet">{n.num}</span>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              className="link-underline w-fit text-sm text-muted transition-colors hover:text-ink"
            >
              {s.label} <span className="font-mono text-xs text-violet">{s.handle}</span>
            </a>
          ))}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-card transition-colors hover:border-violet"
          aria-label="Back to top"
        >
          <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-1" />
        </button>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="mono-label text-muted">
          © {new Date().getFullYear()} {PROFILE.name} — Indonesia
        </span>
        <div className="flex items-center gap-4">
          <span className="mono-label text-muted">Two-ink risograph edition</span>
          <button
            onClick={() => navigate("/cms")}
            className="mono-label inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-muted transition-colors hover:border-violet hover:text-violet"
            title="Buka CMS Portfolio (Ctrl+Shift+E)"
          >
            <Lock size={11} />
            CMS
          </button>
        </div>
      </div>
    </footer>
  );
}
