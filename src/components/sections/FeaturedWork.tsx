"use client";

import { useState } from "react";

import { isCaseStudy, type Experiment, type Project } from "@/lib/content";

import { FeaturedCard } from "./FeaturedCard";
import { Lightbox } from "./Lightbox";

/**
 * The featured cards on Home, plus the lightbox for the video-only ones.
 *
 * Client-side only because of the lightbox state. The cards themselves are
 * in the server-rendered HTML, so the list is crawlable and works before
 * the script loads (the case-study cards are plain links).
 *
 * Same path as the work index (WorkFilter): video projects are shaped as
 * lightbox items so the arrow keys step between them.
 */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  const videos: Experiment[] = projects
    .filter((project) => !isCaseStudy(project))
    .map((project, order) => ({
      id: project.slug,
      caption: project.title,
      media: project.cover,
      gridSpan: 1,
      order,
    }));
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [lead, ...rest] = projects;
  const play = (project: Project) =>
    setActiveVideo(videos.findIndex((v) => v.id === project.slug));

  return (
    <>
      {/* The first project leads at full width; the rest sit in one row. */}
      {lead ? (
        <FeaturedCard
          project={lead}
          layout="lead"
          /* Only the first card is an LCP candidate. */
          priority
          onPlay={() => play(lead)}
        />
      ) : null}

      {/* items-start: a video card is a <button>, and a stretched button
          centres its content, which dropped the shorter cards below the
          tallest one. Every card now starts at the top of the row. */}
      {rest.length > 0 ? (
        <div className="mt-(--spacing-12) grid grid-cols-1 items-start gap-(--spacing-8) md:grid-cols-3 md:gap-(--spacing-6)">
          {rest.map((project) => (
            <FeaturedCard
              key={project.slug}
              project={project}
              onPlay={() => play(project)}
            />
          ))}
        </div>
      ) : null}

      <Lightbox
        experiments={videos}
        activeIndex={activeVideo}
        onClose={() => setActiveVideo(null)}
        onNavigate={setActiveVideo}
      />
    </>
  );
}
