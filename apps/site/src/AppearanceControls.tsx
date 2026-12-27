import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import {
  BRANDS,
  setAppearance,
  toggleMode,
  useAppearance,
  useScheme,
  watchAppearance,
} from "./appearance";

/**
 * The site header's appearance controls: a theme picker and a light/dark button. They set
 * the landing page, the docs and every example at once, and the browser keeps the choice.
 * The mode follows the system until someone presses the button.
 */
export function AppearanceControls() {
  // Follow changes made in another tab, and the system setting while the mode is "system".
  useEffect(() => watchAppearance(), []);
  return (
    <div className="appearance">
      <ThemePicker />
      <ModeToggle />
    </div>
  );
}

function ModeToggle() {
  const scheme = useScheme();
  const label = scheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      className="appearance__button appearance__mode"
      aria-label={label}
      title={label}
      onClick={toggleMode}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        aria-hidden="true"
        className="appearance__icon"
      >
        {/* The icon shows the mode the button switches to, as Fabric's top bar does. */}
        {scheme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
        )}
      </svg>
    </button>
  );
}

function ThemePicker() {
  const { brand } = useAppearance();
  const scheme = useScheme();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = BRANDS.find((b) => b.value === brand) ?? BRANDS[0];

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onFocus = (event: FocusEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  // Arrow keys move between themes, Home and End jump, Escape closes.
  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = [
      ...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? []),
    ];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const go = (i: number) => items[(i + items.length) % items.length]?.focus();
    if (event.key === "ArrowDown") go(at + 1);
    else if (event.key === "ArrowUp") go(at - 1);
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(items.length - 1);
    else if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") event.preventDefault();
      close(event.key === "Escape");
      return;
    } else return;
    event.preventDefault();
  };

  return (
    <div className="appearance__picker" ref={root}>
      <button
        ref={button}
        type="button"
        className="appearance__button appearance__theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        aria-label={`Theme: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="appearance__swatch" style={{ background: current.color[scheme] }} />
        <span aria-hidden="true">{current.label}</span>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
          className="appearance__icon"
        >
          <path d="m7 10 5 5 5-5" />
        </svg>
      </button>
      {open && (
        <div
          ref={menu}
          id={`${id}-menu`}
          role="menu"
          aria-label="Theme"
          className="appearance__menu"
          onKeyDown={onMenuKey}
        >
          {BRANDS.map((b) => (
            <button
              key={b.value}
              type="button"
              role="menuitemradio"
              aria-checked={b.value === brand}
              tabIndex={b.value === brand ? 0 : -1}
              className="appearance__item"
              onClick={() => {
                setAppearance({ brand: b.value });
                close(true);
              }}
            >
              <span className="appearance__swatch" style={{ background: b.color[scheme] }} />
              {b.label}
              {b.value === brand && (
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  aria-hidden="true"
                  className="appearance__icon appearance__check"
                >
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
