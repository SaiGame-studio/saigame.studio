"use client";
// Reader text size for /blog/<slug>/ posts: TextSizeControl ([-] 17px [+]) in the post header changes the size,
// TextSizeBody applies it to the post body. The choice is shared by every post and kept in localStorage.
// Sizes are rem steps, so they still follow the visitor's browser font setting.
import { useSyncExternalStore } from "react";
import s from "./BlogPost.module.css";

const STORAGE_KEY = "blogTextStep";
const CHANGE_EVENT = "blog-text-step";
/** the body's default size, as in BlogPost.module.css */
const BASE_REM = 1.08;
const STEP_REM = 0.125;
const MIN_STEP = -1;
const MAX_STEP = 5;

const clampStep = (step: number) => Math.min(MAX_STEP, Math.max(MIN_STEP, Math.round(step)));

function readStep(): number {
  try {
    const value = Number(window.localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(value) ? clampStep(value) : 0;
  } catch {
    return 0;
  }
}

function writeStep(step: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(step));
  } catch {
    /* storage unavailable: the size still changes for this page */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** the stored step; the server and the first client render use the default */
const useStep = () => useSyncExternalStore(subscribe, readStep, () => 0);

const noSubscribe = () => () => {};
const readRootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const useRootPx = () => useSyncExternalStore(noSubscribe, readRootPx, () => 16);

const sizeRem = (step: number) => BASE_REM + step * STEP_REM;

export function TextSizeBody({ className, children }: { className: string; children: React.ReactNode }) {
  const step = useStep();
  const style = { "--post-text-size": `${sizeRem(step)}rem` } as React.CSSProperties;
  return <div className={className} style={style}>{children}</div>;
}

type Labels = { group: string; smaller: string; larger: string };

function Icon({ plus = false }: { plus?: boolean }) {
  return (
    <svg className={s.textSizeIcon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={plus ? "M3 8h10M8 3v10" : "M3 8h10"} />
    </svg>
  );
}

export function TextSizeControl({ labels }: { labels: Labels }) {
  const step = useStep();
  const rootPx = useRootPx();
  const px = Math.round(sizeRem(step) * rootPx);

  return (
    <div className={s.textSize} role="group" aria-labelledby="text-size-label">
      <span id="text-size-label" className={s.textSizeLabel}>{labels.group}</span>
      <button type="button" className={s.textSizeButton} aria-label={labels.smaller} disabled={step <= MIN_STEP} onClick={() => writeStep(step - 1)}>
        <Icon />
      </button>
      <output className={s.textSizeValue} aria-live="polite">{px}px</output>
      <button type="button" className={s.textSizeButton} aria-label={labels.larger} disabled={step >= MAX_STEP} onClick={() => writeStep(step + 1)}>
        <Icon plus />
      </button>
    </div>
  );
}
