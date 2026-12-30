import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/primitives/Container";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperimentsGrid } from "@/components/sections/ExperimentsGrid";
import { WorkFilter } from "@/components/sections/WorkFilter";
import { getExperiments, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Motion design work",
  description:
    "Motion design, 2D and 3D animation and character work by Duminda, plus product design case studies.",
};

/**
 * Work index (§2.2).
 *
 * Data is fetched on the server; only the filter interaction is client-side.
 * That keeps the full project list in the initial HTML, so it is crawlable
 * and renders without JS.
 */
export default async function WorkPage() {
  const [projects, experiments] = await Promise.all([
    getProjects(),
    getExperiments(),
  ]);

  return (
    <>
      <Container as="main" paper className="pb-(--space-section)">
        <div id="main">
          <PageHeader
            title="Motion work, and a few things beyond it."
            standfirst="2D and 3D animation for products, brands and broadcast, then the apps and design systems I've designed and built."
          />

          <WorkFilter projects={projects} />

          {/* "Things that kept me up" moved here from Home (2026-12-30),
            where it sat too far down the single page to be seen. */}
          <div className="mt-(--space-section)">
            <ExperimentsGrid experiments={experiments} />
          </div>

          {/* Same ask as every case study. */}
          <ContactSection className="mt-(--space-section)" />
        </div>
      </Container>

      <Footer />
    </>
  );
}
