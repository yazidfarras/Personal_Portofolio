import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, PROFILE, type Route } from "../lib/content";
import { navigate } from "../lib/router";
import { useTheme } from "../lib/theme";
import { Mark } from "./Mark";

/**
 * Edition 02 shell: a fixed table-of-contents sidebar instead of the
 * printed spine + floating pill used by edition 01.
 */
export function Sidebar({ route }: { route: Route }) {
  const { theme, toggle } = useTheme();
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
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col justify-between border-r border-line bg-paper lg:flex">
      <div>
        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center gap-3 border-b border-line px-7 py-6 text-left transition-colors hover:bg-card"
        >
          <Mark size={26} />
          <span>
            <span className="block font-display text-lg leading-none">{PROFILE.name}</span>
            <span className="mono-label mt-1.5 block text-muted">{PROFILE.role}</span>
          </span>
        </button>

        <nav aria-label="Primary" className="py-5">
          <div className="mono-label px-7 pb-3 text-muted">Contents</div>
          {NAV.map((item) => {
            const active = item.id === route;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                aria-current={active ? "page" : undefined}
                className="group relative flex w-full items-baseline gap-3 px-7 py-2.5 text-left"
              >
                {active && (
                  <motion.span
                    layoutId="toc-ink"
                    className="absolute left-0 top-0 h-full w-[3px] bg-violet"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span
                  className={`mono-label tnum transition-colors ${
                    active ? "text-violet" : "text-muted"
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`font-display text-2xl leading-tight transition-all duration-300 group-hover:translate-x-1 ${
                    active ? "italic text-violet" : "text-ink"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-line px-7 py-5">
        <div className="mono-label text-muted">Indonesia</div>
        <div className="tnum mt-1 font-mono text-sm">{clock || "--:--"}</div>
        <button
          onClick={toggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="mt-4 flex w-full items-center justify-between rounded-full border border-line px-4 py-2.5 transition-colors hover:border-violet"
        >
          <span className="mono-label text-muted">
            {theme === "dark" ? "Dark" : "Light"}
          </span>
          {theme === "dark" ? <Moon size={14} className="text-violet" /> : <Sun size={14} className="text-violet" />}
        </button>
        <a
          href={`mailto:${PROFILE.email}`}
          className="link-underline mt-4 block font-mono text-xs text-muted hover:text-ink"
        >
          {PROFILE.email}
        </a>
      </div>
    </aside>
  );
}
