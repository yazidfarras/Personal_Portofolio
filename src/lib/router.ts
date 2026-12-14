import { useEffect, useState } from "react";
import type { Route } from "./content";

const VALID: Route[] = ["/", "/about", "/portfolio", "/contact", "/cms"];

function readHash(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  const path = raw === "" ? "/" : raw.startsWith("/") ? raw : `/${raw}`;
  if (path === "/admin") return "/cms";
  return (VALID as string[]).includes(path) ? (path as Route) : "/";
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? "/" : readHash(),
  );

  useEffect(() => {
    const onHash = () => setRoute(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return route;
}

export function navigate(to: Route) {
  if (readHash() === to) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = to === "/" ? "/" : to;
}
