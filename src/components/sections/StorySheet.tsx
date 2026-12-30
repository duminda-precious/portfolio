"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { buttonClasses } from "@/components/primitives/ButtonLink";
import type { Home } from "@/lib/content";

import { StoryPlayer } from "./StoryPlayer";

type SheetState = "closed" | "open" | "mini";

/**
 * "Hear the longer story": the button in Home's About section, and the
 * bottom sheet it opens (2026-12-30). The sheet replaced the /about page;
 * it holds the same headline, recording and transcript.
 *
 * Three states:
 * - closed: only the button is on the page.
 * - open: a modal sheet over a dimmed page. Focus is trapped in it and the
 *   page behind does not scroll.
 * - mini: a slim player bar pinned to the bottom. The page is usable.
 *
 * Clicking outside the open sheet (or pressing Esc) follows the audio:
 * playing → the sheet shrinks to the bar and the story keeps going;
 * not playing → the sheet goes away. The X always closes it and stops the
 * audio.
 *
 * One StoryPlayer stays mounted across open and mini, so the recording never
 * restarts when the sheet changes size.
 *
 * ⚠️ The blue field and dark-glass player are carried over from the old
 * About page. The look is Duminda's call.
 */
export function StorySheet({
  label,
  story,
}: {
  label: string;
  story: Home["about"]["story"];
}) {
  const [state, setState] = useState<SheetState>("closed");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(false);
  const titleId = useId();

  const open = state === "open";
  const mini = state === "mini";

  const close = useCallback(() => {
    playingRef.current = false;
    setState("closed");
    triggerRef.current?.focus();
  }, []);

  /** Outside click and Esc: keep the story going if it is playing. */
  const dismiss = useCallback(() => {
    if (playingRef.current) {
      setState("mini");
      triggerRef.current?.focus();
    } else {
      close();
    }
  }, [close]);

  const onPlayingChange = useCallback((playing: boolean) => {
    playingRef.current = playing;
  }, []);

  /* While open: lock the page scroll, move focus in, trap Tab, Esc dismisses. */
  useEffect(() => {
    if (!open) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, dismiss]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setState("open")}
        className={buttonClasses("quiet")}
      >
        {label}
      </button>

      {state !== "closed"
        ? createPortal(
            <>
              {open ? (
                <div
                  aria-hidden="true"
                  onClick={dismiss}
                  className="sheet-backdrop fixed inset-0 z-(--z-lightbox) bg-ink/40"
                />
              ) : null}

              <div
                ref={panelRef}
                tabIndex={-1}
                role={open ? "dialog" : "region"}
                aria-modal={open || undefined}
                aria-labelledby={open ? titleId : undefined}
                aria-label={mini ? "Story player" : undefined}
                className={
                  open
                    ? "sheet-panel fixed inset-x-0 bottom-0 z-(--z-lightbox) mx-auto max-h-[90dvh] max-w-(--container-max) overflow-y-auto rounded-t-[20px] bg-brand-500 px-(--spacing-4) pt-(--spacing-3) pb-(--spacing-6) text-cream outline-none md:px-(--spacing-8) [&_:focus-visible]:outline-(--color-cream)"
                    : "fixed inset-x-0 bottom-0 z-(--z-lightbox) mx-auto max-w-(--container-max) rounded-t-[12px] bg-brand-500 px-(--spacing-3) py-(--spacing-2) text-cream shadow-[0_-8px_24px_rgb(0_0_0/0.18)] outline-none [&_:focus-visible]:outline-(--color-cream)"
                }
              >
                <div className={open ? "mx-auto max-w-[960px]" : "hidden"}>
                  {/* The grab handle is decoration: the sheet is not draggable. */}
                  <div
                    aria-hidden="true"
                    className="mx-auto h-1 w-10 rounded-full bg-cream/40"
                  />
                  <div className="mt-(--spacing-4) flex items-start justify-between gap-(--spacing-4)">
                    <h2 id={titleId} className="type-h2 text-pretty text-cream">
                      {story.title}
                    </h2>
                    <IconButton label="Close the story" onClick={close}>
                      <path d="M5 5l10 10M15 5L5 15" />
                    </IconButton>
                  </div>
                </div>

                <div
                  className={
                    open
                      ? "mx-auto mt-(--spacing-6) max-w-[960px]"
                      : "mx-auto flex max-w-[960px] items-center gap-(--spacing-2)"
                  }
                >
                  {mini ? (
                    <IconButton
                      label="Open the story"
                      onClick={() => setState("open")}
                    >
                      <path d="M4 13l6-6 6 6" />
                    </IconButton>
                  ) : null}

                  <div className="min-w-0 grow">
                    <StoryPlayer
                      src={story.audio}
                      paragraphs={story.paragraphs}
                      compact={mini}
                      onPlayingChange={onPlayingChange}
                    />
                  </div>

                  {mini ? (
                    <IconButton label="Close the story" onClick={close}>
                      <path d="M5 5l10 10M15 5L5 15" />
                    </IconButton>
                  ) : null}
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-cream hover:bg-cream/15"
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        {children}
      </svg>
    </button>
  );
}
