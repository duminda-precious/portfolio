import { Footer } from "@/components/layout/Footer";
import { LazyVideo } from "@/components/media/LazyVideo";
import { ParallaxLayer } from "@/components/media/ParallaxLayer";
import { ButtonLink } from "@/components/primitives/ButtonLink";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import {
  About,
  Contact,
  Quotes,
  Services,
} from "@/components/sections/HomeSections";
import { WorkedWith } from "@/components/sections/WorkedWith";
import {
  getCaseStudies,
  getCv,
  getFeaturedProjects,
  getHome,
  getSite,
  getSocialLinks,
} from "@/lib/content";

/**
 * Homepage (§9).
 *
 * Single-page layout (wireframe approved 2026-12-30): six sections in one
 * scroll, each answering the reader's next question. Hero, worked with,
 * work, services, about, contact. The menu jumps to #services, #about and
 * #contact.
 * Work with me is no longer a page (it redirects to #contact), and the
 * experiments grid lives on /work.
 *
 * Structure per §9.1: full-bleed video band → the 1280px white container
 * below it (separated by --hero-content-gap) → footer on the grey page
 * OUTSIDE the container. The video runs 120px past the container's top
 * edge, behind it.
 */
export default async function HomePage() {
  const [home, featured, caseStudies, socials, site, cv] = await Promise.all([
    getHome(),
    getFeaturedProjects(4),
    getCaseStudies(),
    getSocialLinks(),
    getSite(),
    getCv(),
  ]);

  /* The content layer already checked every "also" slug is a public case
   * study, so the filter only narrows the type. */
  const also = home.services.also.items.flatMap((item) => {
    const project = caseStudies.find((p) => p.slug === item.slug);
    return project ? [{ project, name: item.name }] : [];
  });

  const email = socials
    .find((s) => s.label === "Email")
    ?.href.replace("mailto:", "");
  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent("I've got something for you")}`
    : null;

  return (
    <>
      {/*
        Full-bleed hero band. The band keeps its height (it sets where the
        paper starts), but the video inside is taller: it runs the 120px gap
        PLUS 120px more, so its bottom edge slides behind the top of the
        paper, which sits in front (z-media). It scrolls away with the page
        (not fixed), and lags behind the scroll (parallax) so the paper
        slides over it. The clip's own background is the page grey, so it reads
        as part of the background. Decorative and silent.
      */}
      <div
        className="relative h-(--hero-band-height) w-full"
        aria-hidden="true"
      >
        <ParallaxLayer className="absolute inset-x-0 top-0 h-[calc(var(--hero-band-height)+var(--hero-content-gap)*2)] overflow-hidden bg-page">
          <LazyVideo
            src="/video/hero/hero.mp4"
            poster="/video/hero/hero-poster.jpg"
            eager
            className="h-full w-full object-cover"
          />
        </ParallaxLayer>
      </div>

      <Container as="main" paper belowHero className="pb-(--container-pad)">
        {/* Home only: every main section is 120px from the one before it,
          at every screen size (Duminda, 2026-12-30: on a phone the gaps
          were too close to the gaps INSIDE a section to tell sections
          apart). 120px matches the gap under the hero video. Gaps inside
          a section stay at 48px or less, so a section gap is always at
          least 2.5 times bigger. */}
        <div
          id="main"
          className="hero-optical-top [--space-section:7.5rem]"
        >
          {/* Motion-led hero (2026-12-30). The H1 says what I do in plain
            words. The old joke line is gone (Duminda, 2026-12-30). */}
          <h1 className="type-h1 text-ink">{home.hero.headline}</h1>

          {/* Title, years and place at body size and full ink. It used to
            be small and grey, which is how readers missed it. */}
          <p className="type-body mt-(--spacing-6) text-pretty text-ink">
            {home.hero.credential}
          </p>

          {/* First link is the primary; the second stays quiet so the two
            never compete (see ButtonLink). */}
          <div className="mt-(--spacing-8) flex flex-wrap items-center gap-(--spacing-3)">
            {home.hero.links.map((link, index) => (
              <ButtonLink
                key={link.href}
                href={link.href}
                variant={index === 0 ? "primary" : "quiet"}
              >
                {link.label}
              </ButtonLink>
            ))}
          </div>

          {/* The proof, straight after the hero and before any work. */}
          <div className="mt-(--space-section)">
            <WorkedWith data={home.workedWith} />
          </div>

          {/* Featured work — never hardcoded, always from the content layer.
            The heading (content brief, 2026-11-22) takes the same style and
            gap as "Things that kept me up", so the page reads hero, featured
            work, experiments, contact. */}
          {featured.length > 0 ? (
            <section
              id="featured-work"
              aria-labelledby="featured-heading"
              className="mt-(--space-section)"
            >
              {/* "Selected work." is the plain, standard name for this
                section; "The big ones." was not clear (Duminda, 2026-12-30). */}
              <SectionHeading id="featured-heading">
                Selected work.
              </SectionHeading>
              <div className="mt-(--spacing-8)">
                <FeaturedWork projects={featured} />
              </div>
              {/* Renders nothing until there is a real quote. */}
              {home.quotes.length > 0 ? (
                <div className="mt-(--spacing-12)">
                  <Quotes quotes={home.quotes} />
                </div>
              ) : null}
              <div className="mt-(--spacing-12)">
                <ButtonLink href="/work" variant="quiet">
                  See all work
                </ButtonLink>
              </div>
            </section>
          ) : null}

          <div className="mt-(--space-section)">
            <Services data={home.services} also={also} />
          </div>

          <div className="mt-(--space-section)">
            <About data={home.about} />
          </div>

          <div className="mt-(--space-section)">
            <Contact
              data={home.contact}
              mailto={mailto}
              whatsapp={site.whatsapp}
              resumePdf={cv.pdf}
            />
          </div>
        </div>
      </Container>

      <Footer />
    </>
  );
}
