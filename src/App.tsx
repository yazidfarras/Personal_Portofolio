import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pencil } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Footer, MarginRail, TopNav } from "./components/Chrome";
import { Cursor } from "./components/Cursor";
import { Sidebar } from "./components/Sidebar";
import { AuthProvider, useAuth } from "./lib/auth";
import { DesignProvider, useDesign } from "./lib/design";
import { ProjectsProvider } from "./lib/projects";
import { navigate, useRoute } from "./lib/router";
import { ThemeProvider } from "./lib/theme";
import { About } from "./pages/About";
import { Cms } from "./pages/Cms";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Portfolio } from "./pages/Portfolio";
import { AboutB } from "./pages/b/AboutB";
import { ContactB } from "./pages/b/ContactB";
import { HomeB } from "./pages/b/HomeB";
import { PortfolioB } from "./pages/b/PortfolioB";

const EASE = [0.2, 0.8, 0.2, 1] as const;

function Pages() {
  const route = useRoute();
  const { option } = useDesign();
  const { isAdmin } = useAuth();
  const reduced = useReducedMotion();
  const [wipe, setWipe] = useState<number | null>(null);
  const b = option === "b";

  // Shortcut: Ctrl+Shift+E / Cmd+Shift+E to jump straight into CMS
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        navigate(route === "/cms" ? "/portfolio" : "/cms");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [route, option]);

  useLayoutEffect(() => {
    if (reduced) return;
    setWipe((k) => (k ?? 0) + 1);
    const t = window.setTimeout(() => setWipe(null), 1000);
    return () => window.clearTimeout(t);
  }, [route, option, reduced]);

  const page =
    route === "/cms" ? (
      <Cms />
    ) : route === "/about" ? (
      b ? (
        <AboutB />
      ) : (
        <About />
      )
    ) : route === "/portfolio" ? (
      b ? (
        <PortfolioB />
      ) : (
        <Portfolio />
      )
    ) : route === "/contact" ? (
      b ? (
        <ContactB />
      ) : (
        <Contact />
      )
    ) : b ? (
      <HomeB />
    ) : (
      <Home />
    );

  return (
    <>
      <Cursor />
      <div className="grain-layer" aria-hidden="true" />

      <a
        href="#main"
        className="mono-label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-violet focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      {b ? <Sidebar route={route} /> : <MarginRail route={route} />}
      <TopNav route={route} />

      <div className={b ? "lg:pl-64" : "lg:pl-[76px]"}>
        <main id="main">
          <motion.div
            key={`${route}-${option}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduced ? 0 : 0.16, ease: EASE }}
          >
            {page}
          </motion.div>
        </main>
        <Footer />
      </div>

      {/* Quick floating shortcut when logged in as CMS admin */}
      {isAdmin && route !== "/cms" && (
        <button
          onClick={() => navigate("/cms")}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-violet bg-violet px-4 py-2.5 text-paper shadow-lg transition-colors hover:bg-ink hover:border-ink"
          title="Buka CMS Portfolio (Ctrl+Shift+E)"
        >
          <Pencil size={13} />
          <span className="mono-label">Kelola CMS</span>
        </button>
      )}

      {/* riso sheet passing over the page on navigation */}
      <AnimatePresence>
        {wipe !== null && (
          <motion.div
            key={wipe}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[80] bg-violet"
            initial={{ x: "-100%" }}
            animate={{ x: ["-100%", "0%", "0%", "100%"] }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.95, times: [0, 0.4, 0.55, 1], ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="halftone absolute inset-0 text-paper opacity-25" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DesignProvider>
        <AuthProvider>
          <ProjectsProvider>
            <Pages />
          </ProjectsProvider>
        </AuthProvider>
      </DesignProvider>
    </ThemeProvider>
  );
}
