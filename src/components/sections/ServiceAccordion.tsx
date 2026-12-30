"use client";

import { useId, useState } from "react";

import type { Home } from "@/lib/content";

/**
 * The services accordion. One row is open at a time.
 *
 * With a mouse, moving over a row opens it and closes the one that was open
 * (Duminda, 2026-12-30). The last row opened stays open when the pointer
 * leaves, so the page does not jump. Touch and keyboard open a row by
 * tapping or pressing it.
 *
 * Every row's text is always in the HTML (a closed row is only squeezed to
 * zero height), so search engines read all four.
 */
export function ServiceAccordion({
  items,
}: {
  items: Home["services"]["items"];
}) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <div className="mt-(--spacing-8) border-b border-hairline">
      {items.map((service, index) => {
        const isOpen = index === open;
        const panelId = `${id}-panel-${index}`;
        const buttonId = `${id}-button-${index}`;

        return (
          // The hover area is the whole row, panel included. When the row
          // above closes, this row slides up under the pointer; the panel
          // keeps the pointer inside it so the next row does not open too.
          <div
            key={service.title}
            className="border-t border-hairline"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpen(index);
            }}
          >
            <h3 className="type-section-title text-ink">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(index)}
                className="flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-(--spacing-6) py-(--spacing-4) text-left"
              >
                <span className="flex items-baseline gap-(--spacing-6) text-pretty">
                  <span
                    aria-hidden="true"
                    className="type-label text-brand-700"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service.title}
                </span>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`shrink-0 transition-transform duration-(--duration-base) motion-reduce:transition-none ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="M4 7l6 6 6-6" />
                </svg>
              </button>
            </h3>

            {/* Height animates through grid rows (0fr to 1fr). `inert`
              keeps a closed panel away from screen readers. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-(--duration-base) ease-(--ease-out-expo) motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="max-w-[760px] pb-(--spacing-8) md:pl-(--spacing-12)">
                  <p className="type-section-text text-pretty text-ink">
                    {service.text}
                  </p>
                  <p className="type-body-sm mt-(--spacing-3) text-pretty text-ink-muted">
                    {service.covers.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
