import { z } from "zod";

/**
 * Content schemas (§5).
 *
 * Validated at build time so a typo in a content file fails the build rather
 * than rendering `undefined` in production. These map near-verbatim onto
 * Sanity document schemas when the CMS migration happens.
 */

export const MediaSchema = z.object({
  /**
   * "embed" is a live page in an iframe (e.g. a WebGL demo).
   * "youtube" shows the video's thumbnail; the player only loads in the
   * lightbox, and never autoplays.
   */
  kind: z.enum(["gumlet-video", "local-loop", "image", "embed", "youtube"]),
  /** Gumlet asset ID, /public path, remote image URL, embed page URL, or YouTube video ID. */
  src: z.string(),
  /** Required for video — first frame, prevents the flash. */
  poster: z.string().optional(),
  /** Required. Non-negotiable. Empty string ONLY for decorative media. */
  alt: z.string(),
  aspect: z.enum(["16/9", "4/3", "1/1", "3/4"]).default("16/9"),
  hasAudio: z.boolean().default(false),
  /**
   * Opt-in. When true and the reader prefers reduced motion, a video shows
   * its poster and never plays. Off by default, so existing loops keep
   * autoplaying (decision 2026-11-22: the AI workflow page only).
   */
  stillOnReducedMotion: z.boolean().optional(),
});

export type Media = z.infer<typeof MediaSchema>;

export const DISCIPLINES = ["ui-ux", "motion", "3d-code"] as const;

/** User-facing discipline labels (§2.4). */
export const DISCIPLINE_LABELS: Record<(typeof DISCIPLINES)[number], string> = {
  "ui-ux": "UI/UX & Design Systems",
  motion: "Motion Design & Video editing",
  "3d-code": "3D & Creative Coding",
};

/**
 * The Work page's tabs, in display order: motion first (the site leads with
 * motion, 2026-12-30). A project can sit under more than one.
 */
export const WORK_TABS = ["motion", "3d-characters", "product-design"] as const;

export const WORK_TAB_LABELS: Record<(typeof WORK_TABS)[number], string> = {
  motion: "Motion",
  "3d-characters": "3D and characters",
  "product-design": "Product design",
};

/** A heading over paragraphs, with optional text links (e.g. to case studies). */
const SectionBlockSchema = z.object({
  kind: z.literal("section"),
  heading: z.string(),
  paragraphs: z.array(z.string()).min(1),
  /** Text links under the paragraphs, e.g. to case studies. */
  links: z
    .array(z.object({ label: z.string(), href: z.string() }))
    .min(1)
    .optional(),
});

/**
 * Case study body blocks.
 *
 * A discriminated union rather than MDX: it renders the same layouts with no
 * extra dependencies, stays type-safe, and slots behind the same content layer
 * if MDX arrives later (§5).
 */
export const BodyBlockSchema = z.discriminatedUnion("kind", [
  /** Special text: an optional small label over a large statement. */
  z.object({
    kind: z.literal("lead"),
    label: z.string().optional(),
    text: z.string(),
  }),
  /** Plain body paragraphs with no heading. */
  z.object({
    kind: z.literal("prose"),
    paragraphs: z.array(z.string()).min(1),
  }),
  SectionBlockSchema,
  z.object({
    kind: z.literal("media"),
    media: MediaSchema,
    caption: z.string().optional(),
    /** Gallery row spans the full container instead of the height cap. */
    fullWidth: z.boolean().optional(),
    /** Always gets a row of its own; never paired with neighbouring media. */
    solo: z.boolean().optional(),
    /** Sits under the media row above it with the small in-row gap, not the section gap. */
    flush: z.boolean().optional(),
  }),
  z.object({
    kind: z.literal("pullquote"),
    text: z.string(),
    attribution: z.string().optional(),
  }),
  z.object({
    kind: z.literal("stats"),
    items: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
  }),
  /**
   * The scan-in-seconds panel: problem, opportunity, result. Sits right
   * under the header so a client gets the whole project before scrolling.
   */
  z.object({
    kind: z.literal("brief"),
    items: z.array(z.object({ label: z.string(), text: z.string() })).min(2),
  }),
  /** How it was, beside how it is. */
  z.object({
    kind: z.literal("compare"),
    before: z.object({ label: z.string(), points: z.array(z.string()).min(1) }),
    after: z.object({ label: z.string(), points: z.array(z.string()).min(1) }),
  }),
  /** Learnings: a short title and one line each, numbered. */
  z.object({
    kind: z.literal("takeaways"),
    heading: z.string(),
    items: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
  }),
]);

export type BodyBlock = z.infer<typeof BodyBlockSchema>;

export const ProjectSchema = z.object({
  slug: z.string(),
  /** Homepage card title — a full sentence, per the mockup. */
  title: z.string(),
  /** Home featured card only: a title and tags that replace the ones above. */
  cardTitle: z.string().optional(),
  cardTags: z.array(z.string()).min(1).optional(),
  client: z.string().optional(),
  /** Optional: some videos are undated. */
  year: z.number().optional(),
  /** Internal only. Drives template choice + homepage eligibility (§2.4). */
  tier: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  discipline: z.enum(DISCIPLINES),
  /** Which Work page tabs list this project. */
  workTabs: z.array(z.enum(WORK_TABS)).min(1),
  /** Position on the Work page, 1 first. Curated, not by date. */
  workOrder: z.number().optional(),
  /** Renders as the blue eyebrow. */
  tags: z.array(z.string()).min(1),
  featured: z.boolean().default(false),
  featuredOrder: z.number().optional(),
  cover: MediaSchema,
  summary: z.string().max(280),
  role: z.string().optional(),
  /** One line of outcome for the Home card. Only real results; never filler. */
  result: z.string().max(120).optional(),
  tools: z.array(z.string()).default([]),
  /** false = needs anonymisation before shipping (§13.7). */
  isPublic: z.boolean().default(true),
  body: z.array(BodyBlockSchema).default([]),
});

export type Project = z.infer<typeof ProjectSchema>;

/**
 * A project is a case study (has its own /work/[slug] page) when it has a
 * written body. A video-only project has none: its card opens the video in
 * the lightbox instead, whether that is YouTube or a local file.
 * Lives here, not in local.ts, so client components can import it without
 * pulling the content data into the bundle.
 */
export const isCaseStudy = (p: Project) => p.body.length > 0;

export const ExperimentSchema = z.object({
  id: z.string(),
  caption: z.string(),
  media: MediaSchema,
  /** Column span on the 6-column experiments grid. A row's spans add up to 6. */
  gridSpan: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(6),
  ]).default(1),
  /**
   * Zooms the media inside its tile. The tile box stays the same size;
   * overflow is clipped. Use when the subject sits small in the frame.
   */
  scale: z.number().positive().optional(),
  order: z.number(),
});

export type Experiment = z.infer<typeof ExperimentSchema>;

/** A short title and one line of text. */
const PointSchema = z.object({ title: z.string(), text: z.string() });

const LinkSchema = z.object({ label: z.string(), href: z.string() });

/**
 * Quote fields refuse square brackets, so a "[Client quote, name, role]"
 * placeholder fails the build and can never reach the live page.
 */
const RealText = z
  .string()
  .min(1)
  .refine((value) => !/\[.*\]/.test(value), {
    message: "Looks like a placeholder. Quotes must be real.",
  });

/**
 * The homepage copy (motion-led messaging, 2026-12-30).
 * Design: docs/superpowers/specs/2026-12-30-motion-led-messaging-design.md
 */
export const HomeSchema = z.object({
  hero: z.object({
    /** The H1: says what I do, in plain words. */
    headline: z.string(),
    /** Title, years and place, at body size. */
    credential: z.string(),
    links: z.array(LinkSchema).min(1).max(2),
  }),
  workedWith: z.object({
    /** The small label above the strip. */
    heading: z.string(),
    /** Approved by Duminda, 2026-12-30. Add a name only with his OK. */
    names: z
      .array(
        z.object({
          name: z.string(),
          /** The logo file, its pixel size and its shown height. Without one, the name shows as text. */
          logo: z
            .object({
              src: z.string(),
              width: z.number().int().positive(),
              height: z.number().int().positive(),
              /** Shown height in rem, set so all logos have a similar visual area. */
              displayRem: z.number().positive(),
            })
            .optional(),
        }),
      )
      .min(1),
  }),
  /** The accordion of what can be hired, plus the non-motion side note. */
  services: z.object({
    heading: z.string(),
    items: z
      .array(
        z.object({
          /** The service name, in the words people search for. */
          title: z.string(),
          /** One plain line on the outcome. */
          text: z.string(),
          /** The specific services this row covers. */
          covers: z.array(z.string()).min(1),
        }),
      )
      .min(1),
    /** Non-motion case studies, as supporting proof. Slugs are checked at load. */
    also: z.object({
      label: z.string(),
      text: z.string(),
      linksLabel: z.string(),
      items: z.array(z.object({ slug: z.string(), name: z.string() })).min(1),
    }),
  }),
  /** Empty until real quotes arrive; the section renders nothing when empty. */
  quotes: z
    .array(
      z.object({
        text: RealText,
        name: RealText,
        role: RealText,
        company: RealText,
      }),
    )
    .default([]),
  about: z.object({
    heading: z.string(),
    paragraphs: z.array(z.string()).min(1),
    /** The button that opens the story sheet. */
    storyLabel: z.string(),
    /** The longer story: the recording and its transcript, in a bottom sheet. */
    story: z.object({
      title: z.string(),
      audio: z.string(),
      paragraphs: z.array(z.string()).min(1),
    }),
    /** Numbers from real projects only. */
    stats: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          /** The case study the number comes from; links the label to it. */
          slug: z.string().optional(),
        }),
      )
      .min(1),
  }),
  /** The closing ask. Email, WhatsApp and the resume PDF come from site data. */
  contact: z.object({
    heading: z.string(),
    steps: z.array(PointSchema).min(1),
    emailLabel: z.string(),
    whatsappLabel: z.string(),
    resumeLabel: z.string(),
  }),
});

export type Home = z.infer<typeof HomeSchema>;
