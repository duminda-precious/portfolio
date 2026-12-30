import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/primitives/ButtonLink";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import type { Home, Project } from "@/lib/content";

import { ServiceAccordion } from "./ServiceAccordion";
import { StorySheet } from "./StorySheet";

/**
 * The text sections of the single-page Home, in scroll order: Services,
 * Quotes, About, Contact. Layout from the wireframe Duminda approved on
 * 2026-12-30 (six sections: hero, worked with, work, services, about,
 * contact).
 *
 * Sections the menu jumps to carry `scroll-mt` so the fixed header does not
 * cover their heading.
 */

const ANCHOR_OFFSET = "scroll-mt-(--spacing-24)";

/**
 * 4. Services: an accordion of four rows, then the non-motion side note as
 * a smaller two-column block so it never reads as a fifth service.
 *
 * The rows live in ServiceAccordion (opens on hover, one at a time).
 */
export function Services({
  data,
  also,
}: {
  data: Home["services"];
  also: { project: Project; name: string }[];
}) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={ANCHOR_OFFSET}
    >
      <SectionHeading id="services-heading">{data.heading}</SectionHeading>

      <ServiceAccordion items={data.items} />

      {/* The side note: the statement on the left, the three case studies
        on the right as rows split by hairlines, each a whole-row link with
        an arrow that nudges on hover. No underlines. Everything here is at
        body size or smaller, a clear step below the service names, so it
        never reads as a fifth service. */}
      <div className="mt-(--spacing-8) grid grid-cols-1 gap-(--spacing-6) lg:mt-(--spacing-12) lg:grid-cols-2 lg:gap-(--spacing-16)">
        <div>
          <p className="type-label text-brand-700 uppercase">
            {data.also.label}
          </p>
          <p className="type-body mt-(--spacing-2) max-w-[420px] text-pretty text-ink">
            {data.also.text}
          </p>
        </div>

        <div>
          {/* No visible label above the rows (Duminda, 2026-12-30); screen
            readers still get one. */}
          <ul
            role="list"
            aria-label={data.also.linksLabel}
            className="border-b border-hairline"
          >
            {also.map(({ project, name }) => (
              <li key={project.slug} className="border-t border-hairline">
                <Link
                  href={`/work/${project.slug}`}
                  data-cursor="cta"
                  data-cursor-label="View case study"
                  className="group/also flex items-center justify-between gap-(--spacing-4) py-(--spacing-3) no-underline"
                >
                  <span className="type-body-sm text-ink transition-colors duration-(--duration-fast) group-hover/also:text-brand-700">
                    {name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="type-body-sm text-brand-700 transition-transform duration-(--duration-fast) group-hover/also:translate-x-1 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * Client quotes, under the work. Renders nothing until the content file has
 * a real one (the schema refuses bracket placeholders).
 */
export function Quotes({ quotes }: { quotes: Home["quotes"] }) {
  if (quotes.length === 0) return null;

  return (
    <ul role="list" className="space-y-(--spacing-8)">
      {quotes.map((quote) => (
        <li
          key={`${quote.name}-${quote.company}`}
          className="border-t border-hairline pt-(--spacing-6)"
        >
          <figure>
            <blockquote className="type-title text-pretty text-ink">
              {quote.text}
            </blockquote>
            <figcaption className="type-body-sm mt-(--spacing-4) text-ink-muted">
              {quote.name}, {quote.role}, {quote.company}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/**
 * A paperclip gripping the left edge of whatever it is placed on, drawn the
 * way a real one looks from the front: the paper sits BETWEEN the clip's
 * two loops, so only the narrow inner loop lies on top of the paper. The
 * wide outer loop is behind the paper and hidden; all you see of it is the
 * bend that sticks out past the edge. The paper's edge is 29px from the
 * drawing's left side.
 *
 * The wire is one solid grey stroke with a thin highlight along its upper
 * side, so it reads as round metal without an outline. The loop on the paper casts a tight, soft shadow
 * down and to the right; the bend off the edge casts none, since nothing
 * is under it.
 */
function PaperClip({ className }: { className?: string }) {
  // Drawn upright, then laid on its side by `turn`. In upright terms the
  // paper's edge is the line y = 16: above it is off the paper.
  const turn = "translate(0 24) rotate(-90)";
  const front = "M6 14V48a6 6 0 0 0 12 0V20";
  const back = "M6 14a8 8 0 0 1 16 0V52a10 10 0 0 1-20 0V22";

  // One solid stroke: a dark edge around a light core read as an outline
  // (Duminda, 2026-12-30).
  const wire = (d: string) => (
    <path d={d} stroke="#9aa0a7" strokeWidth="2.2" />
  );

  return (
    <svg
      aria-hidden="true"
      viewBox="-2 -2 70 30"
      width="128"
      height="55"
      fill="none"
      strokeLinecap="round"
      className={className}
    >
      <defs>
        <clipPath id="clip-off-paper">
          <rect x="-4" y="-4" width="32" height="20" />
        </clipPath>
        <clipPath id="clip-on-paper">
          <rect x="-4" y="16" width="32" height="54" />
        </clipPath>
        <filter id="clip-shadow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
      </defs>

      {/* Shadow of the loop that lies on the paper. */}
      <g transform="translate(0.7 1.5)" filter="url(#clip-shadow)" opacity="0.5">
        <g transform={turn} clipPath="url(#clip-on-paper)">
          <path d={front} stroke="#000" strokeWidth="2.2" />
        </g>
      </g>

      {/* The outer loop: only its bend past the edge shows. */}
      <g transform={turn} clipPath="url(#clip-off-paper)">
        {wire(back)}
      </g>

      {/* The inner loop, on top of the paper. */}
      <g transform={turn}>{wire(front)}</g>

      {/* A thin highlight along the upper side of every visible wire. */}
      <g transform="translate(0 -0.45)" stroke="#f6f7f8" strokeWidth="0.45">
        <g transform={turn} clipPath="url(#clip-off-paper)">
          <path d={back} />
        </g>
        <g transform={turn}>
          <path d={front} />
        </g>
      </g>
    </svg>
  );
}

/**
 * 5. About: the portrait, two conversational paragraphs, the button that
 * opens the story sheet, then a row of numbers from real projects. The
 * menu's About link and the old /about address land here.
 */
export function About({ data }: { data: Home["about"] }) {
  return (
    <section id="about" aria-labelledby="about-heading" className={ANCHOR_OFFSET}>
      {/* From md up the two columns share one height: the portrait fills
        the height of the text beside it, cropped to fit (object-cover). */}
      <div className="grid grid-cols-1 items-start gap-(--spacing-8) md:grid-cols-[240px_minmax(0,1fr)] md:items-stretch md:gap-(--spacing-12)">
        {/* The portrait is paperclipped to the LEFT edge of the white page
          (Duminda, 2026-12-30). It is pulled left so it hangs about 10px
          past the page's edge at every screen size; the clip
          lies sideways across that edge, gripping page and photo. The
          photo tilts a few degrees around the clip, with a layered shadow
          so it sits just off the page. Below 1320px the page fills the
          screen, so the overhang and the clip's looped end are cut off
          by the screen's edge, on purpose. A plain blue card lies under the
          photo at a different angle, like a second sheet in the stack.
          The clip and the card are decoration. */}
        <div className="relative w-[240px] max-w-full origin-[0_64px] -translate-x-[26px] -rotate-3 md:w-auto">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-[6px] translate-y-[4px] rotate-[6deg] rounded-(--radius-sm) bg-brand-500 shadow-[0_1px_2px_rgb(0_0_0/0.12),0_8px_16px_-6px_rgb(0_0_0/0.2)]"
          />
          <div className="relative h-full overflow-hidden rounded-(--radius-sm) shadow-[0_1px_2px_rgb(0_0_0/0.14),0_6px_12px_-2px_rgb(0_0_0/0.16),0_18px_28px_-10px_rgb(0_0_0/0.24)]">
            <Image
              src="/images/about/duminda.png"
              alt="Portrait of Duminda Madushan"
              width={256}
              height={256}
              className="h-auto w-full object-cover md:absolute md:inset-0 md:h-full"
            />
          </div>
          <PaperClip className="pointer-events-none absolute top-[38px] -left-[33px] rotate-[5deg]" />
        </div>

        <div>
          <SectionHeading id="about-heading">{data.heading}</SectionHeading>
          <div className="mt-(--spacing-4) max-w-[640px] space-y-(--spacing-4)">
            {data.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="type-section-text text-pretty text-ink"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-(--spacing-6)">
            <StorySheet label={data.storyLabel} story={data.story} />
          </div>
        </div>
      </div>

      <dl className="mt-(--spacing-12) grid grid-cols-1 gap-(--spacing-6) sm:grid-cols-2 lg:grid-cols-4">
        {data.stats.map((stat) => (
          // dt/dd swapped visually: the number leads, its meaning follows.
          <div
            key={stat.value}
            className="flex flex-col-reverse justify-end border-t border-hairline pt-(--spacing-3)"
          >
            <dt className="type-body-sm mt-(--spacing-2) text-pretty text-ink-muted">
              {stat.slug ? (
                // No underline (Duminda, 2026-12-30): the line turns brand
                // blue on hover and focus to show it leads to the case study.
                <Link
                  href={`/work/${stat.slug}`}
                  className="no-underline transition-colors duration-(--duration-fast) hover:text-brand-700 focus-visible:text-brand-700"
                >
                  {stat.label}
                </Link>
              ) : (
                stat.label
              )}
            </dt>
            <dd className="type-title font-bold text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/**
 * 6. The closing ask: the blue block. Headline, the three steps, then one
 * primary action (email), WhatsApp second, the resume PDF last. The menu's
 * Contact link and the old /work-with-me address land here.
 */
export function Contact({
  data,
  mailto,
  whatsapp,
  resumePdf,
}: {
  data: Home["contact"];
  mailto: string | null;
  whatsapp: string;
  resumePdf: string;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`${ANCHOR_OFFSET} rounded-(--radius-sm) bg-brand-500 p-(--spacing-4) text-cream md:p-(--spacing-8) [&_:focus-visible]:outline-(--color-cream)`}
    >
      <h2 id="contact-heading" className="type-h2 max-w-[700px] text-pretty">
        {data.heading}
      </h2>

      {/* Quiet on purpose: small numbers joined by one thin line, so the
        steps read as a sequence without fighting the headline. */}
      <ol className="grid grid-cols-1 gap-(--spacing-8) py-(--spacing-12) md:grid-cols-3 md:gap-0">
        {data.steps.map((step, index) => (
          <li key={step.title} className="md:pr-(--spacing-8)">
            <span className="flex items-center gap-(--spacing-3)">
              <span aria-hidden="true" className="type-label">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden="true"
                className="h-px grow bg-cream/40"
              />
            </span>
            <h3 className="type-section-title mt-(--spacing-4) text-pretty">
              {step.title}
            </h3>
            <p className="type-body-sm mt-(--spacing-2) text-pretty">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      {/* Primary (solid), secondary (glass), tertiary (ghost, far right). */}
      <div className="flex flex-col items-start gap-(--spacing-3) md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-(--spacing-3)">
          {mailto ? (
            <ButtonLink href={mailto} variant="onBrand">
              {data.emailLabel} <span aria-hidden="true">→</span>
            </ButtonLink>
          ) : null}
          <ButtonLink href={whatsapp} newTab variant="glass">
            {data.whatsappLabel}
          </ButtonLink>
        </div>
        <ButtonLink href={resumePdf} newTab variant="ghost" className="shrink-0">
          {data.resumeLabel}
        </ButtonLink>
      </div>
    </section>
  );
}
