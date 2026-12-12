"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type IntroState = { done: boolean; finish: () => void };
const IntroContext = createContext<IntroState>({ done: true, finish: () => {} });

/** Lets page sections hold their entrance animation until the first-visit loader lifts. */
export function IntroProvider({ children }: { children: ReactNode }) {
  // The inline head script marks returning visitors before paint. `done` only gates
  // animation effects (never markup), so reading it on the client can't cause a hydration mismatch.
  const [done, setDone] = useState(() => typeof document !== "undefined" && restoreHtmlFlags());

  const finish = useCallback(() => setDone(true), []);
  return <IntroContext.Provider value={{ done, finish }}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);

export const INTRO_KEY = "dc-intro-seen";

/**
 * Re-applies the head script's <html> flags. A client-side locale switch re-renders <html>
 * with only its server className, wiping `js` and `intro-seen`; without this the loader
 * replays and scrolling locks on every language change. Returns whether the intro was seen.
 */
export function restoreHtmlFlags(): boolean {
  const d = document.documentElement;
  d.classList.add("js");
  let seen = d.classList.contains("intro-seen");
  if (!seen) {
    try {
      seen = !!localStorage.getItem(INTRO_KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      seen = true;
    }
    if (seen) d.classList.add("intro-seen");
  }
  return seen;
}

/** Runs in <head> before paint: hides the loader for returning visitors, flags JS, and adds a 2.2s failsafe. */
export const introHeadScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${INTRO_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen');return;}}catch(e){d.classList.add('intro-seen');return;}setTimeout(function(){d.classList.add('intro-seen');},2200);})();`;
