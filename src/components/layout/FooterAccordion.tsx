"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";

const DESKTOP = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getSnapshot = () => window.matchMedia(DESKTOP).matches;
const getServerSnapshot = () => false;

/**
 * A footer column that is a dropdown on mobile and a plain, always-open list
 * on desktop. The links stay in the page HTML either way, so search engines
 * and screen readers still see them.
 */
export default function FooterAccordion({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isDesktop = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div
      className="footer-acc"
      data-open={isDesktop || open}
    >
      <h2 className="footer-title">
        {isDesktop ? (
          title
        ) : (
          <button
            type="button"
            className="footer-acc-trigger"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {title}
            <ChevronDown
              size={18}
              aria-hidden
              className="footer-acc-icon"
            />
          </button>
        )}
      </h2>

      <div
        id={panelId}
        className="footer-acc-panel"
      >
        <div className="footer-acc-inner">{children}</div>
      </div>
    </div>
  );
}
