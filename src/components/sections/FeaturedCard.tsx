import Link from "next/link";

import { Media } from "@/components/media/Media";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { cn } from "@/lib/utils/cn";
import { isCaseStudy, type Project } from "@/lib/content";

/**
 * A featured project card (§9.5).
 *
 * The WHOLE card is one control. Never nest a second link inside — it hurts
 * both the a11y tree and SEO, and gives keyboard users two stops for one
 * destination.
 *
 * A project with a case study is a link to it. A video-only project (a
 * YouTube cover, no /work page) is a button that plays the video; the parent
 * owns the lightbox and passes `onPlay`.
 *
 * Two layouts (wireframe approved 2026-12-30):
 * - "lead": the big one. Media beside the text from md up, with the tags,
 *   the client's name, the title sentence, the role, the result line and a "Read the case study" cue.
 * - "compact": media on top, then the name, one line and the role. The name
 *   and line are the two halves of the project title, split at the colon.
 *
 * Hover does media scale OR loop playback, never both (§9.5) — restraint. The
 * scale is on a wrapper with overflow-hidden so the image grows within its
 * frame rather than pushing the layout.
 */
export function FeaturedCard({
  project,
  layout = "compact",
  priority = false,
  onPlay,
}: {
  project: Project;
  layout?: "lead" | "compact";
  priority?: boolean;
  /** Required for video-only projects: opens the video. */
  onPlay?: () => void;
}) {
  const caseStudy = isCaseStudy(project);
  const lead = layout === "lead";

  // The card may carry its own title, apart from the case study page's.
  const title = project.cardTitle ?? project.title;

  const colon = title.indexOf(": ");
  const name = colon > 0 ? title.slice(0, colon) : title;
  const rest = colon > 0 ? title.slice(colon + 2) : "";
  const line = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : "";

  const media = (
    <div className="overflow-hidden">
      <Media
        media={project.cover}
        priority={priority}
        className="transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.02]"
      />
    </div>
  );

  const role = project.role ? (
    <p className="type-body-sm mt-(--spacing-2) text-ink-muted">
      My role: {project.role}
    </p>
  ) : null;

  const card = lead ? (
    <>
      {media}
      <div>
        <Eyebrow tags={project.cardTags ?? project.tags} className="mt-(--spacing-3) md:mt-0" />
        {/* The client's name leads, so a reader knows at a glance whose
          work this is; the sentence about the work follows. */}
        {project.client ? (
          <>
            <h3 className="type-title mt-(--spacing-2) font-bold text-pretty text-ink">
              {project.client}
            </h3>
            <p className="type-section-text mt-(--spacing-2) text-pretty text-ink">
              {title}
            </p>
          </>
        ) : (
          <h3 className="type-title mt-(--spacing-2) text-pretty text-ink">
            {title}
          </h3>
        )}
        {role}
        {project.result ? (
          <p className="type-body-sm mt-(--spacing-2) font-semibold text-pretty text-ink">
            {project.result}
          </p>
        ) : null}
        <p className="type-action mt-(--spacing-4) text-ink group-hover:text-brand-700">
          {caseStudy ? "Read the case study" : "Watch the video"}{" "}
          <span aria-hidden="true">→</span>
        </p>
      </div>
    </>
  ) : (
    <>
      {media}
      <h3 className="type-section-title mt-(--spacing-3) text-pretty text-ink">
        {name}
      </h3>
      {line ? (
        <p className="type-body-sm mt-(--spacing-1) text-pretty text-ink">
          {line}
        </p>
      ) : null}
      {role}
    </>
  );

  const classes = cn(
    "group block w-full text-left",
    lead &&
      "md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-(--spacing-8)",
  );

  if (!caseStudy) {
    return (
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Watch the video: ${project.title}`}
        data-cursor="expand"
        data-cursor-label="Watch the video"
        className={classes}
      >
        {card}
      </button>
    );
  }

  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="cta"
      data-cursor-label="View case study"
      className={classes}
    >
      {card}
    </Link>
  );
}
