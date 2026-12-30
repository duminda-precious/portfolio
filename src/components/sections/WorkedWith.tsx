import type { Home } from "@/lib/content";

/**
 * "Worked with" (motion-led messaging, 2026-12-30).
 *
 * The proof straight after the hero: the client names on one horizontal
 * line that scrolls sideways in an endless loop. A client with a logo file
 * shows its logo (in one ink colour); one without shows its name as text.
 *
 * How the loop works (CSS only, see `.marquee` in globals.css): the list is
 * rendered twice side by side and the pair slides left by exactly one
 * list's width, so the second copy lands where the first one started.
 *
 * - The second copy is hidden from screen readers, so each name is read once.
 * - Hovering or tabbing into the strip pauses it.
 * - With reduced motion on, the strip stops, the copy goes away and the
 *   names wrap onto as many lines as they need.
 */
export function WorkedWith({ data }: { data: Home["workedWith"] }) {
  return (
    <section aria-labelledby="worked-with-heading">
      {/* A small label, not a full heading: the names are the content. */}
      <h2 id="worked-with-heading" className="type-body-sm text-ink-muted">
        {data.heading}
      </h2>

      <div className="marquee type-title mt-(--spacing-4) font-bold text-ink">
        <div className="marquee-track">
          {[false, true].map((isCopy) => (
            // role="list" because Safari drops list semantics once the
            // bullets are removed.
            <ul
              key={isCopy ? "copy" : "names"}
              role={isCopy ? undefined : "list"}
              aria-hidden={isCopy || undefined}
              className={isCopy ? "marquee-group marquee-copy" : "marquee-group"}
            >
              {data.names.map(({ name, logo }) => (
                <li key={name} className="marquee-item">
                  {logo ? (
                    // Plain <img>: tiny files already in their final form
                    // (one ink colour, trimmed, transparent).
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logo.src}
                      alt={name}
                      width={logo.width}
                      height={logo.height}
                      loading="lazy"
                      decoding="async"
                      className="marquee-logo"
                      style={{ height: `${logo.displayRem}rem` }}
                    />
                  ) : (
                    // A name with no logo: small, so a long name does not
                    // take more room than the logos beside it.
                    <span className="type-body-sm font-bold">{name}</span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
