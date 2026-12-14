import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Two editions of the same portfolio.
 *  a — "Clean":     neutral surfaces, one blue accent, quiet texture.
 *  b — "Monograph": different shell, serif display, index-table layouts.
 */
export type Option = "a" | "b";

const STORAGE_KEY = "design-option";

const DesignCtx = createContext<{ option: Option; setOption: (o: Option) => void }>({
  option: "a",
  setOption: () => {},
});

function readOption(): Option {
  if (typeof window === "undefined") return "a";
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === "a" || v === "b") return v;
  } catch {
    /* storage unavailable */
  }
  return "a";
}

export function DesignProvider({ children }: { children: ReactNode }) {
  const [option, setOption] = useState<Option>(readOption);

  useEffect(() => {
    document.documentElement.dataset.option = option;
    try {
      window.localStorage.setItem(STORAGE_KEY, option);
    } catch {
      /* storage unavailable — option still applies for this session */
    }
  }, [option]);

  const value = useMemo(() => ({ option, setOption }), [option]);
  return <DesignCtx.Provider value={value}>{children}</DesignCtx.Provider>;
}

export const useDesign = () => useContext(DesignCtx);
