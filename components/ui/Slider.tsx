"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";

type Props = {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  format: (n: number) => string;
};

/** Drag the slider, or click the figure and type an exact value. */
export function Slider({ label, value, onChange, min, max, step = 1, format }: Props) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const justFocused = useRef(false);
  const part = Math.min(1, Math.max(0, (value - min) / (max - min)));
  // The thumb centre travels 12px in from each end, so the fill has to as well.
  const fill = `calc(12px + ${part.toFixed(4)} * (100% - 24px))`;

  const commit = () => {
    // Accepts 2500000, 25,00,000, 25 lakh, 25 L and 1.5 crore.
    const text = (draft ?? "").toLowerCase();
    const unit = /cr/.test(text) ? 1e7 : /\d\s*l/.test(text) ? 1e5 : 1;
    const n = Number(text.replace(/[^0-9.]/g, "")) * unit;
    if (/\d/.test(text) && Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
    setDraft(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-muted">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${label}, type a value`}
          value={draft ?? format(value)}
          onFocus={(e) => {
            flushSync(() => setDraft(String(value)));
            e.currentTarget.select();
            justFocused.current = true;
          }}
          onMouseUp={(e) => {
            // Keep the figure selected after the click that focused it.
            if (justFocused.current) e.preventDefault();
            justFocused.current = false;
          }}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          className="figure -mr-2 w-28 shrink-0 rounded-lg border border-transparent bg-transparent px-2 py-1 text-right text-lg transition-colors hover:border-line focus:border-brand focus:bg-page"
        />
      </div>
      <input
        id={id}
        type="range"
        className="range mt-1.5"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": fill } as CSSProperties}
      />
    </div>
  );
}
