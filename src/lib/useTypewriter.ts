import { useEffect, useState } from "react";

/** Types, pauses, deletes, and moves on to the next line. */
export function useTypewriter(phrases: string[], active = true) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active) {
      setText(phrases[0]);
      return;
    }
    let phrase = 0;
    let i = 0;
    let deleting = false;
    let timer = 0;

    const step = () => {
      const current = phrases[phrase];
      i = deleting ? i - 1 : i + 1;
      setText(current.slice(0, i));
      let delay = deleting ? 32 : 58;
      if (!deleting && i === current.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && i === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 320;
      }
      timer = window.setTimeout(step, delay);
    };

    timer = window.setTimeout(step, 500);
    return () => window.clearTimeout(timer);
  }, [phrases, active]);

  return text;
}
