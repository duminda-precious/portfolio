"use client";

import Link from "next/link";
import { useState } from "react";

import { Media } from "@/components/media/Media";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { Lightbox } from "@/components/sections/Lightbox";
import {
  WORK_TABS,
  WORK_TAB_LABELS,
  isCaseStudy,
  type Experiment,
  type Project,
} from "@/lib/content";
import { cn } from "@/lib/utils/cn";

/** Resting folder tab: tinted glass (see .glass-tint in globals.css). */
const TAB_REST = "glass-tint";

type WorkTab = (typeof WORK_TABS)[number];
type TabFilter = WorkTab | "all";

/**
 * The name and the line of a Work card. A video's title already starts with
 * its name ("Austin Next: motion design..."), so it splits at the colon. A
 * case study's title is a full sentence, so the client's name leads and the
 * sentence follows. Either way the reader sees whose work it is first.
 */
function cardText(project: Project): { name: string; line: string } {
  const colon = project.title.indexOf(": ");
  if (colon > 0) {
    const rest = project.title.slice(colon + 2);
    return {
      name: project.title.slice(0, colon),
      line: rest.charAt(0).toUpperCase() + rest.slice(1),
    };
  }
  return project.client
    ? { name: project.client, line: project.title }
    : { name: project.title, line: "" };
}

/**
 * The Work index (§2.4, §9.5), reordered around motion on 2026-12-30.
 *
 * One row of tabs named after the services: All, Motion, 3D and characters,
 * Product design, each with its count. A project can sit under more than
 * one tab. The old second row of about twenty tag chips is gone: at eight
 * projects the tabs do the job (the pattern studios use at this size).
 *
 * The projects arrive already in their curated order (motion first), so a
 * tab only narrows the list. Filtering is client-side over the full list,
 * which stays in the initial HTML for search engines.
 */
export function WorkFilter({ projects }: { projects: Project[] }) {
  const [tab, setTab] = useState<TabFilter>("all");

  const inTab = (value: TabFilter) => (project: Project) =>
    value === "all" || project.workTabs.includes(value);

  const visible = projects.filter(inTab(tab));

  /* The visible YouTube cards, shaped as lightbox items so arrow keys step
   * between the videos currently on screen. */
  const videos: Experiment[] = visible
    .filter((p) => !isCaseStudy(p))
    .map((p, i) => ({
      id: p.slug,
      caption: p.title,
      media: p.cover,
      gridSpan: 1,
      order: i,
    }));
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const tabs = [
    { value: "all" as const, label: "All" },
    ...WORK_TABS.map((value) => ({ value, label: WORK_TAB_LABELS[value] })),
  ]
    .map((item) => ({
      ...item,
      count: projects.filter(inTab(item.value)).length,
    }))
    // A tab with nothing in it is not shown at all.
    .filter((item) => item.count > 0);

  return (
    <>
      <div className="mt-(--spacing-8)">
        <h2 className="sr-only-focusable absolute">Filter work</h2>

        {/*
          Styled as folder tabs. The active tab shares the page's fill and
          overlaps the rule below by 1px, so tab and page read as one sheet.
          Kept as aria-pressed toggle buttons, not role="tab": these filter
          one list rather than switching between separate panels.
        */}
        <div
          role="group"
          aria-label="Filter by kind of work"
          className="-mb-px flex gap-(--spacing-1) overflow-x-auto"
        >
          {tabs.map(({ value, label, count }) => {
            const isActive = tab === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setTab(value)}
                aria-pressed={isActive}
                className={cn(
                  "type-label min-h-[44px] shrink-0 whitespace-nowrap rounded-t-(--radius-sm) px-(--spacing-6) py-(--spacing-3) text-[1rem]",
                  "border border-b-0 transition-colors duration-(--duration-fast)",
                  isActive
                    ? "relative z-10 border-hairline bg-paper text-brand-700 shadow-[0_-2px_5px_rgb(0_0_0/0.08)]"
                    : "text-ink " + TAB_REST,
                )}
              >
                {label}{" "}
                <span className="font-normal opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="border-t border-hairline" />
      </div>

      {/*
        aria-live announces the result count when the tab changes. Without it
        a screen reader user gets no feedback that the list changed.
      */}
      <p aria-live="polite" className="sr-only">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-(--spacing-8) grid grid-cols-1 items-start gap-x-(--spacing-4) gap-y-(--spacing-12) md:grid-cols-2">
        {visible.map((project) => {
          const { name, line } = cardText(project);
          const card = (
            <>
              <div className="overflow-hidden">
                <Media
                  media={project.cover}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.02]"
                />
              </div>
              <Eyebrow tags={project.tags} className="mt-(--spacing-3)" />
              <h3 className="type-title mt-(--spacing-2) font-bold text-pretty text-ink">
                {name}
              </h3>
              {line ? (
                <p className="type-section-text mt-(--spacing-2) text-pretty text-ink">
                  {line}
                </p>
              ) : null}
            </>
          );

          /* YouTube work has no case study page: the card plays the video
           * in the same lightbox the homepage uses. */
          if (!isCaseStudy(project)) {
            const index = videos.findIndex((v) => v.id === project.slug);
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveVideo(index)}
                aria-label={`Play: ${project.title}`}
                data-cursor="expand"
                data-cursor-label="Play"
                className="group block w-full text-left"
              >
                {card}
              </button>
            );
          }

          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-cursor="cta"
              data-cursor-label="View case study"
              className="group block"
            >
              {card}
            </Link>
          );
        })}
      </div>

      <Lightbox
        experiments={videos}
        activeIndex={activeVideo}
        onClose={() => setActiveVideo(null)}
        onNavigate={setActiveVideo}
      />
    </>
  );
}
